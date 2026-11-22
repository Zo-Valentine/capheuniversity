# CAPHE-FIN-001 — Moodle + Headless UI Integration Plan
**Course:** Financial Systems Foundations  
**Version:** 1.0 · 2026-11-12  
**Architecture source:** docs/md/ui.md · docs/md/ui-2.md  

---

## Directory Layout (this repo)

```
curriculum_engine/
├── docs/html/                          ← Moodle-ready content HTML (current, Phase 0)
│   ├── accessibility-learner-support.html
│   ├── course-calendar-spring2027.html
│   ├── instructor-preparation-guide.html
│   └── m06-budgeting-lesson-guide.html
│
├── moodle/
│   └── CAPHE-FIN-001/
│       ├── ui/
│       │   └── student-portal.html     ← Headless course shell UI (Phase 1 static → Phase 2 live)
│       ├── modules/
│       │   └── m06-budgeting/
│       │       └── index.html          ← M06 module UI (first fully-wired module, MVP)
│       └── integration/
│           └── moodle-integration-plan.md   ← This file
│
└── games/the_first_paycheck/           ← Capstone simulation (Phaser 3 canvas + companion.html)
```

**Rule:** `docs/html/` = instructional content resources (upload to Moodle as Page activities).  
`moodle/` = headless UI system (student-facing portal layer, served externally, embedded or replaced).

---

## Moodle Course Structure — CAPHE-FIN-001

Moodle organizes courses as **Topics/Sections → Activities/Resources**. The map below shows how every deliverable file maps to a Moodle construct.

### Section 0 — Course Welcome
| Moodle construct | File / source | Phase |
|---|---|---|
| Label — course banner | student-portal.html (embedded via iframe) | Phase 1 |
| Page — Learner Support + Accessibility | docs/html/accessibility-learner-support.html | Phase 0 ✓ |
| Page — Course Calendar | docs/html/course-calendar-spring2027.html | Phase 0 ✓ |
| URL — E-Book | deliverables/financial-literacy-ebook/caphe-financial-literacy-ebook.html | Phase 0 ✓ |
| Assignment — Pre-Assessment | Moodle Quiz: PRE_ASSESSMENT (ungraded) | Phase 1 |

### Section 1–5 (Modules 1–5) — Foundations (Unit 1)
| Moodle construct | File / source | Phase |
|---|---|---|
| Page — M01 Introduction | modules/m01-introduction/index.html (not yet built) | Phase 2 |
| Page — M02 Goals + Decisions | modules/m02-goals/index.html (not yet built) | Phase 2 |
| Page — M03 Banking | modules/m03-banking/index.html (not yet built) | Phase 2 |
| Quiz — M03 Quiz (5%) | Moodle native quiz | Phase 1 |
| Page — M04 Income + Pay | modules/m04-income/index.html (not yet built) | Phase 2 |
| Page — M05 Taxes + Filing | modules/m05-taxes/index.html (not yet built) | Phase 2 |
| Quiz — M04 Quiz (5%) | Moodle native quiz | Phase 1 |

### Section 6 — Module 06: Budgeting + Cash Flow (Focal) ★
| Moodle construct | File / source | Phase |
|---|---|---|
| **Page — M06 Module UI** | **modules/m06-budgeting/index.html** | **Phase 1 ✓ BUILT** |
| Page — M06 Lesson Guide | docs/html/m06-budgeting-lesson-guide.html | Phase 0 ✓ |
| Assignment — Exit Ticket S1 | Moodle Assignment: M06_EXIT_S1 | Phase 1 |
| Assignment — Exit Ticket S2 | Moodle Assignment: M06_EXIT_S2 | Phase 1 |
| Assignment — Exit Reflection S3 | Moodle Assignment: M06_EXIT_S3 | Phase 1 |
| **Quiz — M06 Quiz (10%)** | Moodle native quiz | Phase 1 |
| Activity — Budget Builder game | modules/m06-budgeting/index.html (Session 3 tab) | Phase 2 (NestJS wired) |

### Section 7–10 (Modules 7–10) — Core Decision Stack (Unit 2)
| Moodle construct | File / source | Phase |
|---|---|---|
| Pages — M07–M10 | modules/m07–m10/index.html (not yet built) | Phase 2 |
| Quiz — M07 Quiz (5%) | Moodle native quiz | Phase 1 |

### Section 11 — Midterm
| Moodle construct | File / source | Phase |
|---|---|---|
| Quiz — Midterm Assessment (20%) | Moodle native quiz | Phase 1 |

### Sections 12–18 (Modules 11–18) — Wealth + Capstone Prep (Units 3–4)
| Moodle construct | File / source | Phase |
|---|---|---|
| Pages — M11–M18 | modules/m11–m18/index.html (not yet built) | Phase 2 |
| Quiz — M13 Quiz (5%) | Moodle native quiz | Phase 1 |

### Section 19 — Capstone
| Moodle construct | File / source | Phase |
|---|---|---|
| External tool (LTI) or iFrame — Game | games/the_first_paycheck/public/index.html | Phase 2 |
| Page — Companion (accessible alt) | games/the_first_paycheck/public/companion.html | Phase 1 ✓ |
| Grade item — Capstone (25%) | NestJS → districtbridge_record_game_result → Moodle gradebook | Phase 3 |

### Section 20 — Final + Certificate
| Moodle construct | File / source | Phase |
|---|---|---|
| Quiz — Final Assessment (25%) | Moodle native quiz | Phase 1 |
| Certificate — issued post-grading | Moodle Completion + certificate plugin | Phase 2 |

---

## Phased Integration Plan

### Phase 0 — Static HTML Upload (NOW — before Jan 6, 2027)
**What:** Upload existing HTML files to Moodle as Page resources. No backend. No auth changes.  
**Who:** Zo Valentine + Moodle admin (or Zo Valentine if admin access exists)

**Deliverables to upload:**
- `docs/html/accessibility-learner-support.html` → Moodle Page, Section 0
- `docs/html/course-calendar-spring2027.html` → Moodle Page, Section 0
- `docs/html/m06-budgeting-lesson-guide.html` → Moodle Page, Section 6
- `docs/html/instructor-preparation-guide.html` → Moodle Page (teacher-visible only)
- `deliverables/financial-literacy-ebook/` → Moodle File resource

**Also in Phase 0:**
- Create Moodle course shell: 20 Sections (one per week), correct names, topic-format layout
- Create all quiz activities as placeholders (name + weight, questions added in Phase 1)
- Configure gradebook: weights match course-blueprint.yaml
- Configure completion rules: sequential unlock (M01 → M02 → … → Capstone)

**Score impact:** Moodle shell built = D8 +2.0 pts → Professor Readiness Score to 74.6

---

### Phase 1 — Module UI + Moodle Native Assessments (Nov–Dec 2026)
**What:** Upload headless UI HTML files as Moodle Page activities. Add actual quiz questions. Wire exit tickets as Moodle Assignment activities.  
**Goal:** Every module has a custom-branded landing page. All quizzes are live. Gradebook is fully wired.

**Deliverables to build + upload:**
- `moodle/CAPHE-FIN-001/ui/student-portal.html` → Moodle course overview (iframe embed or Label)
- `moodle/CAPHE-FIN-001/modules/m06-budgeting/index.html` → Moodle Page, Section 6 ✓
- Remaining module HTML files M01–M05, M07–M18 (build from m06 template)
- Populate all 5 Moodle quizzes with questions from `docs/md/assessment-bank-fin001.md`
- Create M06 exit ticket assignments in Moodle
- Enroll test student, verify gradebook totals to 100%

**Tech stack at Phase 1:** Pure HTML/CSS/JS, hosted in Moodle as Page resources. No backend yet.

**Score impact:** Moodle Section 3 audit passes → D6 +0.5 pts → total 75.1  
**Certificate eligibility:** Reached.

---

### Phase 2 — Headless Portal (Next.js, Spring 2027 Q1)
**What:** Build the Next.js student portal (per ui-2.md architecture). Connect to Moodle REST API.  
**Goal:** Students see the branded Caphè UI instead of native Moodle. Moodle is invisible except to admins.

**Moodle REST endpoints to wire:**
| Endpoint | Purpose | Used by |
|---|---|---|
| `core_enrol_get_users_courses` | Student enrollment status | student-portal.html |
| `core_completion_get_activities_completion_status` | Module lock/unlock state | student-portal.html |
| `gradereport_user_get_grade_items` | Sidebar grade values | student-portal.html |
| `core_course_get_contents` | Module list validation | All module pages |
| `mod_quiz_get_quizzes_by_courses` | Quiz URL for CTA buttons | M06 + all modules |
| `mod_assign_get_assignments` | Exit ticket assignment IDs | Session activity panels |

**Tech stack:** Next.js App Router + NestJS BFF + Moodle adapter (districtbridge_get_courses etc.)  
**Identity:** Existing district IdP (or Moodle token for MVP, migrate to OIDC)  
**Database:** PostgreSQL for game session state  

---

### Phase 3 — Game SDK + Grade Sync (Spring 2027)
**What:** Wire the Budget Builder interactive activity (Session 3 budget builder) as a full NestJS-backed game session. Sync score to Moodle gradebook. Extend to The First Paycheck capstone.  
**Goal:** Capstone simulation scores flow automatically to Moodle — no manual grade entry.

**Game SDK interface (from ui-2.md §6.2):**
```typescript
initialize({ activityId: 'budget-m06', courseId: 'CAPHE-FIN-001', studentId })
submitAction({ category: 'rent', amount: 450 })
calculateScore()  // validates 50/30/20 against rubric
complete()        // triggers districtbridge_record_game_result → Moodle gradebook
```

**Budget Builder rubric (Phase 3 scoring):**
| Objective | Points | Test |
|---|---|---|
| Budget is balanced (no deficit) | 25 pts | surplus ≥ 0 |
| Needs ≤ 50% of income | 25 pts | needs ÷ income ≤ 0.50 |
| Savings ≥ $50/month | 25 pts | savings_input ≥ 50 |
| Deficit response ranked correctly (S3) | 25 pts | rank order matches rubric |

**Capstone score sync:**
- Score from The First Paycheck game → NestJS calculateScore() → districtbridge_record_game_result()
- Grade item: M06_BUDGET_BUILDER (formative, not weighted in gradebook)
- Capstone grade item: CAPSTONE (25%) — wired in Phase 3

---

### Phase 4 — Teacher Portal + Analytics (Post-Launch)
**What:** Teacher class dashboard, student progress reports, learning objective tracking.  
**Reference:** ui-2.md §5 (Phase 5 in that document)

---

## Open Items (action required before Phase 0)

| Item | Owner | Due |
|---|---|---|
| Confirm Moodle admin access (can install Page resources, configure gradebook) | Zo Valentine | Nov 15 |
| Moodle version check (4.1–4.4 or 4.5 or 5.x) — affects districtbridge plugin API | Zo Valentine / IT | Nov 15 |
| District identity provider type (Entra ID / Google Workspace / LDAP) | IT | Nov 20 |
| Create CAPHE-FIN-001 course shell in Moodle | Moodle admin | Nov 25 |
| Upload Phase 0 HTML files and configure Section 0 | Zo Valentine | Dec 1 |
| Populate M06 Quiz questions in Moodle | Zo Valentine | Dec 10 |
| Test student account for gradebook verification | Zo Valentine | Dec 10 |
| Moodle Section 3 accessibility audit (triggers D6 score +0.5 pts) | Zo Valentine | Dec 15 |

---

## File Status Matrix

| File | Purpose | Status | Moodle target |
|---|---|---|---|
| `docs/html/accessibility-learner-support.html` | Learner support doc | ✓ Built | Section 0 Page |
| `docs/html/course-calendar-spring2027.html` | 20-week calendar | ✓ Built | Section 0 Page |
| `docs/html/m06-budgeting-lesson-guide.html` | M06 lesson guide | ✓ Built | Section 6 Page |
| `docs/html/instructor-preparation-guide.html` | Instructor prep | ✓ Built | Teacher-only Page |
| `games/the_first_paycheck/public/companion.html` | Accessible capstone alt | ✓ Built | Section 19 Page |
| `deliverables/financial-literacy-ebook/caphe-financial-literacy-ebook.html` | Client e-book | ✓ Built | Section 0 URL |
| `moodle/CAPHE-FIN-001/ui/student-portal.html` | Headless course shell | ✓ Built | Section 0 iframe (Phase 1) |
| `moodle/CAPHE-FIN-001/modules/m06-budgeting/index.html` | M06 module UI | ✓ Built | Section 6 Page (Phase 1) |
| `moodle/CAPHE-FIN-001/modules/m01–m05/index.html` | Unit 1 module UIs | 🔲 Not built | Sections 1–5 (Phase 2) |
| `moodle/CAPHE-FIN-001/modules/m07–m18/index.html` | Unit 2–4 module UIs | 🔲 Not built | Sections 7–18 (Phase 2) |
| Moodle quiz: M03, M04, M06, M07, M13, Midterm, Final | Native Moodle | 🔲 Not in Moodle yet | Phase 1 |
| NestJS API + districtbridge plugin | Backend | 🔲 Not built | Phase 2–3 |

---
*CAPHE-FIN-001 Integration Plan v1.0 — 2026-11-12 — Zo Valentine, Professor of Information Systems*
