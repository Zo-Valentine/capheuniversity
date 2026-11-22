# Caphé University — California Curriculum Intake & Approval Engine
Version 0.1.0 | Initial geography: Los Angeles County, California | Initial course: High-school personal finance

This is an implementation scaffold, not a state or district approval, legal opinion, grant award, or claim that Caphé curriculum has been approved by CDE, SBE, LAUSD, or another LEA.

## Purpose
Guided, human-reviewed pipeline from authoritative source material to rights-cleared, standards-mapped, instructionally reviewed course packages and controlled Moodle publication.

Pipeline:
`Register source → preserve original/hash → rights review → extract → validate → map standards → instructional review → accessibility/privacy review → local review dossier → approve version → package → publish to Moodle`

## First ingestion priorities
**P0 — authoritative foundation**
- California Education Code / AB 2927 exact enacted text.
- CDE Personal Finance page and SBE-adopted Personal Finance Curriculum Guide.
- CDE Local Instructional Materials Adoption guidance.
- Relevant accessibility, privacy, and content-standard references.

**P1 — local implementation**
- CDE-linked course outlines, pilot examples, provider alignment tool.
- LAUSD instructional-materials policy as a local reference (verify current status).
- Publicly available LA County district/charter syllabi and board materials, each separately sourced.

**P2 — candidate instructional content**
- Public-domain government resources.
- Openly licensed lessons and resources.
- Partner-provided materials with written reuse/adaptation rights.
- Third-party curricula for benchmarking only unless redistribution rights are confirmed.

## California personal finance scope
CDE states public schools, including charter schools, must offer the standalone course beginning in 2027–28; the graduation requirement begins with the class of 2030–31. The SBE adopted the guide March 11, 2026.

The 13 statutory topic areas:
1. Banking for personal use, checking, savings, and minimizing fees.
2. Budgeting for independent living.
3. Employment and factors affecting net income.
4. Credit, credit scores, debt, and interest.
5. Loans, student loans, costs, and forgiveness policies.
6. Insurance: home, auto, health, and life.
7. Taxes, income tax, filing, tax forms, and pay stubs.
8. Investing and wealth building, including retirement accounts and securities.
9. Consumer protection, scams, fraud, and identity theft.
10. Financing college, workforce education, community college, CTE, apprenticeships, scholarships, merit aid, student loans, and applicable California programs.
11. Psychology and financial well-being.
12. Charitable giving.
13. Other topics directly and specifically relevant to personal finance (CDE examples include renting, buying a home, vehicle purchase/lease, digital finance, predatory lending, and California-specific financial information).

Topic 13 is a controlled extension, not a loophole for unrelated subjects. The course must be designed as a standalone semester course and checked against the adopted guide and current law.

## Approval states
`registered → rights_review → extraction_pending → extracted → standards_review → instructional_review → accessibility_review → approved → packaged → published`
Exceptions: `changes_requested`, `rejected`, `quarantined`, `superseded`, `withdrawn`.

Caphé internal approval is not LEA adoption. Local school/district review, procurement, and authorization remain separate.

## Directory map
- `config/`: pipeline rules, jurisdiction, authority levels, approval gates.
- `curriculum/california/personal-finance/`: initial course, topic list, source register, blueprint, deliverables.
- `intake/templates/`: source, course, rights, standards, instructional, accessibility, publication forms.
- `schemas/`: JSON Schema contracts.
- `database/`: starter PostgreSQL migration.
- `workflows/`: process and Moodle publication rules.
- `deliverables/`: output catalog and package manifest.
- `governance/`: privacy, licensing, LA local review, grant/sponsor evidence.
- `api/`: REST contract outline.

## Build order
1. Source registry and immutable source versions.
2. Original file storage, hash, and document extraction.
3. Standards registry and topic import.
4. Course blueprint, modules, objectives, assessments, mappings.
5. Rights, instructional, accessibility, privacy, and local review gates.
6. Digital deliverable generation.
7. Moodle staging publication through Moodle Web Services.

Do not write directly to Moodle's database. React calls FastAPI; FastAPI calls Moodle. Do not put student PII, credentials, or confidential files in Git.
