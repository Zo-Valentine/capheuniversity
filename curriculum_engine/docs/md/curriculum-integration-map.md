# Caphè University — Curriculum Integration Map
Version 0.1 | 2026-11-05 | California Personal Finance

This document maps existing Caphè curriculum assets to the intake-engine pipeline and identifies what has been completed, what requires rights/instructional review, and what remains open.

---

## 1. Source Foundation (CDE documents)

| Source ID | Label | File | Priority | Intake State |
|---|---|---|---|---|
| CA-CDE-PF-001 | CDE PF Landing Page | (web) | P0 | registered |
| CA-CDE-PF-002 | PFCG Main Guide | pfcg-finaldraft.docx | P0 | **extracted** (file present, extraction pending) |
| CA-CDE-PF-APDX1 | Fallbrook HS | pfcgapdx1fallbrookhs.pdf | P1 | extracted |
| CA-CDE-PF-APDX2 | Keyes USD | pfcgapdx2keyesusd.pdf | P1 | extracted |
| CA-CDE-PF-APDX3 | Foresthill Sem | pfcgapdx3foresthill.pdf | P1 | extracted |
| CA-CDE-PF-APDX4 | FUSD Pilot | pfcgapdx4fusdpilot.pdf | P1 | extracted |
| CA-CDE-PF-APDX5 | FUSD Revised | pfcgapdx5fresnousdrev.pdf | P1 | extracted |
| CA-CDE-PF-APDX6 | Provider Alignment Tool | pfcgapdx6pfcurrtool.pdf | **P0** | **⚠ awaiting alignment mapping** |
| CA-CDE-PF-APDX7 | EVERFI Semester | pfcgapdx7everfi.pdf | P2 | benchmarking only |
| CA-CDE-PF-APDX8 | Intuit for Education | pfcgapdx8intuitfored.pdf | P2 | benchmarking only |
| CA-CDE-PF-APDX9 | Junior Achievement | pfcgapdx9jafinlit.pdf | P2 | benchmarking only |
| CA-CDE-PF-APDX10 | IBSI | pfcgapdx10ibsi.pdf | P2 | benchmarking only |
| CA-CDE-PF-APDX11 | EVERFI Achieve PD | apdix11everfisachieve.pdf | P2 | benchmarking only |
| CA-CDE-PF-APDX12 | Intuit PD | apdix12intuitpdoffer.pdf | P2 | benchmarking only |

All 13 files are on disk with SHA-256 hashes recorded. P2 sources (APDX7–12) are third-party proprietary — available for benchmarking/scoping only; no content reuse until rights are confirmed.

---

## 2. Existing Caphè Courses → Intake Engine Mapping

### 2a. CAPHE-FIN-001 — Financial Systems Foundations (18-module semester course)
**Source:** `drvalentine/curriculum/caphe_financial_literacy_engine_v0_1/`
**Course JSON:** `drvalentine/courses/caphe-fin-001/course.json`

| Caphè Module | Topic | CA Statutory Ref | CDE PFCG Coverage | Intake State |
|---|---|---|---|---|
| M01 Orientation + Financial Mind | — | — | Pre-course framework | registered — not yet formally ingested |
| M02 Personal Financial System | PF-01, PF-02 | Banking + budgeting | APDX1–5 scope | registered |
| M03 Banking | PF-01 | Banking for personal use | PFCG §Banking | registered |
| M04 Income + Pay | PF-03 | Employment + net income | PFCG §Employment | registered |
| M05 Taxes | PF-07 | Taxes, pay stubs | PFCG §Taxes | registered |
| M06 Budgeting + Cash Flow | PF-02 | Budgeting for independent living | PFCG §Budgeting | registered |
| M07 Credit | PF-04 | Credit, scores, debt, interest | PFCG §Credit | registered |
| M08 Loans + Debt | PF-05 | Student loans, forgiveness | PFCG §Loans | registered |
| M09 Insurance + Risk | PF-06 | Home, auto, health, life | PFCG §Insurance | registered |
| M10 Consumer Protection | PF-09 | Scams, fraud, identity theft | PFCG §Consumer protection | registered |
| M11 Education + Career Financing | PF-10 | College, CTE, CalKIDS | PFCG §Education/career | registered |
| M12 Saving + Emergency Systems | PF-02, PF-13 | Budgeting extension | PFCG §Other PF topics | registered |
| M13 Investing + Wealth Building | PF-08 | Retirement, stocks, bonds | PFCG §Investing | registered |
| M14 Financial Psychology | PF-11 | Psychology + well-being | PFCG §Psychology | registered |
| M15 Charitable Giving | PF-12 | Charitable giving | PFCG §Giving | registered |
| M16 Major Decisions | PF-13 | Renting, housing, vehicles | PFCG §Other PF topics | registered |
| M17 Financial Operating System | PF-02 | Budgeting, review systems | PFCG §Budgeting | registered |
| M18 Capstone + Review | PF-01–13 | All 13 statutory areas | Full PFCG | registered |

**All 13 statutory topic areas (PF-01 through PF-13) are covered.**
Next step: run Appendix 6 Provider Alignment Tool against each module to produce the formal compliance mapping.

### 2b. Intake Engine Blueprint (CAPHE-CA-PF-001) — 12-module sequence
**Source:** `curriculum/california/personal-finance/course-blueprint.yaml`

This is the intake engine's proposed regulatory sequence (12 modules, topic-grouped). It differs from CAPHE-FIN-001's 18-module system-thinking sequence. Both are valid; they serve different audiences:

| Blueprint Module | FIN-001 Module Equivalent | Gap / Notes |
|---|---|---|
| M01 Money systems + banking | M03 Banking, M02 System | Covered |
| M02 Budgeting + independent living | M06 Budgeting, M12 Saving | Covered |
| M03 Employment, income, taxes | M04 Income, M05 Taxes | Covered |
| M04 Credit, debt, borrowing | M07 Credit, M08 Loans | Covered |
| M05 Insurance + risk | M09 Insurance | Covered |
| M06 Investing + long-term wealth | M13 Investing | Covered |
| M07 Consumer protection + digital finance | M10 Consumer protection | Covered (digital finance in M16) |
| M08 Education + career financing | M11 Education + career | Covered |
| M09 Financial psychology + well-being | M14 Psychology | Covered |
| M10 Giving + community finance | M15 Charitable giving | Covered |
| M11 Housing + vehicle decisions | M16 Major decisions | Covered |
| M12 Capstone | M18 Capstone | Covered |

**Gap:** Blueprint M07 "digital finance" case draws from PF-13 (Other topics). FIN-001 addresses this in M16; consider adding an explicit digital finance activity to M10 in the Moodle build.

---

## 3. Other Caphè Courses with Financial Literacy Relevance

| Course | Path | Relevant Overlap | Integration Action |
|---|---|---|---|
| cap-car-102 | drvalentine/courses/cap-car-102 | Vehicle total cost (PF-13) | Extract vehicle-decision content → feeds M11/M16 |
| caphe-algebra / caphe-algebra2 | drvalentine/courses/caphe-algebra* | Financial math foundations | Pre-requisite pathway; link in Moodle enrollment prerequisite |
| cap-python-for-business | drvalentine/courses/cap-python-for-business | Financial data analysis | Elective enrichment; not part of PF-001 scope |
| ai-fundamentals-101 | drvalentine/courses/ai-fundamentals-101 | Digital finance / AI scams (PF-09, PF-13) | Candidate enrichment module for M10 Consumer Protection |
| leading-through-digital-transformation | drvalentine/courses/leading-through-digital-transformation | Financial decision-making context | Adult/C-suite learners only; not HS PF scope |

---

## 4. Integrations Available for Ingestion Pipeline

Relevant clients in `integrations/` for the curriculum pipeline:

| Client | File | Use in Intake Pipeline |
|---|---|---|
| BLS client | integrations/bls_client.py | Pull wage/occupation data for M04 Income + Pay and M11 Education/Career modules |
| HubSpot client | integrations/hubspot_client.py | CRM tracking of institutional outreach (districts, charters) |
| Gmail client | integrations/gmail_client.py | Automated rights-review and approval notification emails |
| Stripe client | integrations/stripe_client.py | Enrollment/payment for adult learner tracks |
| Typeform client | integrations/typeform_client.py | Financial Mind questionnaire delivery (M01) |

**BLS integration is highest-value next step:** real occupational data makes M04 (Income + Pay) and M11 (Education + Career Financing) empirically grounded and California-specific.

---

## 5. Next Steps by Priority

### P0 — Required before any Moodle publication
- [ ] Extract full text from `pfcg-finaldraft.docx` (CA-CDE-PF-002) → normalize into standards records
- [ ] Run CAPHE-FIN-001 against APDX6 Provider Alignment Tool → produce compliance matrix
- [ ] Complete rights review for CA-CDE-PF-002 through APDX5 (CDE documents)
- [ ] Complete instructional review (intake/templates/instructional-review.yaml) for CAPHE-FIN-001 modules

### P1 — Before district/school pilots
- [ ] Wire BLS client → M04 and M11 module data layer
- [ ] Add digital finance activity to M10 (closes CAPHE-CA-PF-001 M07 gap)
- [ ] Run accessibility review template against all 18 Moodle sections
- [ ] Build local review dossier per governance/los-angeles-local-review.md

### P2 — Enrichment and expansion
- [ ] cap-car-102 vehicle content → extract to M16 Major Decisions supplementary activity
- [ ] ai-fundamentals-101 AI scams module → candidate M10 enrichment
- [ ] caphe-algebra pathway → wire as Moodle enrollment prerequisite option
- [ ] Typeform Financial Mind questionnaire → wire scoring/recommendation logic (closes gap noted in course.json reporting block)

---

## 6. Regulatory Anchor

**AB 2927 (CA Ed Code 51284.5):** standalone personal finance course required in public high schools beginning 2027–28; graduation requirement for class of 2030–31. SBE adopted PFCG March 11, 2026.

Caphè internal approval ≠ LEA adoption. Any school/district use requires separate local review per LEA policy (see governance/los-angeles-local-review.md and governance/licensing-and-provenance.md).
