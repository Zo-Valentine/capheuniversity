# Intake state machine
`REGISTERED → RIGHTS_REVIEW → EXTRACTION_PENDING → EXTRACTED → STANDARDS_REVIEW → INSTRUCTIONAL_REVIEW → ACCESSIBILITY_REVIEW → APPROVED → PACKAGED → PUBLISHED`

Exceptions: CHANGES_REQUESTED, REJECTED, QUARANTINED, SUPERSEDED, WITHDRAWN.

Rules:
- Preserve original files and hashes.
- Verify intended use rights before reuse, adaptation, or redistribution.
- Extraction creates candidate records, not official standards.
- Every mapping needs a source citation and reviewer.
- Approval applies to one immutable course version.
- New source versions trigger impact review.
- Local adoption is separate from Caphé internal approval.
