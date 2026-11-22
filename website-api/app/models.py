from datetime import datetime
from sqlalchemy import String, Boolean, DateTime
from sqlalchemy.orm import DeclarativeBase, Mapped, mapped_column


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
    updated_at: Mapped[datetime] = mapped_column(DateTime, default=_now, onupdate=_now)
