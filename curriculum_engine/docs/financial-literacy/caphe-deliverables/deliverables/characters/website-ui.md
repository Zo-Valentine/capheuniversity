The migration target is **React + TypeScript + Vite**, with a shared component system and two separate application experiences:

1. **Caphé University Website** — public-facing acquisition, educator resources, institutional services and sponsor partnerships.
2. **Caphé Learning Workspace** — learner dashboard, course pages, digital classroom, video lessons, activities, simulations and progress.

The two applications will share the same design tokens and components, but will have separate navigation, layouts and access rules. Caphè LMS remains the backend for enrollment, grades, completion and learner records. The character engine remains a reusable frontend package.

I’ll preserve the existing Caphé visual direction rather than introduce a new brand system.

## **1. Technology stack**

| Layer                | Technology                    | Responsibility                      |
| -------------------- | ----------------------------- | ----------------------------------- |
| Frontend             | React 19 + TypeScript         | UI and interaction                  |
| Build                | Vite                          | Development and production builds   |
| Routing              | React Router                  | Website and learning routes         |
| Styling              | CSS Modules + design tokens   | Shared visual system                |
| Components           | Shared React package          | Reusable UI                         |
| Animation            | CSS initially; Rive later     | Character presentation              |
| Interactive learning | H5P + custom React components | Activities and assessments          |
| Game runtime         | Phaser                        | Advanced simulations                |
| API                  | FastAPI                       | Caphé integration layer             |
| LMS                  | Caphè LMS                        | Learning records and course backend |

I would avoid introducing a large UI framework initially. A custom component system gives us more control over the Caphé visual identity.

## **2. Project structure**

This is the target monorepo structure:

```
caphe-university/
│
├── apps/
│   ├── website/
│   │   ├── index.html
│   │   ├── src/
│   │   │   ├── app/
│   │   │   │   ├── App.tsx
│   │   │   │   └── router.tsx
│   │   │   ├── pages/
│   │   │   │   ├── HomePage.tsx
│   │   │   │   ├── AboutPage.tsx
│   │   │   │   ├── CurriculumPage.tsx
│   │   │   │   ├── TeacherResourcesPage.tsx
│   │   │   │   ├── ServicesPage.tsx
│   │   │   │   ├── PartnershipsPage.tsx
│   │   │   │   └── SponsorsPage.tsx
│   │   │   └── main.tsx
│   │   └── vite.config.ts
│   │
│   └── learning/
│       ├── index.html
│       ├── src/
│       │   ├── app/
│       │   ├── pages/
│       │   │   ├── DashboardPage.tsx
│       │   │   ├── CoursePage.tsx
│       │   │   ├── ClassroomPage.tsx
│       │   │   ├── VideoLessonPage.tsx
│       │   │   ├── PracticePage.tsx
│       │   │   ├── SimulationPage.tsx
│       │   │   └── ProgressPage.tsx
│       │   ├── classroom/
│       │   ├── activities/
│       │   └── main.tsx
│       └── vite.config.ts
│
├── packages/
│   ├── design-system/
│   ├── character-engine/
│   ├── course-components/
│   ├── shared-types/
│   └── api-client/
│
├── public/
│   ├── brand/
│   ├── images/
│   ├── resources/
│   └── characters/
│
├── docs/
│   ├── WEBSITE-SPEC.md
│   ├── LEARNING-UI-SPEC.md
│   ├── DESIGN-SYSTEM.md
│   ├── CHARACTER-SYSTEM.md
│   └── LMS-INTEGRATION.md
│
├── package.json
├── pnpm-workspace.yaml
└── README.md
```

## **3. Shared design tokens**

`packages/design-system/tokens.css`

```

:root {
  /* Caphé brand */
  --caphe-forest: #183D30;
  --caphe-forest-dark: #102B22;
  --caphe-sage: #A9BCA8;
  --caphe-sage-light: #E8EEE6;
  --caphe-ivory: #FAF8F1;
  --caphe-gold: #C7A45B;

  /* Interface */
  --color-background: var(--caphe-ivory);
  --color-surface: #FFFFFF;
  --color-text: #23352D;
  --color-muted: #718078;
  --color-border: #E3E8E1;
  --color-primary: var(--caphe-forest);
  --color-accent: var(--caphe-gold);

  /* Typography */
  --font-heading: "Manrope", sans-serif;
  --font-body: "DM Sans", sans-serif;

  /* Layout */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;

  --space-1: 4px;
  --space-2: 8px;
  --space-3: 12px;
  --space-4: 16px;
  --space-6: 24px;
  --space-8: 32px;
  --space-12: 48px;

  --container-width: 1240px;
}

```

## **4. Route architecture**

The public and learning applications should not share the same navigation shell.

| Application | Route                             | Page                       |
| ----------- | --------------------------------- | -------------------------- |
| Website     | `/`                               | Homepage                   |
| Website     | `/curriculum`                     | Curriculum                 |
| Website     | `/resources`                      | Teacher Resource Center    |
| Website     | `/services`                       | Professional Services      |
| Website     | `/partnerships`                   | Institutional Partnerships |
| Website     | `/sponsors`                       | Sponsor Programs           |
| Learning    | `/learn`                          | Learner dashboard          |
| Learning    | `/learn/courses/:slug`            | Course overview            |
| Learning    | `/learn/classroom/:lessonId`      | Digital classroom          |
| Learning    | `/learn/practice/:activityId`     | Practice activity          |
| Learning    | `/learn/simulation/:simulationId` | Simulation                 |
| Learning    | `/learn/progress`                 | Progress dashboard         |

The learning routes should be protected by the authentication layer. An educator demo mode can expose designated preview content without creating shared student accounts.

## **5. Caphè LMS integration contract**

The frontend should consume Caphé API contracts, not Caphè LMS's internal database or privileged credentials.

```
React Learning Workspace
          |
          v
Caphé API Client
          |
          v
FastAPI Integration Layer
          |
          v
Caphè LMS Web Services
          |
          v
Course / Enrollment / Grade /
Completion / Progress Records
```

The API should provide these initial operations:

```
GET  /api/v1/learning/courses
GET  /api/v1/learning/courses/{id}
GET  /api/v1/learning/courses/{id}/outline
GET  /api/v1/learning/me/courses
GET  /api/v1/learning/me/progress/{id}

POST /api/v1/learning/enrollments
POST /api/v1/learning/activities/{id}/complete
```

The initial implementation will use mock data behind the same API client interface. That allows us to finish and demonstrate the interface before connecting the live Caphè LMS environment.

## **6. Implementation sequence**

1. **Foundation**

   Vite workspace, React, TypeScript, routing, tokens and shared components.
2. **Public website**

   Homepage, curriculum, Teacher Resource Center, resources, services and partnerships.
3. **Learning dashboard**

   Course cards, continue-learning panel, progress and learner navigation.
4. **Digital classroom**

   Lesson layout, video, character instructor, activity panel and lesson navigation.
5. **Character integration**

   Zoey, Ayden, Zari and Keito through the shared character engine.
6. **Activity integration**

   H5P adapter, custom practice components and Phaser simulation entry points.
7. **Backend connection**

   FastAPI contracts, Caphè LMS authentication, enrollment, grade and progress synchronization.

## **7. Acceptance criteria**

The package will be considered ready for the first demonstration when:

- Both applications run independently.
- Both use the same design system.
- Website navigation and resource discovery work.
- Learners can open the featured course and navigate its lessons.
- The classroom can render video, lesson content and activities.
- All four characters can be loaded and switched through configuration.
- Character reactions respond to lesson events.
- Progress can be demonstrated using mock data.
- Caphè LMS integration can be enabled without rewriting the UI.
- All pages are responsive and accessible.

**Current implementation status:** the migration architecture and target file structure are defined. No existing source files have yet been migrated or saved into a project.

To migrate the actual drawings and current HTML/CSS/JavaScript rather than recreate them from descriptions, provide the existing UI project as a ZIP or a GitHub repository link. The next build should produce the complete Vite workspace, beginning with the shared design system and public website, then the learning workspace and character package.