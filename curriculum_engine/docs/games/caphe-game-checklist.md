# Caphè University — Ongoing Progress Checklist
<!-- Living document — update status inline. Format: [ ] pending | [x] complete | [~] in progress -->
<!-- Last updated: 2026-11-07 -->

---

## 1. The First Paycheck — MVP Acceptance Criteria
> _"The first release is ready for pilot consideration when:"_ (mvp-design.md §8)

### Technical Completion
- [~] Phaser 3 + TypeScript project scaffold created
- [~] Scene structure: PreloadScene → PaycheckScene → BankingScene → BudgetScene → UnexpectedScene → ReviewScene
- [~] Budget engine: prevents invalid allocations, real-time balance update
- [~] Decision engine: scenario JSON loaded independently of game logic
- [~] Score engine: 4 dimensions (concept, reasoning, planning, reflection)
- [~] Dialogue system: character speech bubbles with idle/talking/thinking states
- [~] FastAPI game session backend stub
- [~] Sample scenario JSON for all 4 scenes
- [ ] npm install passes, `npm run dev` launches in browser

### Game Playability (MVP Gate)
- [ ] Learner can start and complete a full game session
- [ ] Character dialogue and reactions work (Jordan + Alex at minimum)
- [ ] The paycheck scenario calculates net income correctly
- [ ] The learner can compare two bank accounts
- [ ] The learner can allocate income to budget categories
- [ ] The budget engine prevents invalid allocations
- [ ] An unexpected expense changes the financial scenario
- [ ] The game provides instructional feedback after each decision
- [ ] A final learning summary is produced at scene 5 (ReviewScene)
- [ ] Session progress can be persisted (local storage for MVP)
- [ ] The activity works on desktop and tablet (responsive layout)
- [ ] An educator can review the learning evidence (session JSON export)

### Learning Quality (MVP Gate)
- [ ] Paycheck scene accurately reflects CA pay stub (gross, SDI, FICA, state tax, net)
- [ ] Banking scenario uses fictional but realistic CA account options (no real bank names)
- [ ] Budget values use CA minimum wage baseline ($16/hr × 20hrs scenario)
- [ ] Unexpected expense is realistic for CA young adult (car repair or medical copay)
- [ ] Review scene shows 4-dimension score (not a single wealth score)
- [ ] Disclaimer: "Illustrative values; not financial advice" present on all financial screens

### Accessibility (MVP Gate)
- [ ] Keyboard navigation functional for all decision points
- [ ] Minimum contrast ratio 4.5:1 on all text
- [ ] Reduced-motion option available
- [ ] Game functional without audio (captions/text fallback)

---

## 2. Course Checklist — CAPHE-CA-PF-001
> Financial Literacy for Independent Living (12-module sequence)

### Curriculum Framework
- [x] statutory-topics.yaml (13 PF topics defined)
- [x] course-blueprint.yaml (12-module sequence)
- [x] budgeting-framework.yaml (M02 — full ontology prototype)
- [ ] course-framework.yaml for M01 (Banking)
- [ ] course-framework.yaml for M03 (Employment/Taxes)
- [ ] course-framework.yaml for M04 (Credit/Debt)
- [ ] course-framework.yaml for M05 (Insurance)
- [ ] course-framework.yaml for M06 (Investing)
- [ ] course-framework.yaml for M07 (Consumer Protection)
- [ ] course-framework.yaml for M08 (Education Financing)
- [ ] course-framework.yaml for M09 (Financial Psychology)
- [ ] course-framework.yaml for M10 (Giving)
- [ ] course-framework.yaml for M11 (Housing/Vehicles)
- [ ] course-framework.yaml for M12 (Capstone)

### Student Deliverables (per module — OUT-Mxx-01)
- [x] M02 Student Workbook: `deliverables/student-workbook-m02-budgeting.html`
- [ ] M01 Student Workbook
- [ ] M03 Student Workbook
- [ ] M04–M12 Student Workbooks

### Administrator Deliverables (per module — OUT-Mxx-02)
- [ ] M01–M12 Administrator Guides

### Institutional Deliverables (per module — OUT-Mxx-03)
- [ ] M01–M12 Institutional Overviews

### Public Collections (priority launch)
- [x] CA-ALIGN-001: California Standards Alignment Guide (`deliverables/caphe-university-california-alignment-guide.html`)
- [x] COL-A-01: CA PF Practical Guide (`deliverables/collection-a/ca-pf-practical-guide.html`)
- [x] COL-A-03: The 13 Topics Explained (`deliverables/collection-a/13-topics-explained.html`)
- [x] COL-D-01: 2027–28 School Readiness Checklist (`deliverables/collection-d/school-readiness-checklist.html`)
- [x] COL-B-03: Sample One-Week Lesson Planner (`deliverables/collection-b/sample-lesson-planner.html`)
- [x] COL-B-05: M02 Student Self-Assessment (`deliverables/collection-b/m02-student-assessment.html`)
- [x] COL-C-01: Understanding Your First Paycheck (`deliverables/collection-c/first-paycheck-explainer.html`)
- [ ] COL-B-01: Teacher Planning Workbook
- [ ] COL-F-01: California Source Register
- [ ] COL-E-01: Financial Literacy Partnership Brief

---

## 3. Curriculum Checklist — Governance and Compliance

### Source and Rights
- [x] licensing-and-provenance.md
- [x] source-register.yaml (skeleton)
- [ ] source-register.yaml: populated with all pfcg appendix sources
- [ ] source-register.yaml: rights status verified for each source
- [ ] SHA-256 manifest for all source PDFs

### Standards Alignment
- [x] CA-ALIGN-001 alignment guide (HTML)
- [x] apdx6-provider-alignment-completed.md
- [ ] Jump$tart crosswalk YAML (all 13 PF topics × Jump$tart standards)
- [ ] PFCG Provider Alignment Tool (Appendix 6) evidence completed

### Governance
- [x] governance/los-angeles-local-review.md
- [x] governance/licensing-and-provenance.md
- [x] governance/privacy-and-data-minimization.md
- [ ] governance/los-angeles-local-review.md: completed with LAUSD-specific review criteria
- [ ] Privacy impact assessment for game learner data
- [ ] Age-appropriate data collection policy (COPPA/FERPA review)

---

## 4. Project Checklist — Technical Infrastructure

### Database
- [x] 001_curriculum_intake.sql (schema defined)
- [ ] Game data model migrated: game, game_version, scenario, scene, character, dialogue, decision, game_session, game_event, assessment_result
- [ ] Alembic migration for game schema

### API
- [ ] FastAPI game session endpoints (start, event, complete, result)
- [ ] Authentication: pseudonymous learner IDs (no PII in game events)
- [ ] Server-side score validation (never trust browser-side scores)

### Platform
- [ ] Moodle 4.3+ installed and configured
- [ ] Course CAPHE-CA-PF-001 created in Moodle
- [ ] Game embedded as browser activity (LTI in later release)
- [ ] n8n: game completion → educator notification workflow

### Infrastructure
- [x] EC2 instance (54.144.93.210) — CurbIQ (separate product)
- [ ] EC2 or Render instance for caphe-university game API
- [ ] PostgreSQL for game session storage
- [ ] Object storage (S3 or R2) for game assets

### Open Questions — Human in the Loop Required
- [ ] **CHARACTER DESIGN**: Jordan and Alex character art — commission artist, use CC-licensed assets, or Krita originals? Budget/timeline?
- [ ] **DOMAIN**: Public resource center URL — capheuniversity.com subdirectory, or separate domain?
- [ ] **MOODLE HOSTING**: Self-hosted EC2 vs. managed Moodle hosting (MoodleCloud)?
- [ ] **GAME PERSISTENCE**: MVP uses localStorage — when does FastAPI session backend need to be live?
- [ ] **CONTENT REVIEW**: Who reviews and approves each module workbook before publication? (instructional reviewer name needed)
- [ ] **SPONSOR CONTACTS**: Any active sponsor conversations that should shape the Partnership Brief format?

---

## 5. Upcoming Build Queue (prioritized)

| Priority | Item | Type | Status |
|---|---|---|---|
| 1 | `npm run dev` — verify game launches | setup | pending |
| 2 | PaycheckScene: working net income calculation | game | in-progress |
| 3 | BudgetScene: interactive slider/input allocation | game | in-progress |
| 4 | COL-A-01: CA PF Practical Guide HTML | deliverable | ✅ complete |
| 5 | COL-A-03: The 13 Topics Explained HTML | deliverable | ✅ complete |
| 6 | COL-D-01: School Readiness Checklist HTML | deliverable | ✅ complete |
| 6b | COL-B-03: M02 Lesson Planner HTML | deliverable | ✅ complete |
| 6c | COL-B-05: M02 Student Assessment HTML | deliverable | ✅ complete |
| 6d | COL-C-01: First Paycheck Explainer HTML | deliverable | ✅ complete |
| 7 | M01 course-framework.yaml | curriculum | pending |
| 8 | M03 course-framework.yaml | curriculum | pending |
| 9 | COL-B-01: Teacher Planning Workbook | deliverable | pending |
| 10 | FastAPI game session endpoints | backend | pending |
| 11 | source-register.yaml population | governance | pending |
