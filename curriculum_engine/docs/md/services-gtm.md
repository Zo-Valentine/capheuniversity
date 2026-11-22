# Caphé University — Revenue Operating System v1.0

Source-of-truth architecture, service catalog, directory structure and automation configuration

Principal: Zo Valentine\
Professional positioning: Instructional Designer | Professor of Information Systems\
Business model: Education intelligence, curriculum development, educator readiness and institutional implementation.

The goal is to turn the service matrix into an operating system that can answer five questions at any time:

1. What can Caphé sell today?
2. Who buys each service, and what problem are they paying us to solve?
3. What exactly must be delivered?
4. How much should we charge, and what does fulfillment cost?
5. What is the next revenue opportunity after delivery?

I recommend a PostgreSQL-centered architecture, with Notion as the human-facing management workspace and n8n as the automation layer. The database—not Notion, a spreadsheet, or an automation workflow—will be the authoritative source of truth.

One delivery limitation: I can lay out the complete directory and provide the configuration and schema contents here, but I cannot provide a verified downloadable ZIP in this session. The structure below is designed to be copied directly into a repository.

## 1. System architecture

## Caphé Revenue Operating System

01 — Commercial identity

Zo Valentine · Caphé positioning · Service promise · Buyer segments

02 — Service catalog

SKUs · Scope · Pricing · Deliverables · Readiness status

03 — Audience & buyer

Segments · Decision makers · Problems · Acquisition channels

04 — Packaging & pricing

Offers · Quotes · Margins · Payment milestones

05 — Revenue pipeline

Lead → Discovery → Proposal → Contract → Invoice → Delivery → Renewal

06 — Fulfillment & evidence

Project tasks · Deliverables · Quality audit · Acceptance · Case studies

PostgreSQL

System of record

n8n

Automation

Notion

Human workspace

### Component responsibilities

| Component            | Responsibility                                               | Authority                              |
| -------------------- | ------------------------------------------------------------ | -------------------------------------- |
| PostgreSQL           | Services, prices, packages, leads, engagements, deliverables | Authoritative                          |
| YAML configuration   | Version-controlled commercial definitions and defaults       | Controlled configuration               |
| Notion               | Internal catalog views, planning, review and collaboration   | Read/write through governed sync       |
| n8n                  | Notifications, routing, reminders, task creation             | Orchestration only                     |
| CRM                  | Contacts, organizations, opportunities and activity          | CRM authority for relationship records |
| Accounting/invoicing | Invoices, payment status, tax and financial ledger           | Financial authority                    |
| Website              | Public service pages and lead capture                        | Published view, not source of truth    |

Important separation: PostgreSQL owns the service definition and delivery status. The accounting system owns the financial ledger. The CRM owns relationship activity. n8n moves information between them; it should not become the only place where business data exists.

## 2. Initial commercial scope: what goes live first

We will not activate the entire six-division catalog as if everything were already operational.

The first release focuses on six services with comparatively high delivery readiness.

| Priority | Service ID | Service                       | Initial price | Status |
| -------- | ---------- | ----------------------------- | ------------- | ------ |
| 1        | EDU-01     | Professor Readiness Audit     | $750          | Active |
| 2        | INT-01     | Education Intelligence Brief  | $750          | Active |
| 3        | CUR-01     | Course Blueprint              | $2,000        | Active |
| 4        | EDU-03     | Instructor Workshop           | $1,500        | Pilot  |
| 5        | INT-02     | Curriculum Alignment Audit    | $2,500        | Pilot  |
| 6        | INS-03     | Institutional Readiness Audit | $2,000        | Pilot  |

The status labels have operational meaning:

- Active: Caphé can accept and fulfill the defined scope now.
- Pilot: Caphé can deliver a controlled engagement, with scope and review limitations disclosed.
- Preview: A demonstrable prototype or sample, not a production service.
- Planned: Not currently offered for delivery.

A service should only move to Active after its delivery template, acceptance criteria, quality process, pricing and responsible owner exist.

## 3. Repository directory tree

The repository should separate business definitions, technical infrastructure, sales operations and service delivery.

```
caphe-revenue-os/
│
├── README.md
├── VERSION
├── .env.example
├── .gitignore
│
├── config/
│   ├── identity.yaml
│   ├── services.yaml
│   ├── audiences.yaml
│   ├── packages.yaml
│   ├── pricing.yaml
│   ├── pipeline.yaml
│   ├── fulfillment.yaml
│   ├── governance.yaml
│   └── integrations.yaml
│
├── schemas/
│   ├── service.schema.json
│   ├── audience.schema.json
│   ├── package.schema.json
│   └── deliverable.schema.json
│
├── database/
│   ├── migrations/
│   │   ├── 001_core_catalog.sql
│   │   ├── 002_revenue_pipeline.sql
│   │   └── 003_fulfillment.sql
│   └── seeds/
│       ├── services.sql
│       ├── audiences.sql
│       └── packages.sql
│
├── sales/
│   ├── discovery/
│   │   ├── discovery-questionnaire.md
│   │   └── qualification-rules.yaml
│   ├── proposals/
│   │   ├── proposal-template.md
│   │   └── scope-of-work-template.md
│   ├── contracts/
│   │   └── contract-checklist.md
│   └── pricing/
│       └── quote-calculator.md
│
├── delivery/
│   ├── service-templates/
│   │   ├── EDU-01-professor-readiness/
│   │   ├── INT-01-intelligence-brief/
│   │   ├── CUR-01-course-blueprint/
│   │   ├── EDU-03-instructor-workshop/
│   │   ├── INT-02-curriculum-alignment/
│   │   └── INS-03-institutional-readiness/
│   │
│   ├── quality-assurance/
│   │   ├── deliverable-review.md
│   │   └── client-acceptance.md
│   │
│   └── onboarding/
│       ├── client-intake.md
│       └── project-kickoff.md
│
├── workflows/
│   └── n8n/
│       ├── README.md
│       ├── 01-lead-intake.md
│       ├── 02-opportunity-qualification.md
│       ├── 03-proposal-followup.md
│       ├── 04-contract-to-project.md
│       ├── 05-deliverable-review.md
│       └── 06-renewal-and-upsell.md
│
├── notion/
│   ├── database-map.md
│   └── synchronization-rules.md
│
├── reporting/
│   ├── revenue-dashboard-spec.md
│   ├── service-performance-spec.md
│   └── monthly-review-template.md
│
└── docs/
    ├── commercial-operating-model.md
    ├── service-status-definitions.md
    ├── data-dictionary.md
    └── launch-checklist.md
```

### Why this structure?

| Layer        | Why it exists                                           |
| ------------ | ------------------------------------------------------- |
| `config/`    | Stores business rules in portable, readable files       |
| `schemas/`   | Validates that records follow the expected structure    |
| `database/`  | Stores authoritative operational data                   |
| `sales/`     | Standardizes acquisition and conversion                 |
| `delivery/`  | Standardizes fulfillment and quality                    |
| `workflows/` | Defines automations independently of the business logic |
| `notion/`    | Documents the human-facing workspace and sync rules     |
| `reporting/` | Defines revenue and operational measurements            |
| `docs/`      | Explains the system and its governance                  |

This is deliberately modular. You can start with YAML and PostgreSQL, then connect Notion, a CRM and n8n without changing the underlying service definitions.

## 4. Configuration files

These are the initial configuration files. They define the commercial system rather than merely documenting it.

### `config/identity.yaml`

```
organization:
  name: "Caphé University"
  legal_entity_name: null
  website: null
  operating_region:
    - "California"
    - "Los Angeles"

principal:
  name: "Zo Valentine"
  title:
    - "Instructional Designer"
    - "Professor of Information Systems"
  business_role: "Principal"
  public_positioning: >
    Education intelligence, instructional design,
    curriculum development, and institutional learning systems.

brand:
  positioning: >
    Caphé University transforms educational requirements
    into structured curriculum, prepared educators,
    and actionable institutional learning programs.

  value_proposition: >
    Connect requirements, curriculum, educators,
    institutions, and digital learning through
    a repeatable instructional operating system.

  primary_market: "Institutional education"
  initial_geography: "California"

  divisions:
    - intelligence
    - curriculum
    - educator
    - institutional
    - digital_learning
    - partnerships

commercial_principles:
  - "Sell verified capabilities, not roadmap promises."
  - "Separate public information from proprietary analysis."
  - "Every service must have defined deliverables."
  - "Every deliverable must have acceptance criteria."
  - "Every engagement must have a documented scope."
  - "Protect student privacy and minimize collected data."
  - "Document source rights and content provenance."
  - "Separate sponsor funding from Caphé service revenue."
```

### `config/services.yaml`

This is the core catalog. Every service receives a permanent ID. IDs should not be reused when a service is retired.

```
catalog:
  version: "1.0.0"
  currency: "USD"
  owner: "Caphé University"
  review_cycle_days: 90

services:

  - id: "EDU-01"
    name: "Professor Readiness Audit"
    division: "educator"
    status: "active"
    price_reference: "EDU-01"

    audience:
      - "independent_schools"
      - "charter_schools"
      - "educators"
      - "education_providers"

    decision_makers:
      - "principal"
      - "department_chair"
      - "academic_director"

    buyer_problem: >
      The institution needs to verify that an instructor
      has the instructional materials, assessments,
      technology preparation, and course knowledge
      necessary to deliver a course.

    deliverables:
      - "professor_readiness_checklist"
      - "course_package_completeness_review"
      - "instructional_readiness_review"
      - "technology_readiness_review"
      - "gap_and_remediation_report"
      - "readiness_signoff_recommendation"

    acceptance_criteria:
      - "All required audit domains reviewed."
      - "Missing materials documented."
      - "Critical deficiencies identified."
      - "Remediation actions assigned."
      - "Final readiness status documented."

    legacy_service: >
      Manual instructor checklist or informal
      department-level course preparation.

    caphe_advantage: >
      A structured, repeatable audit connecting
      course documentation, learning objectives,
      instructional materials, assessments,
      accessibility, and teaching preparation.

    delivery_days: 5
    expansion_services:
      - "EDU-03"
      - "CUR-01"
      - "INT-02"

  - id: "INT-01"
    name: "Education Intelligence Brief"
    division: "intelligence"
    status: "active"
    price_reference: "INT-01"

    audience:
      - "charter_schools"
      - "independent_schools"
      - "education_nonprofits"
      - "educators"

    decision_makers:
      - "principal"
      - "curriculum_director"
      - "program_director"

    buyer_problem: >
      The buyer needs a concise and reliable explanation
      of an education requirement and its practical
      implications for an institution or program.

    deliverables:
      - "requirements_summary"
      - "verified_source_register"
      - "implementation_implications"
      - "key_dates_and_responsibilities"
      - "recommended_next_actions"

    acceptance_criteria:
      - "Primary sources are cited."
      - "Source dates and versions are recorded."
      - "Interpretations are distinguished from official requirements."
      - "Recommendations are scoped to the buyer."
      - "Unverified claims are excluded."

    legacy_service: >
      Manual policy research and a standalone consultant report.

    caphe_advantage: >
      Source-traceable research organized into reusable
      institutional intelligence and action-oriented reporting.

    delivery_days: 5
    expansion_services:
      - "INT-02"
      - "INS-03"
      - "CUR-01"

  - id: "CUR-01"
    name: "Course Blueprint"
    division: "curriculum"
    status: "active"
    price_reference: "CUR-01"

    audience:
      - "schools"
      - "education_nonprofits"
      - "training_providers"
      - "educators"

    decision_makers:
      - "curriculum_director"
      - "program_director"
      - "academic_dean"

    buyer_problem: >
      The buyer needs an organized instructional plan
      before investing in full course development.

    deliverables:
      - "course_description"
      - "course_outline"
      - "learning_outcomes"
      - "scope_and_sequence"
      - "curriculum_map"
      - "sample_lesson_plan"
      - "assessment_framework"
      - "development_recommendations"

    acceptance_criteria:
      - "Course audience is defined."
      - "Learning outcomes are measurable."
      - "Units are sequenced."
      - "Objectives connect to assessments."
      - "Development gaps are documented."

    legacy_service: >
      Independent syllabus writing and fragmented
      instructional planning.

    caphe_advantage: >
      A reusable course architecture that connects
      outcomes, standards, lessons, activities,
      assessments, and future digital delivery.

    delivery_days: 10
    expansion_services:
      - "CUR-04"
      - "CUR-05"
      - "CUR-03"

  - id: "EDU-03"
    name: "Instructor Workshop"
    division: "educator"
    status: "pilot"
    price_reference: "EDU-03"

    audience:
      - "schools"
      - "educators"
      - "education_nonprofits"

    decision_makers:
      - "principal"
      - "professional_learning_director"
      - "program_director"

    deliverables:
      - "workshop_agenda"
      - "facilitator_guide"
      - "participant_materials"
      - "learning_activities"
      - "attendance_record"
      - "participant_feedback_summary"

    acceptance_criteria:
      - "Workshop objectives are defined."
      - "Materials are prepared."
      - "Delivery is documented."
      - "Feedback is collected."

    legacy_service: >
      Generic professional development session.

    caphe_advantage: >
      Course-specific educator preparation connected
      to the actual curriculum and professor readiness process.

    delivery_days: 15
    expansion_services:
      - "EDU-01"
      - "EDU-05"

  - id: "INT-02"
    name: "Curriculum Alignment Audit"
    division: "intelligence"
    status: "pilot"
    price_reference: "INT-02"

    audience:
      - "schools"
      - "charter_networks"
      - "education_providers"

    decision_makers:
      - "curriculum_director"
      - "academic_director"
      - "superintendent"

    deliverables:
      - "standards_mapping"
      - "topic_coverage_matrix"
      - "course_gap_analysis"
      - "alignment_narrative"
      - "recommended_remediation"

    acceptance_criteria:
      - "Applicable standards are identified."
      - "Mapping evidence is recorded."
      - "Gaps are classified."
      - "Human review is completed."
      - "No unsupported approval claim is made."

    legacy_service: >
      Manual curriculum crosswalk and consultant review.

    caphe_advantage: >
      Evidence-linked curriculum mapping with
      structured gap analysis and version control.

    delivery_days: 15
    expansion_services:
      - "CUR-01"
      - "CUR-03"
      - "INS-03"

  - id: "INS-03"
    name: "Institutional Readiness Audit"
    division: "institutional"
    status: "pilot"
    price_reference: "INS-03"

    audience:
      - "schools"
      - "charter_networks"
      - "education_nonprofits"

    decision_makers:
      - "principal"
      - "chief_operating_officer"
      - "superintendent"
      - "program_director"

    deliverables:
      - "institutional_readiness_assessment"
      - "implementation_gap_report"
      - "responsibility_matrix"
      - "implementation_timeline"
      - "risk_register"
      - "recommended_action_plan"

    acceptance_criteria:
      - "Institutional roles are identified."
      - "Implementation gaps are documented."
      - "Dependencies are recorded."
      - "Action owners are assigned."
      - "Timeline assumptions are disclosed."

    legacy_service: >
      Informal readiness meeting or independent
      project management assessment.

    caphe_advantage: >
      Connected curriculum, educator, technical,
      operational, and governance readiness review.

    delivery_days: 10
    expansion_services:
      - "INS-01"
      - "INS-05"
      - "INT-06"
```

### `config/audiences.yaml`

```
audiences:

  - id: "charter_schools"
    name: "Charter Schools"
    priority: 1
    buyer_roles:
      - "principal"
      - "executive_director"
      - "curriculum_director"
      - "chief_operating_officer"

    primary_pains:
      - "course readiness"
      - "curriculum alignment"
      - "educator preparation"
      - "implementation planning"

    entry_services:
      - "INT-01"
      - "EDU-01"
      - "CUR-01"

    acquisition_channels:
      - "direct_outreach"
      - "professional_networks"
      - "educator_referrals"
      - "educational_events"

  - id: "independent_schools"
    name: "Independent Schools"
    priority: 1
    buyer_roles:
      - "head_of_school"
      - "academic_dean"
      - "department_chair"

    primary_pains:
      - "course development"
      - "instructor readiness"
      - "curriculum quality"

    entry_services:
      - "EDU-01"
      - "CUR-01"
      - "INT-02"

    acquisition_channels:
      - "direct_outreach"
      - "referrals"
      - "professional_networks"

  - id: "educators"
    name: "Individual Educators"
    priority: 1
    buyer_roles:
      - "professor"
      - "teacher"
      - "instructor"
      - "instructional_coach"

    primary_pains:
      - "course preparation"
      - "lesson planning"
      - "assessment development"
      - "professional learning"

    entry_services:
      - "EDU-01"
      - "CUR-01"
      - "EDU-03"

    acquisition_channels:
      - "professional_networks"
      - "educator_communities"
      - "content_marketing"
      - "referrals"

  - id: "education_nonprofits"
    name: "Education Nonprofits"
    priority: 2
    buyer_roles:
      - "executive_director"
      - "program_director"
      - "education_director"

    primary_pains:
      - "program design"
      - "curriculum development"
      - "educator preparation"
      - "program documentation"

    entry_services:
      - "INT-01"
      - "CUR-01"
      - "EDU-03"

    acquisition_channels:
      - "partnerships"
      - "direct_outreach"
      - "foundation_networks"

  - id: "districts"
    name: "School Districts"
    priority: 3
    buyer_roles:
      - "superintendent"
      - "curriculum_director"
      - "chief_academic_officer"
      - "procurement"

    primary_pains:
      - "district-wide alignment"
      - "local adoption"
      - "implementation"
      - "quality assurance"

    entry_services:
      - "INT-01"
      - "INT-02"
      - "INS-03"

    acquisition_channels:
      - "formal_procurement"
      - "professional_networks"
      - "strategic_partnerships"

  - id: "sponsors"
    name: "Banks, Employers and Foundations"
    priority: 2
    buyer_roles:
      - "community_investment_director"
      - "corporate_responsibility_director"
      - "foundation_program_officer"
      - "learning_and_development_director"

    primary_pains:
      - "education program design"
      - "institutional access"
      - "measurable delivery"
      - "aggregate impact reporting"

    entry_services:
      - "INT-01"
      - "CUR-01"
      - "PAR-01"

    acquisition_channels:
      - "warm_introductions"
      - "partnership_development"
      - "sponsor_proposals"
```

### `config/packages.yaml`

Packages are bundles of services. They should reference service IDs rather than duplicate service definitions.

```
packages:
  version: "1.0.0"

  - id: "PKG-001"
    name: "Education Intelligence Brief"
    status: "active"
    price: 750
    currency: "USD"

    included_services:
      - "INT-01"

    target_audiences:
      - "charter_schools"
      - "independent_schools"
      - "educators"

    included_deliverables:
      - "requirements_summary"
      - "verified_source_register"
      - "implementation_implications"
      - "recommended_next_actions"

    billing:
      model: "fixed_fee"
      deposit_percent: 50
      balance_percent: 50

    upgrade_path:
      - "INT-02"
      - "INS-03"

  - id: "PKG-002"
    name: "Professor Ready"
    status: "active"
    price: 750
    currency: "USD"

    included_services:
      - "EDU-01"

    target_audiences:
      - "educators"
      - "charter_schools"
      - "independent_schools"

    included_deliverables:
      - "professor_readiness_checklist"
      - "course_package_completeness_review"
      - "instructional_readiness_review"
      - "gap_and_remediation_report"
      - "readiness_signoff_recommendation"

    billing:
      model: "fixed_fee"
      deposit_percent: 50
      balance_percent: 50

    upgrade_path:
      - "EDU-03"
      - "CUR-01"

  - id: "PKG-003"
    name: "Course Foundation"
    status: "active"
    price_range:
      min: 5000
      max: 8500
    currency: "USD"

    included_services:
      - "CUR-01"

    target_audiences:
      - "schools"
      - "education_nonprofits"
      - "training_providers"

    billing:
      model: "milestone"
      milestones:
        - name: "project_start"
          percent: 50
        - name: "blueprint_review"
          percent: 30
        - name: "final_delivery"
          percent: 20

    upgrade_path:
      - "CUR-03"
      - "CUR-08"

  - id: "PKG-004"
    name: "Instructor Development Workshop"
    status: "pilot"
    price: 1500
    currency: "USD"

    included_services:
      - "EDU-03"

    billing:
      model: "fixed_fee"
      deposit_percent: 50
      balance_percent: 50

    upgrade_path:
      - "EDU-01"
      - "EDU-05"

  - id: "PKG-005"
    name: "Curriculum Alignment Review"
    status: "pilot"
    price: 2500
    currency: "USD"

    included_services:
      - "INT-02"

    billing:
      model: "milestone"
      milestones:
        - name: "project_start"
          percent: 50
        - name: "final_review"
          percent: 50

    upgrade_path:
      - "CUR-01"
      - "CUR-03"

  - id: "PKG-006"
    name: "Institutional Readiness"
    status: "pilot"
    price: 2000
    currency: "USD"

    included_services:
      - "INS-03"

    billing:
      model: "milestone"
      milestones:
        - name: "project_start"
          percent: 50
        - name: "final_report"
          percent: 50

    upgrade_path:
      - "INS-01"
      - "INS-05"
```

### `config/pricing.yaml`

This file separates the public price, internal delivery economics and approval rules.

```
pricing:
  currency: "USD"
  version: "1.0.0"

  defaults:
    minimum_deposit_percent: 50
    standard_payment_terms_days: 15
    included_revision_rounds: 1
    quote_validity_days: 15

  margin_targets:
    target_gross_margin_percent: 60
    minimum_gross_margin_percent: 40

  service_prices:

    EDU-01:
      floor: 500
      target: 750
      ceiling: 1200
      pricing_model: "fixed_fee"

    INT-01:
      floor: 350
      target: 750
      ceiling: 900
      pricing_model: "fixed_fee"

    CUR-01:
      floor: 750
      target: 2000
      ceiling: 3500
      pricing_model: "fixed_fee"

    EDU-03:
      floor: 1000
      target: 1500
      ceiling: 3000
      pricing_model: "per_session"

    INT-02:
      floor: 1500
      target: 2500
      ceiling: 4000
      pricing_model: "fixed_fee"

    INS-03:
      floor: 1250
      target: 2000
      ceiling: 3500
      pricing_model: "fixed_fee"

  approval_rules:
    below_floor: "principal_approval_required"
    above_ceiling: "custom_scope_required"
    discount_over_10_percent: "principal_approval_required"
    margin_below_minimum: "reject_or_reprice"
    free_work: "written_strategic_approval_required"

  cost_calculation:
    formula: >
      minimum_price =
      (estimated_labor_cost + direct_costs) /
      (1 - target_gross_margin)

    labor_cost_required: true
    direct_costs_required: true
    contractor_costs_included: true
```

For example, a project with $1,000 in estimated labor and direct costs requires a $2,500 price to achieve a 60% gross margin. The quote calculator should use actual delivery costs rather than assuming that every service has the same margin.

### `config/pipeline.yaml`

This defines the revenue lifecycle.

```
pipeline:
  name: "Caphé Revenue Pipeline"
  version: "1.0.0"

  stages:

    - id: "new_lead"
      label: "New Lead"
      probability: 5
      required_fields:
        - "organization_name"
        - "contact_name"
        - "lead_source"

    - id: "qualified"
      label: "Qualified"
      probability: 15
      required_fields:
        - "audience_id"
        - "buyer_role"
        - "buyer_problem"
        - "service_interest"

    - id: "discovery"
      label: "Discovery"
      probability: 30
      required_fields:
        - "discovery_notes"
        - "budget_estimate"
        - "decision_process"
        - "desired_timeline"

    - id: "proposal"
      label: "Proposal Sent"
      probability: 50
      required_fields:
        - "package_id"
        - "quoted_amount"
        - "scope_of_work"
        - "proposal_sent_at"

    - id: "negotiation"
      label: "Negotiation"
      probability: 70
      required_fields:
        - "commercial_objections"
        - "revised_scope"

    - id: "contracted"
      label: "Contracted"
      probability: 90
      required_fields:
        - "signed_agreement_reference"
        - "agreed_price"
        - "deposit_requirement"

    - id: "won"
      label: "Won"
      probability: 100
      required_fields:
        - "contract_date"
        - "payment_reference"
        - "delivery_owner"

    - id: "lost"
      label: "Lost"
      probability: 0
      required_fields:
        - "loss_reason"

  follow_up:
    new_lead_hours: 24
    qualified_days: 2
    proposal_days: 3
    negotiation_days: 3

  loss_reasons:
    - "no_budget"
    - "no_decision"
    - "timing"
    - "competitor"
    - "scope_mismatch"
    - "no_response"
    - "other"
```

The probability values are initial forecasting assumptions. After 20–30 qualified opportunities, replace them with observed conversion rates.

### `config/fulfillment.yaml`

This defines what happens after a sale.

```
fulfillment:
  version: "1.0.0"

  default_project_status: "awaiting_deposit"

  project_stages:
    - "awaiting_deposit"
    - "client_onboarding"
    - "in_progress"
    - "internal_review"
    - "client_review"
    - "revision"
    - "final_delivery"
    - "accepted"
    - "closed"

  required_project_records:
    - "opportunity_id"
    - "service_id"
    - "package_id"
    - "scope_of_work"
    - "delivery_owner"
    - "start_date"
    - "target_delivery_date"
    - "payment_status"

  deliverable_statuses:
    - "not_started"
    - "in_progress"
    - "internal_review"
    - "client_review"
    - "revision_required"
    - "approved"
    - "delivered"

  quality_gates:
    before_work:
      - "signed_scope"
      - "deposit_received_or_approved_exception"
      - "client_inputs_received"

    before_client_delivery:
      - "internal_quality_review"
      - "source_validation"
      - "rights_review"
      - "version_assigned"

    before_project_close:
      - "final_files_delivered"
      - "client_acceptance_recorded"
      - "final_invoice_status_recorded"
      - "case_study_permission_requested"

  service_sla:
    client_acknowledgment_hours: 24
    review_feedback_days: 5
    standard_revision_rounds: 1
```

### `config/governance.yaml`

```
governance:
  version: "1.0.0"

  roles:
    principal:
      permissions:
        - "approve_services"
        - "approve_pricing_exceptions"
        - "approve_proposals"
        - "approve_quality_gates"
        - "approve_client_publications"

    instructional_designer:
      permissions:
        - "create_course_assets"
        - "manage_curriculum"
        - "conduct_instructional_reviews"
        - "prepare_educator_resources"

    project_manager:
      permissions:
        - "manage_project_status"
        - "assign_deliverables"
        - "coordinate_client_reviews"

    reviewer:
      permissions:
        - "review_deliverables"
        - "record_deficiencies"
        - "approve_assigned_reviews"

  approval_policy:
    service_activation:
      requires:
        - "defined_scope"
        - "deliverable_template"
        - "acceptance_criteria"
        - "pricing"
        - "delivery_owner"

    curriculum_publication:
      requires:
        - "source_provenance"
        - "rights_review"
        - "instructional_review"
        - "accessibility_review"
        - "version_record"

    institutional_claims:
      prohibited_without_evidence:
        - "state_approved"
        - "district_adopted"
        - "officially_endorsed"
        - "guaranteed_compliance"
        - "guaranteed_cra_credit"

  data_protection:
    student_data:
      collect_minimum_necessary: true
      default_sponsor_reporting: "aggregate"
      identifiable_student_data_in_sponsor_reports: false
      small_cell_suppression_required: true

  audit:
    track_changes: true
    require_actor: true
    require_timestamp: true
    preserve_historical_versions: true
```

### `config/integrations.yaml`

```
integrations:
  database:
    provider: "postgresql"
    authority: "source_of_truth"
    connection_env: "DATABASE_URL"

  crm:
    provider: "to_be_selected"
    authority: "contacts_and_opportunities"
    sync_direction: "bidirectional_with_conflict_rules"

  notion:
    provider: "notion"
    authority: "collaboration_workspace"
    sync_direction: "database_to_notion"
    editable_fields:
      - "internal_notes"
      - "task_status"
      - "review_comments"

  automation:
    provider: "n8n"
    authority: "workflow_orchestration"
    webhook_secret_env: "N8N_WEBHOOK_SECRET"

  accounting:
    provider: "to_be_selected"
    authority: "financial_ledger"
    sync_direction: "accounting_to_revenue_dashboard"

  storage:
    provider: "s3_compatible"
    authority: "deliverable_files"
    bucket_env: "OBJECT_STORAGE_BUCKET"
```

## 5. PostgreSQL: the authoritative data layer

The YAML files define the initial catalog. PostgreSQL stores live operational records.

The important design decision is to distinguish a service from a package, a sale from a project, and a deliverable from its approval.

### `database/migrations/001_core_catalog.sql`

```
CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE audiences (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    priority INTEGER DEFAULT 3,
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE services (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    division TEXT NOT NULL,
    status TEXT NOT NULL CHECK (
        status IN ('active', 'pilot', 'preview', 'planned', 'retired')
    ),
    buyer_problem TEXT,
    legacy_service TEXT,
    caphe_advantage TEXT,
    delivery_days INTEGER,
    config_version TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE service_audiences (
    service_id TEXT REFERENCES services(id),
    audience_id TEXT REFERENCES audiences(id),
    PRIMARY KEY (service_id, audience_id)
);

CREATE TABLE service_deliverables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id TEXT NOT NULL REFERENCES services(id),
    deliverable_key TEXT NOT NULL,
    deliverable_name TEXT NOT NULL,
    required BOOLEAN DEFAULT TRUE,
    acceptance_criteria JSONB DEFAULT '[]',
    UNIQUE (service_id, deliverable_key)
);

CREATE TABLE service_prices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id TEXT NOT NULL REFERENCES services(id),
    currency CHAR(3) DEFAULT 'USD',
    floor_amount NUMERIC(12,2),
    target_amount NUMERIC(12,2),
    ceiling_amount NUMERIC(12,2),
    pricing_model TEXT NOT NULL,
    effective_from DATE NOT NULL DEFAULT CURRENT_DATE,
    effective_until DATE,
    approved_by TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE packages (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    status TEXT NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    fixed_price NUMERIC(12,2),
    minimum_price NUMERIC(12,2),
    maximum_price NUMERIC(12,2),
    billing_model TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE package_services (
    package_id TEXT REFERENCES packages(id),
    service_id TEXT REFERENCES services(id),
    PRIMARY KEY (package_id, service_id)
);

CREATE TABLE package_deliverables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    package_id TEXT REFERENCES packages(id),
    deliverable_key TEXT NOT NULL,
    UNIQUE (package_id, deliverable_key)
);

CREATE TABLE catalog_change_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    record_type TEXT NOT NULL,
    record_id TEXT NOT NULL,
    action TEXT NOT NULL,
    changed_by TEXT NOT NULL,
    old_value JSONB,
    new_value JSONB,
    changed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_services_status ON services(status);
CREATE INDEX idx_services_division ON services(division);
CREATE INDEX idx_service_prices_effective
    ON service_prices(service_id, effective_from DESC);
```

### `database/migrations/002_revenue_pipeline.sql`

```
CREATE TABLE organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    organization_type TEXT,
    website TEXT,
    region TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    full_name TEXT NOT NULL,
    title TEXT,
    email TEXT,
    phone TEXT,
    decision_role TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE opportunities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID REFERENCES organizations(id),
    primary_contact_id UUID REFERENCES contacts(id),
    service_id TEXT REFERENCES services(id),
    package_id TEXT REFERENCES packages(id),
    stage TEXT NOT NULL,
    estimated_value NUMERIC(12,2),
    probability NUMERIC(5,2),
    expected_close_date DATE,
    lead_source TEXT,
    loss_reason TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE proposals (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID REFERENCES opportunities(id),
    proposal_number TEXT UNIQUE NOT NULL,
    quoted_amount NUMERIC(12,2) NOT NULL,
    scope_document_uri TEXT,
    status TEXT NOT NULL,
    sent_at TIMESTAMPTZ,
    accepted_at TIMESTAMPTZ,
    expires_at DATE,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE contracts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID REFERENCES opportunities(id),
    contract_reference TEXT,
    signed_at TIMESTAMPTZ,
    contract_value NUMERIC(12,2),
    document_uri TEXT,
    status TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE payment_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID REFERENCES opportunities(id),
    external_invoice_reference TEXT,
    external_payment_reference TEXT,
    amount NUMERIC(12,2) NOT NULL,
    currency CHAR(3) DEFAULT 'USD',
    status TEXT NOT NULL,
    due_date DATE,
    paid_at TIMESTAMPTZ,
    accounting_provider TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_opportunities_stage ON opportunities(stage);
CREATE INDEX idx_opportunities_close_date
    ON opportunities(expected_close_date);
CREATE INDEX idx_proposals_status ON proposals(status);
```

### `database/migrations/003_fulfillment.sql`

```
CREATE TABLE projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    opportunity_id UUID REFERENCES opportunities(id),
    service_id TEXT REFERENCES services(id),
    package_id TEXT REFERENCES packages(id),
    project_name TEXT NOT NULL,
    status TEXT NOT NULL,
    delivery_owner TEXT,
    start_date DATE,
    target_delivery_date DATE,
    actual_delivery_date DATE,
    scope_document_uri TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE project_deliverables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id),
    service_deliverable_id UUID REFERENCES service_deliverables(id),
    name TEXT NOT NULL,
    status TEXT NOT NULL,
    file_uri TEXT,
    version TEXT,
    assigned_to TEXT,
    due_date DATE,
    accepted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_deliverable_id UUID REFERENCES project_deliverables(id),
    reviewer TEXT NOT NULL,
    review_type TEXT NOT NULL,
    decision TEXT NOT NULL,
    comments TEXT,
    reviewed_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE project_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    project_id UUID REFERENCES projects(id),
    event_type TEXT NOT NULL,
    actor TEXT NOT NULL,
    event_data JSONB DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_project_deliverables_status
    ON project_deliverables(status);
```

Database rule: Never overwrite historical pricing, signed proposal values, accepted deliverables or completed project records. Use new versions and audit events.

For a production deployment, add role-based database permissions, migrations management, backups, retention rules and authenticated API access. Do not expose the database directly to Notion or the website.

## 6. Notion workspace: human-facing link tree

Notion is where you and collaborators should be able to navigate the business without needing to query SQL.

# Caphé University — Operations HQ

Recommended Notion workspace structure

00 — Executive Dashboard

Revenue · Pipeline · Delivery · Priority actions

01 — Service Catalog

Service records, prices, statuses, deliverables

02 — Audience & Buyer Registry

Segments, decision makers, buying problems

03 — Packages & Pricing

Offer bundles, pricing rules, quote approvals

04 — Sales Pipeline

Organizations, contacts, opportunities, proposals

05 — Project Delivery

Projects, assignments, deliverables, reviews

06 — Quality & Governance

Readiness audits, approval records, rights reviews

07 — Automation Registry

n8n workflows, triggers, failures, runbooks

08 — Revenue Intelligence

Sales conversion, revenue, margin, renewals

### Notion database relationships

| Database             | Relation                                 |
| -------------------- | ---------------------------------------- |
| Service Catalog      | Packages, deliverables, projects         |
| Audience Registry    | Organizations, services                  |
| Packages & Pricing   | Services, proposals                      |
| Sales Pipeline       | Organizations, contacts, proposals       |
| Project Delivery     | Services, packages, deliverables         |
| Quality & Governance | Projects, deliverables, reviews          |
| Automation Registry  | Every automated process                  |
| Revenue Intelligence | Opportunities, payment records, projects |

Synchronization rule: Start with PostgreSQL-to-Notion publishing for service definitions and pricing. Let Notion users edit internal notes and task comments, but do not allow unreviewed edits to change published prices, service statuses or acceptance criteria.

## 7. n8n automation architecture

Do not automate everything immediately. Start with the events closest to revenue.

## Initial automation workflows

1. Lead intake

   Website form / referral → validate → create organization and contact → create opportunity → notify principal.

   Build first
2. Opportunity qualification

   Check audience, buyer role, budget, need, timing and service fit → recommend entry offer → assign follow-up.
3. Proposal generation

   Qualified opportunity → retrieve service/package definitions → populate proposal template → request pricing approval → send for review.
4. Contract-to-project

   Signed contract + deposit condition satisfied → create project → instantiate deliverable checklist → assign owner → notify client.
5. Deliverable review

   File uploaded → create review task → reviewer decision → revision or client delivery → update project status.
6. Renewal and upsell

   Project accepted → request feedback → calculate next service recommendation → create follow-up opportunity.

### Automation trigger registry

| Workflow              | Trigger                                   | Result                                   |
| --------------------- | ----------------------------------------- | ---------------------------------------- |
| WF-001 Lead Intake    | New form submission                       | CRM and opportunity record               |
| WF-002 Qualification  | Opportunity created                       | Qualification task and recommended offer |
| WF-003 Proposal       | Proposal requested                        | Draft proposal                           |
| WF-004 Follow-up      | Proposal sent                             | Reminder task                            |
| WF-005 Project Start  | Contract signed and payment condition met | Project and delivery tasks               |
| WF-006 Quality Review | Deliverable submitted                     | Review assignment                        |
| WF-007 Acceptance     | Client accepts deliverable                | Closeout and invoice check               |
| WF-008 Expansion      | Project accepted                          | Next-offer opportunity                   |
| WF-009 Renewal        | Subscription approaching end              | Renewal task                             |
| WF-010 Catalog Sync   | Approved catalog version changes          | Notion and website update                |

The automation layer should call the FastAPI service layer for business operations. Do not let each n8n workflow independently modify several database tables. Centralize validation, permissions and transaction handling in the API.

## 8. The revenue dashboard: metrics that matter

The executive dashboard should not be dominated by website traffic, social followers or the number of services listed.

It should show whether Caphé is converting expertise into collected revenue and repeatable delivery.

| Metric                  | Calculation                                        | Why it matters         |
| ----------------------- | -------------------------------------------------- | ---------------------- |
| Qualified opportunities | Count of qualified open deals                      | Real demand            |
| Pipeline value          | Sum of opportunity values                          | Future sales potential |
| Weighted pipeline       | Value × stage probability                          | Planning estimate      |
| Proposal conversion     | Won proposals ÷ decided proposals                  | Sales effectiveness    |
| Average deal value      | Won contract value ÷ won deals                     | Offer economics        |
| Collected revenue       | Payments actually received                         | Cash reality           |
| Gross margin            | Revenue less direct delivery costs                 | Service profitability  |
| Delivery utilization    | Billable delivery hours ÷ available delivery hours | Capacity               |
| On-time delivery        | On-time projects ÷ completed projects              | Fulfillment quality    |
| Expansion rate          | Clients buying another service ÷ completed clients | Cross-sell performance |
| Recurring revenue       | Active subscription revenue per month              | Revenue stability      |

Keep booked revenue, invoiced revenue and collected cash separate. They answer different financial questions.

## 9. The first 14-day implementation plan

The fastest route is to build the commercial control plane before the full software application.

| Day | Build                              | Acceptance condition                                  |
| --- | ---------------------------------- | ----------------------------------------------------- |
| 1   | Repository and configuration files | All initial YAML files validated                      |
| 2   | Service catalog database           | Six service records loaded                            |
| 3   | Audience and package database      | Initial buyer segments and bundles loaded             |
| 4   | Notion workspace                   | Eight operating areas created                         |
| 5   | CRM connection                     | Contacts and opportunities can be tracked             |
| 6   | Lead intake workflow               | Test lead creates a valid record                      |
| 7   | Qualification workflow             | Lead is assigned an appropriate entry offer           |
| 8   | Proposal templates                 | A proposal can be prepared from catalog data          |
| 9   | Project creation workflow          | Won engagement creates a project                      |
| 10  | Deliverable checklist templates    | Each active service has a fulfillment checklist       |
| 11  | Quality review workflow            | A deliverable can be reviewed and accepted            |
| 12  | Revenue dashboard                  | Pipeline, collected cash and delivery metrics visible |
| 13  | End-to-end test                    | Test lead progresses through the complete process     |
| 14  | Commercial launch                  | First real prospects can enter the system             |

### Definition of done for the initial release

- Six service records are loaded and have owners.
- Three packages are immediately available for quotation.
- Every active service has a deliverable checklist and acceptance criteria.
- Pricing floors and discount approvals are enforced.
- Leads can become opportunities.
- Proposals can be issued.
- A won engagement creates a project.
- Delivery status and payment status are independently tracked.
- Completed engagements generate a renewal or expansion opportunity.

## 10. Recommended technology stack

I would keep the initial stack lightweight and avoid building a custom CRM before you have enough sales volume to justify it.

| Layer         | Initial recommendation              | Role                                    |
| ------------- | ----------------------------------- | --------------------------------------- |
| Configuration | YAML + Git                          | Version-controlled definitions          |
| Database      | PostgreSQL                          | Business source of truth                |
| API           | FastAPI                             | Business rules and integrations         |
| Automation    | n8n                                 | Workflow orchestration                  |
| Collaboration | Notion                              | Internal workspace                      |
| CRM           | EspoCRM or Twenty                   | Relationship and opportunity management |
| File storage  | S3-compatible storage               | Proposals and deliverables              |
| Website       | Existing React/HTML system          | Public discovery and lead capture       |
| Reporting     | SQL views initially; Metabase later | Revenue and operational dashboards      |

Use a CRM only if its contact and opportunity functions materially improve your sales process. Avoid maintaining two competing copies of the same opportunity record.

## 11. What should be considered the official launch portfolio?

## Caphé — Initial commercial portfolio

Initial sellable offers

# $750

Starting engagement price

| Offer                        | Starting price |
| ---------------------------- | -------------- |
| Education Intelligence Brief | $750           |
| Professor Ready Audit        | $750           |
| Course Blueprint             | $2,000         |

Controlled pilots

| Offer                      | Starting price |
| -------------------------- | -------------- |
| Instructor Workshop        | $1,500         |
| Curriculum Alignment Audit | $2,500         |
| Institutional Readiness    | $2,000         |

Principal / business owner

Zo Valentine

Instructional Designer · Professor of Information Systems

## 12. Final operating principle

The architecture should enforce one important rule:

Every service must be connected to a buyer, a price, a scope, a delivery process, a quality standard and an expansion opportunity.

That is how the service catalog becomes a revenue system rather than a list of things Caphé could potentially do.

The first build should be:

`YAML Catalog → PostgreSQL → CRM → n8n → Proposal → Contract → Project → Deliverables → Payment → Renewal`

Start with the six high-reality services. Keep the other divisions visible in the roadmap, but do not activate them until their delivery requirements are met.

The next implementation milestone is to load the six service definitions and three initial packages into PostgreSQL, then connect lead intake and proposal generation.