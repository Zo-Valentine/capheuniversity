"""
n8n webhook fire — called as a BackgroundTask after every lead commit.

When N8N_WEBHOOK_URL is set, the full lead payload is POSTed to n8n
which handles downstream routing: email notifications + Notion sync.

If the env var is absent the call is a silent no-op so the API works
identically in local dev without n8n running.
"""
from __future__ import annotations

import dataclasses
import logging
import os
from datetime import datetime

import httpx

from .models import UniversityLead

logger = logging.getLogger(__name__)


def _serialize(lead: UniversityLead) -> dict:
    return {
        "id":                lead.id,
        "lead_type":         lead.lead_type,
        "name":              lead.name,
        "email":             lead.email,
        "organization":      lead.organization,
        "role":              lead.role,
        "interest":          lead.interest,
        "organization_type": lead.organization_type,
        "contact_consent":   bool(lead.contact_consent),
        "source_page":       lead.source_page,
        "status":            lead.status,
        "created_at":        lead.created_at.isoformat() if isinstance(lead.created_at, datetime) else str(lead.created_at),
    }


def fire(lead: UniversityLead) -> None:
    """POST the lead payload to the n8n webhook. Errors are logged, never raised."""
    url = os.getenv("N8N_WEBHOOK_URL")
    if not url:
        return

    try:
        with httpx.Client(timeout=8.0) as client:
            resp = client.post(url, json=_serialize(lead))
            resp.raise_for_status()
        logger.info("n8n hook OK — lead %s", lead.id)
    except httpx.HTTPStatusError as exc:
        logger.error("n8n hook HTTP %s for lead %s: %s", exc.response.status_code, lead.id, exc.response.text[:200])
    except Exception as exc:
        logger.error("n8n hook error for lead %s: %s", lead.id, exc)
