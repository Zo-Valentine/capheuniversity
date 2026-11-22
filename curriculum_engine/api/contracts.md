# REST API contract outline
Base: `/api/v1`

Sources: `POST /sources`, `GET /sources`, `GET /sources/{id}`, `POST /sources/{id}/versions`
Documents: `POST /documents/upload-url`, `POST /documents/{id}/extract`, `GET /documents/{id}`, `GET /extraction-jobs/{id}`
Standards: `POST /frameworks`, `POST /standards/import-batches`, `GET /standards`, `GET /standards/{id}`
Courses: `POST /courses`, `POST /courses/{id}/versions`, `POST /course-versions/{id}/modules`, `POST /modules/{id}/objectives`, `POST /mappings`, `GET /course-versions/{id}/coverage`
Reviews: `GET /review-queue`, `POST /reviews`, `GET /entities/{type}/{id}/reviews`
Deliverables: `POST /course-versions/{id}/deliverables`, `GET /course-versions/{id}/manifest`, `POST /course-versions/{id}/package`
Moodle: `POST /course-versions/{id}/publish`, `GET /publish-jobs/{id}`, `GET /published-courses/{id}`

Contract rules: UUIDs for Caphé IDs; paginated collections; consistent errors; idempotency keys for uploads/imports/publishing; role/institution authorization; audit every approval; no React-to-Moodle direct calls; no direct Moodle database writes.
