# Caphé University Website — UI Directory

Static website MVP for Caphé University. Two public pages built in plain HTML/CSS/JS with no build step required.

## Structure

```
ui/
├── index.html          Homepage: positions the brand, routes by audience
├── teachers.html       Teacher Resource Center: free resource library + educator access
├── assets/
│   ├── css/styles.css  Shared design system (forest green, ivory, gold palette)
│   └── js/
│       ├── data.js     Resource catalog content (titles, descriptions, section previews)
│       └── app.js      Navigation, search, modal, form handling
└── resources/
    └── README.md       PDF publishing requirements and status tracker
```

## Run locally

```bash
cd "/Users/crafted_sphere/caphe edu/drvalentine/caphe_university/curriculum_engine/ui"
python -m http.server 8000
```

Open http://localhost:8000 — both pages share the same assets.

---

## Deliverable-to-Website Mapping

The table below connects every authored Caphé University deliverable to its corresponding website section. Use it to know where a finished document or asset surfaces publicly and what the website currently shows in its place.

### CAPHE-FIN-001 Course — High School Financial Systems Foundations

| Deliverable | Location in repo | Website surface |
|---|---|---|
| Full course (20 sections, 18 pages, 7 quizzes) | `moodle/CAPHE-FIN-001/` | `index.html#access` → Platform access section; Moodle at localhost:8890 |
| Course syllabus | `docs/financial-literacy/caphe-deliverables/deliverables/` | `teachers.html` resource library → Course Blueprint card (planning context) |
| Student workbook | `caphe-deliverables/deliverables/` | `teachers.html` → Student Financial Life Workbook card (`student-workbook`) |
| 4 lesson plans (LP-01 to LP-04) | `caphe-deliverables/deliverables/` | `teachers.html` → Educator Starter Kit + Instructor Guide cards |
| 5 instructor docs (D09-01 to D09-05) | `caphe-deliverables/deliverables/` | `teachers.html` → Instructor & Facilitator Guide card (`instructor-guide`) |
| 5 assessments | `caphe-deliverables/deliverables/` | `teachers.html` → 13-Topic Alignment Matrix card (evidence column) |
| 3 classroom activities | `caphe-deliverables/deliverables/` | `teachers.html` → Student Workbook card (practice activities) |
| Differentiation guide | `caphe-deliverables/deliverables/` | `teachers.html` → Instructor Guide card (accessibility section) |
| COL-D-02 Professor Readiness Scorecard (100/100) | `caphe-deliverables/deliverables/governance/` | `index.html#instruction` → Professor-led instruction section |
| Privacy / governance review (FERPA, AB 1584) | `caphe-deliverables/deliverables/governance/` | `index.html#institutions` → Trust and compliance (future `trust.html`) |
| Question bank XML (22 questions) | `moodle/CAPHE-FIN-001/` | LMS only — not surfaced on public website |

### Teacher Resource Center — Public Free Resources

The five website resource cards map directly to deliverables authored or planned:

| Card (`data-resource` key) | Maps to deliverable | Status |
|---|---|---|
| `starter-kit` — California Personal Finance Educator Starter Kit | Educator planning guide (to be authored as PDF) | Description + preview live; PDF pending |
| `course-blueprint` — Course Blueprint | Course syllabus / scope and sequence | Description + preview live; PDF pending |
| `student-workbook` — Student Financial Life Workbook | Student workbook from CAPHE-FIN-001 deliverables | Description + preview live; PDF pending |
| `alignment-matrix` — 13-Topic Alignment Matrix | CDE PF-01–PF-13 coverage matrix | Description + preview live; PDF pending |
| `instructor-guide` — Instructor & Facilitator Guide | D09 instructor documentation series | Description + preview live; PDF pending |

To activate a download link: place the reviewed PDF in `resources/`, then update the resource card's `<button>` to an `<a href="resources/<filename>.pdf">` and remove the modal.

### Interactive Learning — BudgetScene Game

| Deliverable | Location in repo | Website surface |
|---|---|---|
| BudgetScene: The First Paycheck | `moodle/CAPHE-FIN-001/games/the_first_paycheck/` | `index.html#learning` → Learning experience section (Understand → Practice → Reflect → Apply) |
| Game companion guide | `games/the_first_paycheck/companion.html` | Referenced in Instructor Guide; linked from course LMS |

The learning section on the homepage describes the four-step pedagogy (Understand, Practice, Reflect, Apply) that BudgetScene embodies. When the game becomes publicly accessible, it links directly to this section.

### Moodle LMS — Platform Access

| Component | Location | Website surface |
|---|---|---|
| Moodle 5.2.1+ instance | `lms/` (PHP dev server at localhost:8890) | `index.html#access` → Platform access banner; `teachers.html#educator-access` → Educator registration form |
| Launch tutorial | `docs/lms-launch.md` | Developer reference — not public-facing |
| End-to-end test suite | `moodle/CAPHE-FIN-001/tests/test_student_e2e.py` | QA only — not public-facing |
| Test logs | `logs/caphe-fin-001/` | QA only |

The educator registration form on `teachers.html` is the prototype intake point. When connected to FastAPI + Moodle provisioning, it creates educator accounts with access to CAPHE-FIN-001 and the resource library.

### California Framework — Statutory Alignment

| Deliverable | Website surface |
|---|---|
| 13 statutory topic areas (AB 2927) | `teachers.html#california-framework` → Framework card with topic chips |
| CDE PF-01–PF-13 alignment | `teachers.html` → 13-Topic Alignment Matrix resource card |
| 2027–28 / 2030–31 timeline | `index.html#california` → Stat panel |

### Institutional Services — Schools and Partners

| Service | Website surface |
|---|---|
| Course readiness engagement | `index.html#institutions` → Service card 01 |
| Curriculum development | `index.html#institutions` → Service card 02 |
| Educator development workshops | `index.html#institutions` → Service card 03 |
| Bank / sponsor partnership | `index.html#partners` → Partner panel |
| Institutional inquiry | `index.html#institution-inquiry` → Lead form |
| Sponsor inquiry | `index.html#sponsor-inquiry` → Lead form |

---

## Integration Roadmap

The website is a static prototype. These are the three wiring points that connect it to the live Caphé backend:

1. **Educator registration** (`teachers.html#educator-access`) → `POST /api/v1/educator-registrations` → Moodle account provisioning + n8n onboarding
2. **Institutional inquiry** (`index.html#institution-inquiry`) → `POST /api/v1/leads` → CRM + notification
3. **Sponsor inquiry** (`index.html#sponsor-inquiry`) → `POST /api/v1/leads` → CRM + notification

The integration point in `app.js` is the `submitLead()` function — replace the prototype stub with the real fetch call when the FastAPI service is running.

---

## Pages Not Yet Built

Two navigation links reference pages that do not exist yet:

- `trust.html` — Trust and privacy (FERPA, AB 1584/SOPIPA, data handling)
- `about.html` — About Caphé University

Redirect these links to `#institutions` and `#california` respectively until those pages are authored.

---

*Last updated: 2026-11-16 · Caphé University · Zo Valentine*
