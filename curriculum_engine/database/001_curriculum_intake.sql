CREATE EXTENSION IF NOT EXISTS pgcrypto;
CREATE TABLE ci_sources (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), source_code TEXT UNIQUE NOT NULL,
 title TEXT NOT NULL, publisher TEXT NOT NULL, exact_url TEXT NOT NULL,
 source_type TEXT NOT NULL, jurisdiction TEXT NOT NULL, authority_level TEXT NOT NULL,
 grade_bands TEXT[] NOT NULL DEFAULT '{}', status TEXT NOT NULL DEFAULT 'registered',
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ci_source_versions (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), source_id UUID NOT NULL REFERENCES ci_sources(id),
 version_label TEXT, publication_date DATE, effective_date DATE,
 retrieved_at TIMESTAMPTZ NOT NULL DEFAULT now(), sha256 CHAR(64) NOT NULL,
 original_storage_key TEXT NOT NULL, license_status TEXT NOT NULL DEFAULT 'pending',
 supersedes_version_id UUID REFERENCES ci_source_versions(id), UNIQUE(source_id,sha256)
);
CREATE TABLE ci_rights_reviews (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), source_version_id UUID NOT NULL REFERENCES ci_source_versions(id),
 reviewer_id TEXT NOT NULL, license_name TEXT, internal_storage_allowed BOOLEAN,
 extraction_allowed BOOLEAN, adaptation_allowed BOOLEAN, redistribution_allowed BOOLEAN,
 commercial_use_allowed BOOLEAN, attribution_text TEXT, evidence_storage_key TEXT,
 decision TEXT NOT NULL DEFAULT 'pending', restrictions JSONB NOT NULL DEFAULT '[]',
 reviewed_at TIMESTAMPTZ
);
CREATE TABLE ci_documents (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), source_version_id UUID NOT NULL REFERENCES ci_source_versions(id),
 file_name TEXT NOT NULL, mime_type TEXT NOT NULL, storage_key TEXT NOT NULL,
 document_role TEXT NOT NULL DEFAULT 'original', created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ci_extraction_jobs (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), document_id UUID NOT NULL REFERENCES ci_documents(id),
 status TEXT NOT NULL DEFAULT 'queued', processor_name TEXT, processor_version TEXT,
 output_storage_key TEXT, warnings JSONB NOT NULL DEFAULT '[]', error_message TEXT,
 created_at TIMESTAMPTZ NOT NULL DEFAULT now(), completed_at TIMESTAMPTZ
);
CREATE TABLE ci_frameworks (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), framework_code TEXT UNIQUE NOT NULL,
 title TEXT NOT NULL, jurisdiction TEXT NOT NULL, source_version_id UUID REFERENCES ci_source_versions(id),
 framework_type TEXT NOT NULL
);
CREATE TABLE ci_standards (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), framework_id UUID NOT NULL REFERENCES ci_frameworks(id),
 parent_id UUID REFERENCES ci_standards(id), code TEXT NOT NULL, title TEXT NOT NULL,
 description TEXT, page_reference TEXT, status TEXT NOT NULL DEFAULT 'candidate',
 UNIQUE(framework_id,code)
);
CREATE TABLE ci_courses (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_code TEXT UNIQUE NOT NULL,
 title TEXT NOT NULL, subject TEXT NOT NULL, jurisdiction TEXT NOT NULL,
 grade_bands TEXT[] NOT NULL DEFAULT '{}', course_type TEXT NOT NULL
);
CREATE TABLE ci_course_versions (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_id UUID NOT NULL REFERENCES ci_courses(id),
 version_label TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'draft',
 effective_from DATE, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
 UNIQUE(course_id,version_label)
);
CREATE TABLE ci_modules (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_version_id UUID NOT NULL REFERENCES ci_course_versions(id),
 module_code TEXT NOT NULL, sequence_no INTEGER NOT NULL, title TEXT NOT NULL,
 UNIQUE(course_version_id,module_code), UNIQUE(course_version_id,sequence_no)
);
CREATE TABLE ci_objectives (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), module_id UUID NOT NULL REFERENCES ci_modules(id),
 objective_code TEXT, statement TEXT NOT NULL, assessment_method TEXT
);
CREATE TABLE ci_assessments (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_version_id UUID NOT NULL REFERENCES ci_course_versions(id),
 assessment_code TEXT NOT NULL, title TEXT NOT NULL, assessment_type TEXT NOT NULL,
 rubric JSONB NOT NULL DEFAULT '{}', UNIQUE(course_version_id,assessment_code)
);
CREATE TABLE ci_mappings (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), standard_id UUID NOT NULL REFERENCES ci_standards(id),
 objective_id UUID NOT NULL REFERENCES ci_objectives(id), assessment_id UUID REFERENCES ci_assessments(id),
 relationship TEXT NOT NULL DEFAULT 'proposed', rationale TEXT, evidence_reference TEXT,
 status TEXT NOT NULL DEFAULT 'pending', UNIQUE(standard_id,objective_id)
);
CREATE TABLE ci_reviews (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), entity_type TEXT NOT NULL, entity_id UUID NOT NULL,
 gate_code TEXT NOT NULL, reviewer_id TEXT NOT NULL, decision TEXT NOT NULL,
 comments TEXT, evidence JSONB NOT NULL DEFAULT '{}', reviewed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ci_deliverables (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_version_id UUID NOT NULL REFERENCES ci_course_versions(id),
 deliverable_type TEXT NOT NULL, format TEXT NOT NULL, storage_key TEXT,
 version_label TEXT NOT NULL, access_level TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'draft',
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE ci_moodle_publications (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), course_version_id UUID NOT NULL REFERENCES ci_course_versions(id),
 moodle_course_id BIGINT, moodle_shortname TEXT, target_environment TEXT NOT NULL,
 idempotency_key TEXT UNIQUE NOT NULL, status TEXT NOT NULL DEFAULT 'queued',
 published_at TIMESTAMPTZ, verification_payload JSONB NOT NULL DEFAULT '{}'
);
CREATE TABLE ci_audit_events (
 id UUID PRIMARY KEY DEFAULT gen_random_uuid(), actor_id TEXT NOT NULL, action TEXT NOT NULL,
 entity_type TEXT NOT NULL, entity_id UUID, payload JSONB NOT NULL DEFAULT '{}',
 created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE INDEX idx_ci_sources_jurisdiction ON ci_sources(jurisdiction);
CREATE INDEX idx_ci_versions_source ON ci_source_versions(source_id);
CREATE INDEX idx_ci_standards_framework ON ci_standards(framework_id);
CREATE INDEX idx_ci_reviews_gate_decision ON ci_reviews(gate_code,decision);
CREATE INDEX idx_ci_audit_entity ON ci_audit_events(entity_type,entity_id);
