from datetime import datetime
from typing import Literal
from pydantic import BaseModel, EmailStr, field_validator


VALID_LEAD_TYPES = {"institution", "sponsor", "educator_registration"}


class LeadIn(BaseModel):
    """
    Accepts the JSON body sent by app.js for all three forms.
    Fields not present on a given form arrive as None and are stored as NULL.
    """
    lead_type: str
    name: str
    email: EmailStr
    organization: str | None = None
    role: str | None = None
    interest: str | None = None
    organization_type: str | None = None
    contact_consent: str | bool | None = None  # checkbox arrives as "yes" string or bool
    source_page: str | None = None

    @field_validator("lead_type")
    @classmethod
    def validate_lead_type(cls, v: str) -> str:
        if v not in VALID_LEAD_TYPES:
            raise ValueError(f"lead_type must be one of {sorted(VALID_LEAD_TYPES)}")
        return v

    @field_validator("contact_consent", mode="before")
    @classmethod
    def coerce_consent(cls, v) -> bool:
        if v is None:
            return False
        if isinstance(v, bool):
            return v
        return str(v).lower() in ("yes", "true", "1")


class LeadOut(BaseModel):
    id: str
    lead_type: str
    status: str
    created_at: datetime

    model_config = {"from_attributes": True}
