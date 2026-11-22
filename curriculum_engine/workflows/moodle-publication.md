# Moodle publication
Preconditions: immutable approved course version, rights clearance, complete deliverables, validated target category, staging test.
1. Build and validate package manifest.
2. Create idempotent publish job.
3. Call Moodle Web Services via a dedicated least-privilege account.
4. Publish to staging.
5. Verify course ID, sections, resources, activities, and links.
6. Record Moodle IDs in Caphé.
7. Promote only after release approval.
Never write directly to Moodle's database. Do not overwrite learner submissions or grade records. Confirm Moodle version, enabled web-service functions, and plugin support first.
