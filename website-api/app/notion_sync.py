"""
Notion sync layer for Caphé University Leads.

Pushes one row to the "Caphé University Leads" database every time a lead
is committed to the local store.  Called as a FastAPI BackgroundTask so it
never delays the HTTP response.

Required env vars:
  NOTION_UNIVERSITY_TOKEN   — internal integration token (ntn_...)
  NOTION_LEADS_DB_ID        — Notion database ID (with or without hyphens)
                              default: 41b097ca-7832-81bb-83f6-f3c54aa37ed3
"""
from __future__ import annotations

import logging
import os
from datetime import datetime

import httpx

from .models import UniversityLead

logger = logging.getLogger(__name__)

NOTION_API = "https://api.notion.com/v1"
NOTION_VERSION = "2022-06-28"

_LEADS_DB_ID_DEFAULT = "41b097ca-7832-81bb-83f6-f3c54aa37ed3"

# lead_type (db value) → Notion SELECT option name
_LEAD_TYPE_LABELS: dict[str, str] = {
    "institution":          "Institution",
    "sponsor":              "Sponsor",
    "educator_registration": "Educator Registration",
}

# status (db value) → Notion STATUS option name
_STATUS_LABELS: dict[str, str] = {
    "new":        "New",
    "contacted":  "Contacted",
    "qualified":  "Qualified",
    "converted":  "Converted",
    "disqualified": "Disqualified",
}

# source_page (db value) → Notion SELECT option name
_SOURCE_LABELS: dict[str, str] = {
    "index.html":    "index.html",
    "teachers.html": "teachers.html",
}


def _rt(value: str | None) -> list[dict]:
    """Rich-text block for a single plain string (empty list if None)."""
    if not value:
        return []
    return [{"type": "text", "text": {"content": value[:2000]}}]


def _select(value: str | None, label_map: dict[str, str]) -> dict | None:
    """Return a Notion select payload, mapping db value → display label."""
    if not value:
        return None
    label = label_map.get(value, value.replace("_", " ").title())
    return {"name": label}


def _build_properties(lead: UniversityLead) -> dict:
    props: dict = {}

    # TITLE — required, maps to the Name column
    props["Name"] = {"title": _rt(lead.name) or [{"type": "text", "text": {"content": "(no name)"}}]}

    # SELECT
    lt = _select(lead.lead_type, _LEAD_TYPE_LABELS)
    if lt:
        props["Lead Type"] = {"select": lt}

    # STATUS
    st = _STATUS_LABELS.get(lead.status, "New")
    props["Status"] = {"status": {"name": st}}

    # EMAIL
    if lead.email:
        props["Email"] = {"email": lead.email}

    # RICH_TEXT
    if lead.organization:
        props["Organization"] = {"rich_text": _rt(lead.organization)}

    # SELECT — Role
    if lead.role:
        props["Role"] = {"select": {"name": lead.role}}

    # SELECT — Interest
    if lead.interest:
        props["Interest"] = {"select": {"name": lead.interest}}

    # SELECT — Organization Type (sponsor form only)
    if lead.organization_type:
        props["Organization Type"] = {"select": {"name": lead.organization_type}}

    # CHECKBOX — Contact Consent
    props["Contact Consent"] = {"checkbox": bool(lead.contact_consent)}

    # SELECT — Source Page
    sp = _select(lead.source_page, _SOURCE_LABELS)
    if sp:
        props["Source Page"] = {"select": sp}

    # RICH_TEXT — Lead ID (join key back to local DB)
    props["Lead ID"] = {"rich_text": _rt(lead.id)}

    return props


def push_lead(lead: UniversityLead) -> None:
    """
    Synchronously push one lead to Notion.  Designed to run inside a
    FastAPI BackgroundTask — errors are logged, never re-raised, so a
    Notion outage cannot fail a live form submission.
    """
    token = os.getenv("NOTION_UNIVERSITY_TOKEN")
    if not token:
        logger.warning("NOTION_UNIVERSITY_TOKEN not set — Notion sync skipped for lead %s", lead.id)
        return

    db_id = os.getenv("NOTION_LEADS_DB_ID", _LEADS_DB_ID_DEFAULT)

    payload = {
        "parent": {"database_id": db_id},
        "properties": _build_properties(lead),
    }

    headers = {
        "Authorization": f"Bearer {token}",
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
    }

    try:
        with httpx.Client(timeout=10.0) as client:
            resp = client.post(f"{NOTION_API}/pages", json=payload, headers=headers)
            resp.raise_for_status()
        logger.info("Notion sync OK — lead %s → page %s", lead.id, resp.json().get("id"))
    except httpx.HTTPStatusError as exc:
        logger.error(
            "Notion sync failed for lead %s: HTTP %s — %s",
            lead.id, exc.response.status_code, exc.response.text[:400],
        )
    except Exception as exc:
        logger.error("Notion sync error for lead %s: %s", lead.id, exc)
