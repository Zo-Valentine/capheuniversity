# Caphé University — website and product architecture

The site should communicate two things at once:

1. A working product exists: visitors can explore California education requirements, generate useful reports, and download tangible research assets.
2. A larger platform is being built in deliberate phases: curriculum, educator tools, institutional deployment, and sponsor intelligence are visible in the product architecture without being misrepresented as finished.

I recommend positioning the first release around California Education Intelligence rather than a generic LMS homepage. It gives investors and school partners something concrete to evaluate before the full course platform is ready.

The central user journey becomes:

Explore a California education requirement → understand its implications → generate an actionable report → download the report → move into curriculum and implementation resources.

That makes the website a useful product in its own right, while establishing the foundation for the larger Caphé platform.The design and implementation map is defined, but the HTML website files and ZIP package have not been created. Data analysis is currently unavailable; it may become available again in approximately 22 hours and 20 minutes, though that is an estimate, not a guarantee.

The earlier curriculum intake engine ZIP remains a separate, successfully delivered artifact. This new website build has not been applied to it.

## 1. Proposed website structure

The website should have nine pages:

| Page                    | Purpose                                    | Initial status   |
| ----------------------- | ------------------------------------------ | ---------------- |
| Home                    | Explain Caphé's value and platform         | Active           |
| Policy Intelligence     | California requirements and source library | Active MVP       |
| Report Library          | Downloadable briefs, matrices, and guides  | Active / Preview |
| Report Detail           | Detailed analysis and PDF export           | Active / Preview |
| Course Library          | Course catalog and learning pathways       | Preview          |
| Course Detail           | Personal finance course blueprint          | Preview          |
| Institutional Workspace | School review and implementation tools     | Coming soon      |
| Partner Intelligence    | Sponsor programs and aggregate reporting   | Coming soon      |
| Roadmap                 | Full phased product architecture           | Active           |

The website should use three distinct status labels:

-

  Active

  &#x20;Available and usable in the current release.


-

  Preview

  &#x20;Demonstrable interface or sample content, potentially using mock data.


-

  Coming soon

  &#x20;Planned functionality, not yet available.



This distinction is important for investor credibility. A mock dashboard should look like a real product preview, but its sample data must be explicitly identified as illustrative.

## 2. The MVP: California Education Intelligence

Recommended first release

The first feature should be a public-facing intelligence hub, not the course LMS.

CAPHE UNIVERSITY · CALIFORNIA INTELLIGENCE

# Understand the requirement. Plan the response.

A structured intelligence hub for California education requirements, curriculum guidance, and implementation.

# 13

Statutory topic areas

# 2027–28

Course-offering period

Featured report\
California Personal Finance Requirement — Implementation Brief

Sample PDF deliverable

Report-generation workflow

1. Choose a requirement or policy area.
2. Review statutory and CDE source material.
3. Select a report type.
4. Review findings, implications, and action steps.
5. Export a documented PDF.

Conceptual interface preview, not a deployed website.

### What the first report engine should produce

| Digital asset              | Purpose                                      |
| -------------------------- | -------------------------------------------- |
| Implementation brief       | Explain the requirement and timeline         |
| Statutory topic matrix     | Show all 13 required areas                   |
| Course coverage matrix     | Compare a course against the topic areas     |
| Local review guide         | Organize instructional-materials review      |
| School readiness checklist | Identify implementation gaps                 |
| Source register            | Preserve references and source dates         |
| Change report              | Explain what changed between policy versions |

The differentiator is not simply summarizing state rules. It is turning them into usable institutional documents.

For example, a school leader should be able to download a report that answers:

- What is required?
- By when?
- Which topics must be covered?
- What documentation should the school assemble?
- What local decisions remain?
- What should happen next?

## 3. Product sequence and why it matters

Phase 1 — Intelligence

MVP

California source intelligence, report library, PDF exports, and implementation tools.

Reason: Establish immediate value and credibility. Create the reusable information foundation.

Phase 2 — Curriculum Studio

Next

Course blueprints, lessons, objectives, assessments, standards mappings, and educator resources.

Reason: Curriculum should be built on verified requirements, not disconnected research.

Phase 3 — Institutional Workspace

Planned

School accounts, review queues, local adoption dossiers, educator access, and Moodle deployment.

Reason: Institutional workflows become useful once there is a complete, reviewable course package.

Phase 4 — Sponsor Intelligence

Planned

Program logic models, aggregate participation, implementation reports, and partner dashboards.

Reason: Sponsor reporting needs real implementation evidence, not projected or invented outcome metrics.

Phase 5 — Expansion

Planned

More California subjects, workforce pathways, jurisdictions, and institutional integrations.

Reason: Expand after the first course and institutional deployment model are repeatable.

## 4. Technical architecture

I recommend a modular architecture that preserves the existing Moodle investment.

React website / Caphé interface

Public intelligence · Reports · Course catalog · Workspaces

FastAPI application layer

Authentication · Report generation · Workflow orchestration · APIs

PostgreSQL

Sources · Courses · Standards · Reviews · Versions

Object storage

PDFs · Source files · Course packages · Evidence

n8n

Notifications · Review routing · Scheduled checks

PDF service

Templates · Citations · Report versions · Exports

Moodle

Learning delivery and learner activity — integrated in later phases

## 5. Investor presentation strategy

The website should demonstrate a complete product vision without claiming every module is operational.

I would give investors three visible layers:

1. Available assets: reports, research, source registers, and the working intelligence experience.
2. Demonstrable prototypes: course catalog, course blueprint, institutional workspace, sponsor dashboard.
3. Planned capabilities: integrations, workflow automation, multi-jurisdiction expansion, and advanced reporting.

The most important distinction: a report should be a real, downloadable asset, even if the automated report-generation engine is still being developed. A prototype dashboard can use mock data, but should never present that data as actual program performance.

## 6. What remains to be built

The next website deliverable should contain:

- Eight to nine standalone HTML pages.
- Shared responsive CSS and navigation.
- JavaScript for search, filters, and report interactions.
- Mock JSON records for reports, courses, institutions, and sponsor dashboards.
- A real sample California implementation PDF.
- Print-to-PDF functionality for report previews.
- A README with local setup instructions.
- A ZIP containing the complete website directory.

That website package is not yet created. The design and content map above are the specification for it, not a download or completed codebase.

The first release should make the California intelligence hub genuinely useful. The rest of the site should make the full Caphé University platform legible to investors, schools, and funding partners.


## 7. User Interface
Yes. I can show the visual direction directly here without generating files or using data analysis.

Below are three proposed website screens: the homepage, the California Intelligence hub, and the institutional/partner experience. These are visual mockups, not deployed HTML pages.

## 1. Homepage — Caphé University

## C

## Caphé University

PRODUCT PREVIEW

Platform　 Intelligence　 Courses　 Institutions　 Partners

Explore ↗

THE EDUCATION INTELLIGENCE LAYER

# Turn education requirements into actionable learning.

California education policy, curriculum design, educator resources, and institutional implementation — connected in one platform.

Explore intelligence ↗

View roadmap

FEATURED CALIFORNIA INTELLIGENCE

# 13

## Statutory personal finance topic areas

Course offering

2027–28

Graduation requirement

Class of 2030–31

Download implementation brief ↓

# A tangible first product.

Active

### Policy intelligence

Requirements, timelines, and source references.

Preview

### Actionable reports

Briefs, matrices, and implementation tools.

Coming soon

### Curriculum Studio

Courses, lessons, assessments, and mapping.

Coming soon

### Partner intelligence

Program reporting and institutional reach.

Visual concept · Homepage

## 2. California Education Intelligence — the MVP

This is the most important screen. It should feel like a research product, not a marketing page.

## Caphé University

INTELLIGENCE HUB

CALIFORNIA / EDUCATION POLICY

# California education intelligence.

Research requirements, understand implementation, and generate useful institutional documents.

FEATURED REQUIREMENT

## Personal Finance Education — AB 2927

State guide adopted

13 statutory topics

Course offering

### 2027–28

Graduation requirement

### 2030–31

## Explore the requirement

01

Statutory requirements

What the law requires

02

State guidance

CDE and SBE resources

03

Local adoption

Institutional review process

04

Implementation

What schools need to do

## Downloadable intelligence

Implementation brief

Active

Requirement, timelines, topic areas, and school action checklist.

PDF REPORT ↓

13-topic coverage matrix

Preview

Map topics to objectives, lessons, assessments, and evidence.

VIEW SAMPLE →

LA implementation readiness

Coming soon

A structured checklist for local institutional planning.

Visual concept · Intelligence dashboard

## 3. Report detail — the tangible asset

A report page should feel like a professional research publication with an export function.

## Caphé Research

REPORT PREVIEW

CALIFORNIA EDUCATION / POLICY BRIEF

# Personal Finance Education: Implementation Guide

Report ID CA-PF-001 · Version 1.0 · November 2026

Executive summary

California's standalone personal finance course requirement creates a defined implementation timeline for public schools. This brief translates the requirement into a planning sequence and evidence checklist.

## What institutions need to understand

1. Course offering requirement and timeline.
2. All 13 statutory topic areas.
3. State curriculum guidance.
4. Local instructional-materials review.
5. Educator and deployment readiness.

Recommended actions

- Identify local decision authority.
- Map the proposed course against statutory topics.
- Document rights and accessibility reviews.
- Prepare a local implementation record.

Export report as PDF ↓

Visual concept · Report detail and print layout

## 4. Partner intelligence — future sponsor product

## Partner Workspace

Coming soon

# Education program intelligence.

A consolidated view of program delivery, institutional participation, and aggregate outcomes.

# 12

Partner schools

# 840

Learners reached

# 76%

Module completion

# 4.4/5

Educator feedback

Program delivery

School onboarding

Illustrative 80%

Educator readiness

Illustrative 65%

All dashboard figures are fabricated demonstration data, not actual program results.

## 5. The design direction

I recommend keeping this visual system consistent:

- Deep forest green: institutional trust and stability.
- Warm off-white: research and editorial readability.
- Muted lime: active actions and highlights.
- Gold: milestones and important annotations.
- Typography: modern sans-serif, editorial headings, restrained data presentation.
- Interface: clean research dashboard, not a traditional school website.

The key design decision is that the intelligence hub should be the center of the site, with curriculum and sponsor tools presented as connected products.

The next implementation should translate these screens into standalone HTML pages with shared navigation, responsive CSS, report detail pages, and working PDF/print interactions.