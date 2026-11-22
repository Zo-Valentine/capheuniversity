# Caphé University — Technical Architecture v0.1



Architecture baseline selected

Build priority: Curriculum Registry



The initial implementation will use:

| Decision               | Selected architecture                                  |
| ---------------------- | ------------------------------------------------------ |
| Learning engine        | Existing Moodle installation                           |
| Curriculum intake      | Guided ingestion with human approval                   |
| Custom application     | React                                                  |
| API backend            | Python FastAPI                                         |
| Primary database       | PostgreSQL                                             |
| Workflow orchestration | n8n                                                    |
| Document storage       | S3-compatible storage, preferably MinIO if self-hosted |
| Initial product        | Caphé Curriculum Registry                              |
| Initial content domain | California financial literacy curriculum               |

Core architectural principle: Moodle owns learning delivery and learner activity. Caphé owns curriculum intelligence, institutional relationships, source provenance, workflow orchestration, and reporting metadata.

We will not duplicate Moodle's gradebook, enrollment engine, or course-completion records in the Caphé database. We will reference Moodle identifiers and synchronize only the data needed for Caphé workflows and reporting.

The first build should produce a functioning pipeline:

`Official source → registered document → extracted content → standards mapping → instructional review → approved curriculum version → Moodle course package`

This is the foundation on which the learner, educator, institution, and sponsor interfaces will later operate.

## 1. System architecture

### 1.1 Logical architecture

The platform should be divided into bounded modules. Each module owns a specific data domain and exposes its functionality through the Caphé API.

Caphé React application

Curriculum Registry · Source Intake · Standards Explorer · Course Builder · Review Queue

FastAPI application layer

Authentication · Authorization · Curriculum API · Source API · Review API · Publishing API · Audit API

PostgreSQL

Canonical curriculum records, mappings, workflow, audit history

Object storage

Original files, extracted artifacts, approved packages

Worker services

Extraction, OCR, normalization, validation

n8n

Notifications, review routing, scheduled source checks

Existing Moodle installation

Course categories · Courses · Activities · Assessments · Enrollments · Learning records

### 1.2 Module boundaries

| Module             | Owns                                                   | Does not own                   |
| ------------------ | ------------------------------------------------------ | ------------------------------ |
| Source Registry    | Source identity, publisher, provenance, versions       | Learning records               |
| Document Intake    | Uploads, extraction jobs, extracted text               | Final curriculum decisions     |
| Standards Registry | Standards, competencies, requirements                  | Course completion              |
| Curriculum Mapping | Standards-to-course relationships                      | Moodle gradebook               |
| Course Blueprint   | Reusable course structure and instructional objectives | Student enrollment             |
| Review Workflow    | Reviewer assignments, decisions, approvals             | Sponsor contracts              |
| Publishing Service | Approved package creation and Moodle publishing        | Moodle's internal course logic |
| Audit Service      | Important changes and actor history                    | General application logs       |

This separation matters because a source document can change without the curriculum being approved, and a curriculum can be revised without rewriting the original source.

### 1.3 Deployment architecture

For the first release, use a modular monolith rather than microservices.

- One React application.
- One FastAPI application.
- One PostgreSQL database.
- One background worker process.
- One n8n instance.
- One object storage service.
- One Moodle integration adapter.

This reduces deployment complexity while preserving module boundaries in the code. Split services only when workload, team ownership, or operational needs justify it.

Integration rule: React never connects directly to Moodle or PostgreSQL. React calls FastAPI. FastAPI owns authorization and data exchange with Moodle.

## 2. Repository structure

Use a monorepo so the database, API, UI, and workflow definitions can evolve together.

```
caphe-university/
│
├── README.md
├── LICENSE
├── .env.example
├── .gitignore
├── docker-compose.yml
│
├── apps/
│   ├── web/
│   │   ├── src/
│   │   │   ├── app/
│   │   │   ├── components/
│   │   │   ├── features/
│   │   │   │   ├── source-registry/
│   │   │   │   ├── document-intake/
│   │   │   │   ├── standards/
│   │   │   │   ├── curriculum-mapping/
│   │   │   │   ├── course-blueprints/
│   │   │   │   ├── review-queue/
│   │   │   │   └── publishing/
│   │   │   ├── hooks/
│   │   │   ├── lib/
│   │   │   ├── routes/
│   │   │   └── types/
│   │   └── package.json
│   │
│   └── api/
│       ├── app/
│       │   ├── main.py
│       │   ├── core/
│       │   │   ├── config.py
│       │   │   ├── security.py
│       │   │   └── permissions.py
│       │   ├── modules/
│       │   │   ├── sources/
│       │   │   ├── documents/
│       │   │   ├── standards/
│       │   │   ├── competencies/
│       │   │   ├── curriculum/
│       │   │   ├── reviews/
│       │   │   ├── publishing/
│       │   │   └── audit/
│       │   ├── integrations/
│       │   │   ├── moodle/
│       │   │   └── storage/
│       │   ├── workers/
│       │   │   ├── extraction.py
│       │   │   ├── normalization.py
│       │   │   └── validation.py
│       │   ├── db/
│       │   │   ├── models/
│       │   │   ├── repositories/
│       │   │   └── session.py
│       │   └── schemas/
│       ├── migrations/
│       ├── tests/
│       └── pyproject.toml
│
├── packages/
│   ├── shared-types/
│   └── curriculum-schema/
│       ├── source.schema.json
│       ├── standard.schema.json
│       ├── course-blueprint.schema.json
│       └── assessment.schema.json
│
├── workflows/
│   └── n8n/
│       ├── source-intake.json
│       ├── extraction-review.json
│       ├── approval-notification.json
│       └── source-refresh.json
│
├── curriculum/
│   ├── california/
│   │   └── financial-literacy/
│   │       ├── source-register.yaml
│   │       ├── standards/
│   │       ├── competency-map/
│   │       └── course-blueprints/
│   └── templates/
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── monitoring/
│   └── backups/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── data-dictionary/
│   ├── decisions/
│   ├── security/
│   └── operating-procedures/
│
└── scripts/
    ├── bootstrap.sh
    ├── seed_initial_standards.py
    └── verify_moodle_connection.py
```

### Repository ownership rules

- `curriculum/` contains human-readable, version-controlled curriculum definitions.
- PostgreSQL contains operational records and relationships.
- Object storage holds original and generated files.
- Moodle holds published course delivery and learning records.
- `workflows/n8n/` contains exportable automation definitions.
- `docs/decisions/` records architecture decisions so future developers do not unknowingly change system boundaries.

Do not store student records, credentials, or sensitive uploaded documents in Git.

## 3. Database architecture

The database should have five initial domains:

1. Source provenance.
2. Standards and competencies.
3. Curriculum structure.
4. Review and approval.
5. Moodle publishing references.

Use UUID primary keys, timestamps, explicit version numbers, and foreign keys. Preserve the original source and its hash rather than overwriting it.

### 3.1 Entity relationship model

\#chatgpt-mermaid-\_r_12o\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_12o\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12o\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_12o\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_12o\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_12o\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_12o\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_12o\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_12o\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_12o\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_12o\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_12o\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_12o\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_12o\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_12o\_ p{margin:0;}#chatgpt-mermaid-\_r_12o\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_12o\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_12o\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_12o\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_12o\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_12o\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_12o\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_12o\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_12o\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_12o\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_12o\_ .node rect,#chatgpt-mermaid-\_r_12o\_ .node circle,#chatgpt-mermaid-\_r_12o\_ .node ellipse,#chatgpt-mermaid-\_r_12o\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_12o\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_12o\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_12o\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_12o\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_12o\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_12o\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_12o\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_12o\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12o\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_12o\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_12o\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}SOURCESOURCE_VERSIONDOCUMENTEXTRACTION_JOBSTANDARDSTANDARD_COMPETENCYCOMPETENCYCOURSE_BLUEPRINTCOURSE_VERSIONCOURSE_MODULELEARNING_OBJECTIVECURRICULUM_MAPPINGREVIEWPUBLISHED_COURSEhasstoresproducesdefinesparent_ofmapssupportshascontainsdefinesmapped_toaddressesrequirespublishes

### 3.2 Core database tables

| Table                   | Important fields                                                                                    | Purpose                               |
| ----------------------- | --------------------------------------------------------------------------------------------------- | ------------------------------------- |
| `sources`               | `id`, `title`, `publisher`, `jurisdiction`, `source_type`, `source_url`, `license_code`             | Registers authoritative sources       |
| `source_versions`       | `id`, `source_id`, `version_label`, `publication_date`, `retrieved_at`, `sha256`, `storage_key`     | Immutable source snapshots            |
| `documents`             | `id`, `source_version_id`, `mime_type`, `file_name`, `extraction_status`                            | Tracks files and extracted artifacts  |
| `extraction_jobs`       | `id`, `document_id`, `status`, `processor_version`, `output_key`, `error_message`                   | Tracks extraction runs                |
| `standards`             | `id`, `code`, `title`, `description`, `jurisdiction`, `framework`, `parent_id`, `source_version_id` | Stores requirements                   |
| `competencies`          | `id`, `code`, `title`, `description`, `competency_type`                                             | Stores skill and knowledge areas      |
| `standard_competencies` | `standard_id`, `competency_id`, `relationship_type`                                                 | Connects requirements to competencies |
| `course_blueprints`     | `id`, `code`, `title`, `subject`, `description`                                                     | Stable course identity                |
| `course_versions`       | `id`, `blueprint_id`, `version`, `status`, `effective_from`, `approved_at`                          | Versioned instructional design        |
| `course_modules`        | `id`, `course_version_id`, `sequence`, `title`, `description`                                       | Organizes units and lessons           |
| `learning_objectives`   | `id`, `module_id`, `code`, `statement`, `assessment_method`                                         | Defines measurable outcomes           |
| `curriculum_mappings`   | `id`, `standard_id`, `objective_id`, `mapping_strength`, `review_status`                            | Records alignment evidence            |
| `assessments`           | `id`, `course_version_id`, `title`, `assessment_type`, `rubric_json`                                | Defines evaluation                    |
| `review_records`        | `id`, `entity_type`, `entity_id`, `reviewer_id`, `decision`, `comments`                             | Stores human review decisions         |
| `published_courses`     | `id`, `course_version_id`, `moodle_course_id`, `published_at`, `sync_status`                        | Links approved versions to Moodle     |
| `audit_events`          | `id`, `actor_id`, `action`, `entity_type`, `entity_id`, `event_payload`, `created_at`               | Tracks consequential changes          |

### 3.3 Important design choices

Source and source version are separate. A state agency may publish a revised curriculum guide. Caphé should retain both the previous and new versions, compare them, and identify which course mappings require review.

Standards are hierarchical. A framework may contain domains, strands, standards, and substandards. Use `parent_id` to preserve that hierarchy.

Mapping is a first-class entity. A learning objective may address multiple standards, and one standard may be covered by multiple lessons. A join table is required.

Course identity is separate from course version. `course_blueprints` identifies the enduring course; `course_versions` identifies the actual instructional release.

Approvals are not booleans. Store reviewer, date, decision, comments, and the exact version reviewed. A single `approved=true` field is insufficient for a regulated or standards-aligned product.

### 3.4 Initial SQL migration

This is a practical starting migration for the core curriculum registry. It intentionally omits later sponsor, institution, learner, and analytics tables.

```

CREATE EXTENSION IF NOT EXISTS pgcrypto;

CREATE TABLE sources (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    publisher TEXT NOT NULL,
    jurisdiction TEXT NOT NULL,
    source_type TEXT NOT NULL,
    source_url TEXT,
    license_code TEXT,
    authority_level TEXT NOT NULL DEFAULT 'reference',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE source_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_id UUID NOT NULL REFERENCES sources(id),
    version_label TEXT,
    publication_date DATE,
    retrieved_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    sha256 CHAR(64) NOT NULL,
    storage_key TEXT NOT NULL,
    change_notes TEXT,
    UNIQUE (source_id, sha256)
);

CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_version_id UUID NOT NULL
        REFERENCES source_versions(id),
    file_name TEXT NOT NULL,
    mime_type TEXT NOT NULL,
    document_role TEXT NOT NULL DEFAULT 'original',
    extraction_status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE extraction_jobs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    document_id UUID NOT NULL REFERENCES documents(id),
    status TEXT NOT NULL DEFAULT 'queued',
    processor_version TEXT,
    output_key TEXT,
    error_message TEXT,
    started_at TIMESTAMPTZ,
    completed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE standards (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    source_version_id UUID NOT NULL
        REFERENCES source_versions(id),
    parent_id UUID REFERENCES standards(id),
    code TEXT NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    framework TEXT NOT NULL,
    jurisdiction TEXT NOT NULL,
    standard_type TEXT NOT NULL DEFAULT 'standard',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (source_version_id, code)
);

CREATE TABLE competencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT UNIQUE,
    title TEXT NOT NULL,
    description TEXT,
    competency_type TEXT NOT NULL DEFAULT 'knowledge',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE standard_competencies (
    standard_id UUID NOT NULL REFERENCES standards(id),
    competency_id UUID NOT NULL REFERENCES competencies(id),
    relationship_type TEXT NOT NULL DEFAULT 'addresses',
    PRIMARY KEY (standard_id, competency_id)
);

CREATE TABLE course_blueprints (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    subject TEXT NOT NULL,
    description TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE course_versions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    blueprint_id UUID NOT NULL
        REFERENCES course_blueprints(id),
    version INTEGER NOT NULL,
    status TEXT NOT NULL DEFAULT 'draft',
    effective_from DATE,
    effective_to DATE,
    approved_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (blueprint_id, version)
);

CREATE TABLE course_modules (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_version_id UUID NOT NULL
        REFERENCES course_versions(id),
    sequence INTEGER NOT NULL,
    title TEXT NOT NULL,
    description TEXT,
    UNIQUE (course_version_id, sequence)
);

CREATE TABLE learning_objectives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    module_id UUID NOT NULL REFERENCES course_modules(id),
    code TEXT,
    statement TEXT NOT NULL,
    assessment_method TEXT,
    UNIQUE (module_id, code)
);

CREATE TABLE curriculum_mappings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    standard_id UUID NOT NULL REFERENCES standards(id),
    objective_id UUID NOT NULL
        REFERENCES learning_objectives(id),
    mapping_strength TEXT NOT NULL DEFAULT 'proposed',
    rationale TEXT,
    review_status TEXT NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    UNIQUE (standard_id, objective_id)
);

CREATE TABLE review_records (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    entity_type TEXT NOT NULL,
    entity_id UUID NOT NULL,
    reviewer_id TEXT NOT NULL,
    decision TEXT NOT NULL,
    comments TEXT,
    reviewed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE published_courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_version_id UUID NOT NULL
        REFERENCES course_versions(id),
    moodle_course_id BIGINT NOT NULL,
    moodle_course_shortname TEXT,
    sync_status TEXT NOT NULL DEFAULT 'pending',
    published_at TIMESTAMPTZ,
    UNIQUE (course_version_id, moodle_course_id)
);

CREATE TABLE audit_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    actor_id TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID,
    event_payload JSONB NOT NULL DEFAULT '{}',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_standards_framework
    ON standards(framework, jurisdiction);

CREATE INDEX idx_source_versions_source
    ON source_versions(source_id);

CREATE INDEX idx_curriculum_mappings_standard
    ON curriculum_mappings(standard_id);

CREATE INDEX idx_course_versions_status
    ON course_versions(status);

CREATE INDEX idx_audit_events_entity
    ON audit_events(entity_type, entity_id);

```

This is a baseline, not a production migration. Before production, add tenant/institution boundaries, reviewer identity tables, stricter status constraints, row-level authorization where appropriate, deletion/retention policies, and transactionally enforced audit logging. Also make `learning_objectives.code` nullable without the current uniqueness issue being relied on for multiple null values; PostgreSQL permits multiple nulls in a standard unique constraint, which is acceptable here.

## 4. API contracts

Use REST endpoints under `/api/v1`. The API is the contract between the React application, background workers, n8n, and Moodle integration.

Use:

- JSON request and response bodies.
- UUIDs for Caphé identifiers.
- Pagination for list endpoints.
- Explicit status transitions.
- Idempotency keys for operations that may be retried.
- Consistent error responses.
- OpenAPI-generated documentation from FastAPI.

### 4.1 API module map

| Module          | Endpoint                             | Operation                         |
| --------------- | ------------------------------------ | --------------------------------- |
| Sources         | `POST /sources`                      | Register a source                 |
| Sources         | `GET /sources`                       | Search registered sources         |
| Sources         | `GET /sources/{id}`                  | Retrieve source metadata          |
| Source versions | `POST /sources/{id}/versions`        | Register a retrieved version      |
| Documents       | `POST /documents/upload-url`         | Request secure upload destination |
| Documents       | `POST /documents/{id}/extract`       | Queue extraction                  |
| Documents       | `GET /documents/{id}`                | Check extraction status           |
| Standards       | `POST /standards/import`             | Import structured standards       |
| Standards       | `GET /standards`                     | Browse standards                  |
| Standards       | `GET /standards/{id}`                | Retrieve a standard and hierarchy |
| Competencies    | `POST /competencies`                 | Create a competency               |
| Curriculum      | `POST /course-blueprints`            | Create a course blueprint         |
| Curriculum      | `POST /course-versions`              | Create a course version           |
| Curriculum      | `POST /mappings`                     | Propose a standards mapping       |
| Curriculum      | `GET /course-versions/{id}/coverage` | Calculate standards coverage      |
| Reviews         | `POST /reviews`                      | Submit a review decision          |
| Reviews         | `GET /reviews/queue`                 | Retrieve pending review work      |
| Publishing      | `POST /course-versions/{id}/publish` | Request Moodle publishing         |
| Publishing      | `GET /published-courses/{id}`        | Check publishing status           |
| Audit           | `GET /audit-events`                  | Search audit history              |

### 4.2 Source registration contract

Request:

```
POST /api/v1/sources
Content-Type: application/json
```

```
{
  "title": "California Personal Finance Curriculum Guide",
  "publisher": "California Department of Education",
  "jurisdiction": "US-CA",
  "source_type": "official_curriculum_guide",
  "source_url": "https://www.cde.ca.gov/",
  "license_code": "review_required",
  "authority_level": "primary"
}
```

Response:

```
{
  "id": "f9c4fba0-3c0d-4c21-9d14-8c3f4b8d42b0",
  "title": "California Personal Finance Curriculum Guide",
  "jurisdiction": "US-CA",
  "status": "registered",
  "created_at": "2026-11-05T09:00:00Z"
}
```

The example URL is a placeholder for the specific document URL. The actual source record should point to the exact document, not merely the publisher's homepage.

### 4.3 Source version contract

```
POST /api/v1/sources/{source_id}/versions
```

```
{
  "version_label": "2026-03-11",
  "publication_date": "2026-03-11",
  "sha256": "replace_with_actual_64_character_hash",
  "storage_key": "sources/california/personal-finance/guide.pdf",
  "change_notes": "Initial registered edition"
}
```

The API must verify that the file exists in object storage and that its calculated SHA-256 hash matches the submitted value. Do not trust a client-supplied hash by itself.

### 4.4 Document extraction contract

```
POST /api/v1/documents/{document_id}/extract
```

Response:

```
{
  "job_id": "4d78a6f7-6b40-46a8-94a8-10a7d0e35c11",
  "status": "queued",
  "document_id": "e84d61c4-a96d-45e0-a21e-56c92f4f5034"
}
```

The extraction worker should return a structured artifact:

```
{
  "document_id": "e84d61c4-a96d-45e0-a21e-56c92f4f5034",
  "extraction_version": "0.1.0",
  "sections": [
    {
      "section_number": "1",
      "heading": "Financial Foundations",
      "page_start": 4,
      "page_end": 8,
      "content": "Extracted section content..."
    }
  ],
  "tables": [],
  "warnings": [
    "One table requires manual verification."
  ]
}
```

Extraction results are proposals for curriculum review. They do not become approved standards automatically.

### 4.5 Standards import contract

```
POST /api/v1/standards/import
```

```
{
  "source_version_id": "f9c4fba0-3c0d-4c21-9d14-8c3f4b8d42b0",
  "framework": "CA_PERSONAL_FINANCE",
  "jurisdiction": "US-CA",
  "items": [
    {
      "code": "PF-01",
      "title": "Financial decision-making",
      "description": "Understand factors that influence financial decisions.",
      "parent_code": null,
      "standard_type": "domain"
    }
  ]
}
```

The actual standard codes and text must be extracted from the authoritative source and verified. `PF-01` here is an example internal code, not a claim about an official California standard identifier.

The import process should:

1. Validate the schema.
2. Resolve parent-child relationships.
3. Detect duplicates.
4. Associate the source version.
5. Create a reviewable import batch.
6. Commit only after validation succeeds.

### 4.6 Curriculum mapping contract

```
POST /api/v1/mappings
```

```
{
  "standard_id": "standard-uuid",
  "objective_id": "objective-uuid",
  "mapping_strength": "direct",
  "rationale": "The objective explicitly assesses the financial decision-making requirement."
}
```

Recommended mapping values:

| Value        | Meaning                                        |
| ------------ | ---------------------------------------------- |
| `direct`     | Objective explicitly addresses the requirement |
| `supporting` | Objective contributes to the requirement       |
| `partial`    | Only part of the requirement is addressed      |
| `proposed`   | Awaiting instructional review                  |

Do not equate mapping coverage with student mastery. Curriculum coverage and learning achievement are separate measurements.

### 4.7 Review contract

```
POST /api/v1/reviews
```

```
{
  "entity_type": "curriculum_mapping",
  "entity_id": "mapping-uuid",
  "decision": "approved",
  "comments": "Reviewed against the cited source and lesson assessment."
}
```

Allowed decisions should include:

- `approved`
- `rejected`
- `changes_requested`
- `deferred`

For a course version, approval should apply to an immutable version. If an approved version changes, create a new version and run the relevant review again.

### 4.8 Moodle publishing contract

```
POST /api/v1/course-versions/{id}/publish
```

```
{
  "target_category_id": 12,
  "course_shortname": "CAPHE-CA-FINLIT-2027-V1",
  "course_fullname": "Caphé Financial Literacy — California",
  "publish_mode": "create_or_update"
}
```

Response:

```
{
  "publishing_job_id": "b39b3c39-8b4e-49ab-927d-2f7f4f0a4ac5",
  "status": "queued",
  "course_version_id": "course-version-uuid"
}
```

Publishing must be an asynchronous operation. A worker validates the approved package, calls Moodle, records the Moodle course identifier, and reports success or failure.

Publishing guardrails:

- Draft or unapproved course versions cannot be published.
- Publishing must be idempotent.
- Re-publishing must not create duplicate Moodle courses.
- The operation must record the Caphé version and Moodle target.
- Course updates must not overwrite learner submissions or grades.
- Changes to an active course should be treated as controlled releases.

### 4.9 Standard error response

All endpoints should use a consistent error structure:

```
{
  "error": {
    "code": "CURRICULUM_VERSION_NOT_APPROVED",
    "message": "The course version must be approved before publishing.",
    "request_id": "request-uuid",
    "details": {}
  }
}
```

## 5. Guided intake workflow

The first React interface should be an intake wizard, not a large dashboard.

The person registering a source should be able to submit a URL or upload a document, identify its authority, and send it into a controlled review process.

### Intake state machine

\#chatgpt-mermaid-\_r_15n\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_15n\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_15n\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_15n\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_15n\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_15n\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_15n\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_15n\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_15n\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_15n\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15n\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15n\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_15n\_ p{margin:0;}#chatgpt-mermaid-\_r_15n\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_15n\_ .label text,#chatgpt-mermaid-\_r_15n\_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .node rect,#chatgpt-mermaid-\_r_15n\_ .node circle,#chatgpt-mermaid-\_r_15n\_ .node ellipse,#chatgpt-mermaid-\_r_15n\_ .node polygon,#chatgpt-mermaid-\_r_15n\_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .rough-node .label text,#chatgpt-mermaid-\_r_15n\_ .node .label text,#chatgpt-mermaid-\_r_15n\_ .image-shape .label,#chatgpt-mermaid-\_r_15n\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_15n\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .rough-node .label,#chatgpt-mermaid-\_r_15n\_ .node .label,#chatgpt-mermaid-\_r_15n\_ .image-shape .label,#chatgpt-mermaid-\_r_15n\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_15n\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_15n\_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15n\_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15n\_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-\_r_15n\_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_15n\_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_15n\_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_15n\_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-\_r_15n\_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_15n\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_15n\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_15n\_ .icon-shape,#chatgpt-mermaid-\_r_15n\_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-\_r_15n\_ .icon-shape p,#chatgpt-mermaid-\_r_15n\_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-\_r_15n\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_15n\_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_15n\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_15n\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_15n\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_15n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_15n\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_15n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_15n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15n\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_15n\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_15n\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_15n\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-\_r_15n\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_15n\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_15n\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .node rect,#chatgpt-mermaid-\_r_15n\_ .node circle,#chatgpt-mermaid-\_r_15n\_ .node ellipse,#chatgpt-mermaid-\_r_15n\_ .node polygon,#chatgpt-mermaid-\_r_15n\_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_15n\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_15n\_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_15n\_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_15n\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_15n\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Source RegisteredDocument RetrievedHash and Preserve OriginalExtraction QueuedText and Tables ExtractedNormalize CandidateStandardsHuman ValidationStandards RegistryCorrection QueueRejected Import RecordCourse MappingInstructional ReviewApproved Curriculum VersionMoodle PublishingApprovedChanges RequiredRejectedApprovedChanges Required

### React screens for the first release

Curriculum Registry

MVP interface

Source Library

Example layout

California Personal Finance Guide

Registered

Source extraction

Review needed

Standards mappings

Not started

Course publication

Not started

Screen 1 — Register Source

Title, publisher, jurisdiction, document type, source URL, license, authority level.

Screen 2 — Extraction Preview

Document pages, extracted headings, candidate standards, table extraction warnings.

Screen 3 — Standards Review

Edit extracted text, assign hierarchy, resolve duplicates, approve import batch.

Screen 4 — Curriculum Mapping

Connect standards to course modules, objectives, and assessment evidence.

Screen 5 — Approval and Publishing

Review checklist, version approval, Moodle publishing status, release history.

The first version does not need advanced AI. Start with deterministic PDF extraction, OCR fallback, structured parsing, and a human review screen. Add AI-assisted classification and mapping only after the data model and review workflow are reliable.

## 6. Moodle integration design

The existing Moodle installation remains the learning system of record.

### 6.1 Integration approach

Use Moodle's Web Services API through a dedicated integration account.

The integration adapter should isolate Moodle-specific behavior from the rest of the application.

```
Caphé API
   |
   v
Moodle Adapter
   |
   +-- Authentication
   +-- Course lookup
   +-- Category lookup
   +-- Course creation/update
   +-- Course structure
   +-- Activity configuration
   +-- Enrollment synchronization (later)
   +-- Learning record retrieval (later)
   |
   v
Moodle Web Services
```

The precise Moodle functions available depend on the installed Moodle version, enabled web services, and permissions. Verify those before committing to publishing automation.

### 6.2 Initial integration scope

| Capability                     | MVP status |
| ------------------------------ | ---------- |
| Verify Moodle connection       | Required   |
| List course categories         | Required   |
| Find existing course           | Required   |
| Create course                  | Required   |
| Update course metadata         | Required   |
| Publish course structure       | Next phase |
| Create quizzes and assessments | Next phase |
| Enroll students                | Later      |
| Retrieve completion records    | Later      |
| Retrieve assessment results    | Later      |

Do not give the integration account site-administrator permissions merely to make API calls easier. Give it only the capabilities necessary for the operations being automated.

### 6.3 Moodle identifier mapping

Keep external identifiers in Caphé:

```
course_versions.id
       |
       v
published_courses
       |
       +-- moodle_course_id
       +-- moodle_course_shortname
       +-- sync_status
       +-- published_at
```

This creates a stable connection without coupling Caphé's curriculum data model to Moodle's internal database schema.

Do not write directly to Moodle's database. Use supported Moodle APIs.

## 7. Implementation sequence

I recommend eight build milestones. Each milestone should produce a testable deliverable.

| Milestone                | Work                                               | Acceptance criteria                                   |
| ------------------------ | -------------------------------------------------- | ----------------------------------------------------- |
| M0 — Environment         | Repository, development environment, configuration | API, database, and React app run locally              |
| M1 — Source registry     | Sources, source versions, document storage         | Register a source and preserve its original document  |
| M2 — Extraction          | PDF parsing, OCR fallback, extraction jobs         | Extracted content is stored with page references      |
| M3 — Standards registry  | Standards, hierarchy, competencies                 | Import and browse a validated standards framework     |
| M4 — Curriculum mapping  | Course blueprints, objectives, mappings            | Map objectives to standards and calculate coverage    |
| M5 — Review workflow     | Review queue, approval history, audit events       | Reviewer can approve, reject, or request changes      |
| M6 — Moodle publishing   | Adapter, course lookup, publishing worker          | Publish an approved course version without duplicates |
| M7 — Operating dashboard | Intake status, mapping coverage, review workload   | Administrator can monitor the complete pipeline       |

### Suggested development order

Week 1 — Environment and database

- Inspect existing Moodle version and configuration.
- Create the monorepo.
- Configure FastAPI and PostgreSQL.
- Set up Alembic migrations.
- Configure object storage.
- Create the first source registry endpoints.

Week 2 — Document intake

- Implement upload and source registration.
- Add PDF extraction.
- Add OCR fallback.
- Record extraction jobs and errors.
- Preserve page-level source references.
- Create the extraction preview screen.

Week 3 — Standards intelligence

- Implement the standards schema.
- Build hierarchical standards import.
- Create duplicate detection.
- Add competency relationships.
- Import the first California financial literacy framework.

Week 4 — Curriculum construction

- Build course blueprints and versioning.
- Create modules and learning objectives.
- Build the standards mapping interface.
- Calculate standards coverage.
- Create a curriculum review queue.

Week 5 — Approval and publishing

- Implement reviewer permissions.
- Add immutable approval history.
- Build the Moodle integration adapter.
- Validate course creation and updates.
- Test publishing against a non-production Moodle course category.

Week 6 — MVP acceptance

- Run a complete source-to-Moodle publishing test.
- Validate source traceability.
- Test failed extraction and retry.
- Test unauthorized approvals.
- Verify Moodle publishing idempotency.
- Document the curriculum publishing procedure.

These are engineering estimates for a focused MVP, not commitments to a production-ready school deployment within six weeks.

## 8. Security, privacy, and quality controls

These should be architectural requirements from the beginning, not features added after the first sponsor signs.

### Access roles

| Role                        | Permissions                                |
| --------------------------- | ------------------------------------------ |
| Platform administrator      | Configure platform and manage users        |
| Curriculum administrator    | Register sources and manage curriculum     |
| Curriculum reviewer         | Review and approve assigned material       |
| Instructor                  | Access approved course materials           |
| Institutional administrator | Manage institution-specific implementation |
| Sponsor analyst             | Access authorized aggregate reports        |

A sponsor analyst must not automatically receive access to student records or educator workspaces.

### Data integrity requirements

- Every source version has a SHA-256 hash.
- Every extraction has a processor version.
- Every standard references its source version.
- Every curriculum mapping has a rationale and review state.
- Every approved course version is immutable.
- Every publishing operation has a Moodle reference.
- Every consequential approval or change creates an audit event.

### Quality gates

Before a curriculum package is published, require:

1. Source authority verified.
2. License and redistribution rights checked.
3. Extracted content validated.
4. Standards hierarchy reviewed.
5. Learning objectives written in measurable terms.
6. Standards mappings reviewed.
7. Assessments connected to learning objectives.
8. Instructor materials reviewed.
9. Course version approved.
10. Publishing package validated.

The system should not confuse document ingestion, standards alignment, instructional approval, and legal compliance. They are separate decisions.

## 9. Technical decisions to lock now

I would record the following as architecture decisions in `docs/decisions/`.

| Decision | Choice                                       | Reason                                             |
| -------- | -------------------------------------------- | -------------------------------------------------- |
| ADR-001  | Modular monolith                             | Lower MVP complexity                               |
| ADR-002  | Moodle is learning system of record          | Avoid rebuilding LMS functions                     |
| ADR-003  | PostgreSQL is Caphé data store               | Structured relationships and reliable transactions |
| ADR-004  | FastAPI is application API                   | Explicit integration and validation layer          |
| ADR-005  | Guided ingestion                             | Human authority over curriculum interpretation     |
| ADR-006  | Immutable source versions                    | Provenance and change tracking                     |
| ADR-007  | Versioned course blueprints                  | Controlled curriculum releases                     |
| ADR-008  | Asynchronous publishing                      | Reliable Moodle integration                        |
| ADR-009  | n8n orchestrates workflows, not core records | Preserve business logic in the application         |
| ADR-010  | Sponsor reports use governed aggregates      | Protect educational records                        |

### One architectural addition I recommend

Use an outbox pattern for background jobs.

When FastAPI commits a source or publishing request to PostgreSQL, it should also write an event to an `outbox_events` table in the same transaction. A worker then processes that event and marks it complete.

This prevents a common automation failure: a database record is created, but the corresponding n8n workflow or worker task never starts.

For example:

```
User registers source
        |
        v
FastAPI transaction
   ├── Create source record
   ├── Create document record
   └── Create outbox event
        |
        v
Background worker
        |
        v
Extract document
        |
        v
Update extraction job
        |
        v
Notify reviewer
```

n8n can handle the notification and coordination steps. The worker should handle document processing and application-critical operations.

## 10. MVP acceptance test

The first major milestone is not a polished homepage. It is a working curriculum pipeline.

Caphé Curriculum Registry — Definition of Done

0 of 14 completed

0%

Register the California financial literacy source.

Preserve the original document in object storage.

Calculate and verify the document hash.

Extract text and headings with page references.

Identify candidate standards and competencies.

Import the standards into PostgreSQL.

Review and approve the imported standards.

Create a course blueprint and first version.

Create modules and measurable learning objectives.

Map objectives to standards.

Review and approve the curriculum version.

Publish the approved version to the existing Moodle installation.

Verify the Moodle course identifier and publishing record.

Generate a traceability report from source to published course.

&#x20;Copy acceptance checklist

## 11. What comes immediately after the registry

Once the first course is published successfully, the architecture expands in this order:

1. Caphé Curriculum Registry

   Source ingestion, standards mapping, curriculum versioning, approval.

   Build first
2. Caphé Learning Portal

   React learner and educator interfaces connected to Moodle.
3. Caphé Simulation Engine

   Financial decision scenarios, budgets, credit, housing, investing, and real estate financial systems.
4. Caphé Institutional Workspace

   School onboarding, course deployment, educator assignment, and implementation monitoring.
5. Caphé Impact Intelligence

   Aggregate participation, learning outcomes, and sponsor reporting.
6. Caphé Distribution Network

   Additional school partners, community organizations, employer programs, and additional state curriculum frameworks.

## 12. Immediate implementation priorities

Before writing integration code, three environmental details need to be verified:

- Moodle version and hosting: We need the actual version, base URL, enabled Web Services, and whether you control its configuration.
- Development environment: Whether the React/FastAPI stack will run on your existing Mac using Docker, or on a separate Linux server.
- Existing data: Whether the Moodle instance already has courses, categories, users, or enrollments that must be preserved.

The first implementation artifact should be the `caphe-university` repository with the database migrations, FastAPI skeleton, React curriculum registry, document storage adapter, and a guided source-intake workflow.

The strategic priority is to make curriculum a structured, traceable data asset—not just a collection of Moodle courses. That is what will allow Caphé to distribute free educational resources, operate sponsored programs, license its curriculum framework, and eventually provide institutional intelligence without rebuilding the LMS underneath it.