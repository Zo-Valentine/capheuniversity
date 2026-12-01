from datetime import datetime
from sqlalchemy import String, Boolean, DateTime, UniqueConstraint, Text
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column
from sqlalchemy import Integer


class Base(DeclarativeBase):
    pass


def _now() -> datetime:
    return datetime.utcnow()


class UniversityLead(Base):
    """
    One row per website form submission. lead_type is the discriminator:
      institution          — index.html institutional inquiry form
      sponsor              — index.html sponsor/partner inquiry form
      educator_registration — teachers.html educator access form

    Columns map 1-to-1 to the JSON fields sent by app.js.
    Notion sync and downstream CRM routing are intentionally out of scope here —
    this table is the durable store; integrations read from it.
    """
    __tablename__ = "university_leads"

    id: Mapped[str] = mapped_column(String(64), primary_key=True)

    # Discriminator — matches the hidden lead_type field on each form
    lead_type: Mapped[str] = mapped_column(String(40))

    # Shared across all three forms
    name: Mapped[str] = mapped_column(String(200))
    email: Mapped[str] = mapped_column(String(200))
    organization: Mapped[str | None] = mapped_column(String(200), nullable=True)

    # Role select — present on institution and educator_registration forms
    role: Mapped[str | None] = mapped_column(String(120), nullable=True)

    # Interest select — present on all three forms (different option sets)
    interest: Mapped[str | None] = mapped_column(String(120), nullable=True)

    # Organization type — sponsor form only
    organization_type: Mapped[str | None] = mapped_column(String(120), nullable=True)

    # Consent checkbox — educator_registration only; stored as bool
    contact_consent: Mapped[bool] = mapped_column(Boolean, default=False)

    # Which page originated the submission
    source_page: Mapped[str | None] = mapped_column(String(200), nullable=True)

    # Pipeline status — set server-side, not by the form
    status: Mapped[str] = mapped_column(String(40), default="new")

    created_at: Mapped[datetime] = mapped_column(DateTime, default=_now)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime, default=_now, onupdate=_now
    )


class LearnerProgress(Base):
    """
    Headless LX completion records. Primary source of truth for the
    classroom; Moodle is an optional best-effort sync target.
    One row per (learner, unit) — upsert on re-completion.
    """
    __tablename__ = "learner_progress"
    __table_args__ = (
        UniqueConstraint("learner_id", "unit_id", name="uq_learner_unit"),
    )

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    learner_id: Mapped[str] = mapped_column(String(64), index=True)
    course_id: Mapped[str] = mapped_column(String(64))
    unit_id: Mapped[str] = mapped_column(String(64))
    completed_at: Mapped[datetime] = mapped_column(DateTime, default=_now)


class PreAssessmentResult(Base):
    """
    Baseline score from the pre-assessment shown before Unit 1.
    One row per (learner, course) — re-taking overwrites via upsert.
    Score/total let educators see prior-knowledge distribution.
    """
    __tablename__ = "pre_assessment_results"
    __table_args__ = (
        UniqueConstraint("learner_id", "course_id", name="uq_pre_assessment"),
    )

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    learner_id: Mapped[str] = mapped_column(String(64), index=True)
    course_id: Mapped[str] = mapped_column(String(64))
    score: Mapped[int] = mapped_column(Integer)
    total: Mapped[int] = mapped_column(Integer)
    completed_at: Mapped[datetime] = mapped_column(DateTime, default=_now)


class ExitTicketResult(Base):
    """
    Two-question formative check recorded after each unit's main activity.
    One row per (learner, unit) — re-completion overwrites via upsert.
    """
    __tablename__ = "exit_ticket_results"
    __table_args__ = (
        UniqueConstraint("learner_id", "unit_id", name="uq_exit_ticket"),
    )

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    learner_id: Mapped[str] = mapped_column(String(64), index=True)
    course_id: Mapped[str] = mapped_column(String(64))
    unit_id: Mapped[str] = mapped_column(String(64))
    score: Mapped[int] = mapped_column(Integer)
    total: Mapped[int] = mapped_column(Integer)
    completed_at: Mapped[datetime] = mapped_column(DateTime, default=_now)


class CapstoneSubmission(Base):
    """
    Student's 1-Year Budget Plan submitted after course completion.
    monthly_income is stored in cents to avoid float precision issues.
    budget_json is a JSON string mapping budget line ids → monthly cents.
    One row per (learner, course) — re-submission overwrites via upsert.
    """
    __tablename__ = "capstone_submissions"
    __table_args__ = (
        UniqueConstraint("learner_id", "course_id", name="uq_capstone"),
    )

    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    learner_id: Mapped[str] = mapped_column(String(64), index=True)
    course_id: Mapped[str] = mapped_column(String(64))
    monthly_income_cents: Mapped[int] = mapped_column(Integer)
    budget_json: Mapped[str] = mapped_column(Text)
    submitted_at: Mapped[datetime] = mapped_column(DateTime, default=_now)


class RoleAccessLog(Base):
    """
    Visit log for shared pilot role accounts.
    One row per /auth/role call — records who accessed and when.
    Used for cohort visit tracking: count rows per role to see usage.
    """
    __tablename__ = "role_access_log"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)
    role: Mapped[str] = mapped_column(String(32), index=True)       # student|educator|admin
    moodle_user_id: Mapped[int | None] = mapped_column(Integer, nullable=True)
    ip_address: Mapped[str | None] = mapped_column(String(64), nullable=True)
    accessed_at: Mapped[datetime] = mapped_column(DateTime, default=_now, index=True)
