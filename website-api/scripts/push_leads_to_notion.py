"""
Manual Notion push — reads leads from the local SQLite DB and pushes any
that are not yet in the Caphé University Leads Notion database.

Idempotent: compares Lead IDs already present in Notion and skips duplicates.

Usage (from website-api/ directory):
  python scripts/push_leads_to_notion.py

Options:
  --lead-type   Filter by lead_type (institution | sponsor | educator_registration)
  --lead-id     Push a single specific lead by its UUID
  --dry-run     Print what would be pushed without actually pushing
  --all         Push all leads, including those already in Notion (re-push)

Example:
  python scripts/push_leads_to_notion.py --lead-type educator_registration
  python scripts/push_leads_to_notion.py --lead-id 34814d20-5098-46c8-b2a6-6525a30af1d3
  python scripts/push_leads_to_notion.py --dry-run
"""
from __future__ import annotations

import argparse
import os
import sqlite3
import sys
from pathlib import Path

import httpx
from dotenv import load_dotenv

# ---------------------------------------------------------------------------
# Env loading — same two-path strategy as main.py
# ---------------------------------------------------------------------------
_here = Path(__file__).resolve().parent.parent          # website-api/
load_dotenv(_here / ".env")
load_dotenv(_here.parent.parent.parent / ".env")        # repo root

NOTION_API       = "https://api.notion.com/v1"
NOTION_VERSION   = "2022-06-28"
DB_PATH          = _here / "caphe_university.db"
LEADS_DB_ID      = os.getenv("NOTION_LEADS_DB_ID", "41b097ca-7832-81bb-83f6-f3c54aa37ed3")

_LEAD_TYPE_LABELS = {
    "institution":           "Institution",
    "sponsor":               "Sponsor",
    "educator_registration": "Educator Registration",
}
_STATUS_LABELS = {
    "new": "New", "contacted": "Contacted",
    "qualified": "Qualified", "converted": "Converted", "disqualified": "Disqualified",
}


# ---------------------------------------------------------------------------
# Notion helpers
# ---------------------------------------------------------------------------

def _headers(token: str) -> dict:
    return {
        "Authorization": f"Bearer {token}",
        "Notion-Version": NOTION_VERSION,
        "Content-Type": "application/json",
    }


def _rt(value: str | None) -> list[dict]:
    if not value:
        return []
    return [{"type": "text", "text": {"content": value[:2000]}}]


def _build_properties(row: sqlite3.Row) -> dict:
    props: dict = {}
    props["Name"] = {"title": _rt(row["name"]) or [{"type": "text", "text": {"content": "(no name)"}}]}

    lt = _LEAD_TYPE_LABELS.get(row["lead_type"], row["lead_type"].replace("_", " ").title())
    props["Lead Type"] = {"select": {"name": lt}}

    st = _STATUS_LABELS.get(row["status"], "New")
    props["Status"] = {"status": {"name": st}}

    if row["email"]:
        props["Email"] = {"email": row["email"]}
    if row["organization"]:
        props["Organization"] = {"rich_text": _rt(row["organization"])}
    if row["role"]:
        props["Role"] = {"select": {"name": row["role"]}}
    if row["interest"]:
        props["Interest"] = {"select": {"name": row["interest"]}}
    if row["organization_type"]:
        props["Organization Type"] = {"select": {"name": row["organization_type"]}}

    props["Contact Consent"] = {"checkbox": bool(row["contact_consent"])}

    if row["source_page"]:
        props["Source Page"] = {"select": {"name": row["source_page"]}}

    props["Lead ID"] = {"rich_text": _rt(row["id"])}
    return props


def fetch_existing_lead_ids(token: str) -> set[str]:
    """Return the set of Lead IDs already present in the Notion DB."""
    ids: set[str] = set()
    cursor = None
    with httpx.Client(timeout=15.0) as client:
        while True:
            payload: dict = {
                "filter": {"property": "Lead ID", "rich_text": {"is_not_empty": True}},
                "page_size": 100,
            }
            if cursor:
                payload["start_cursor"] = cursor
            resp = client.post(
                f"{NOTION_API}/databases/{LEADS_DB_ID}/query",
                json=payload,
                headers=_headers(token),
            )
            resp.raise_for_status()
            data = resp.json()
            for page in data.get("results", []):
                rt = page.get("properties", {}).get("Lead ID", {}).get("rich_text", [])
                if rt:
                    ids.add(rt[0]["text"]["content"])
            if not data.get("has_more"):
                break
            cursor = data.get("next_cursor")
    return ids


def push_one(token: str, row: sqlite3.Row) -> str:
    """Push a single row to Notion, return the new Notion page ID."""
    payload = {
        "parent": {"database_id": LEADS_DB_ID},
        "properties": _build_properties(row),
    }
    with httpx.Client(timeout=15.0) as client:
        resp = client.post(f"{NOTION_API}/pages", json=payload, headers=_headers(token))
        resp.raise_for_status()
    return resp.json()["id"]


# ---------------------------------------------------------------------------
# Main
# ---------------------------------------------------------------------------

def main() -> None:
    parser = argparse.ArgumentParser(description="Manually push leads to Notion.")
    parser.add_argument("--lead-type", help="Filter by lead_type")
    parser.add_argument("--lead-id",   help="Push a single lead by UUID")
    parser.add_argument("--dry-run",   action="store_true", help="Print without pushing")
    parser.add_argument("--all",       action="store_true", help="Re-push even existing rows")
    args = parser.parse_args()

    token = os.getenv("NOTION_UNIVERSITY_TOKEN")
    if not token:
        print("ERROR: NOTION_UNIVERSITY_TOKEN is not set in .env", file=sys.stderr)
        sys.exit(1)

    if not DB_PATH.exists():
        print(f"ERROR: SQLite DB not found at {DB_PATH}", file=sys.stderr)
        sys.exit(1)

    con = sqlite3.connect(DB_PATH)
    con.row_factory = sqlite3.Row

    # Build query
    clauses, params = [], []
    if args.lead_id:
        clauses.append("id = ?"); params.append(args.lead_id)
    if args.lead_type:
        clauses.append("lead_type = ?"); params.append(args.lead_type)
    where = ("WHERE " + " AND ".join(clauses)) if clauses else ""
    rows = con.execute(
        f"SELECT * FROM university_leads {where} ORDER BY created_at ASC", params
    ).fetchall()
    con.close()

    if not rows:
        print("No leads found matching the given filters.")
        return

    # Fetch existing Notion IDs (skip if --all or --dry-run)
    existing: set[str] = set()
    if not args.all and not args.dry_run:
        print("Fetching existing Lead IDs from Notion…")
        try:
            existing = fetch_existing_lead_ids(token)
            print(f"  {len(existing)} already in Notion — will skip.\n")
        except httpx.HTTPStatusError as exc:
            print(f"ERROR fetching existing leads: HTTP {exc.response.status_code}", file=sys.stderr)
            sys.exit(1)

    pushed = skipped = failed = 0
    for row in rows:
        lead_id = row["id"]
        label   = f"[{row['lead_type']:24s}]  {row['name']}  <{row['email']}>"

        if lead_id in existing:
            print(f"  SKIP {label}")
            skipped += 1
            continue

        if args.dry_run:
            print(f"  DRY  {label}  id={lead_id}")
            pushed += 1
            continue

        try:
            notion_page_id = push_one(token, row)
            print(f"  OK   {label}  → notion:{notion_page_id}")
            pushed += 1
        except httpx.HTTPStatusError as exc:
            print(f"  ERR  {label}  HTTP {exc.response.status_code} — {exc.response.text[:200]}", file=sys.stderr)
            failed += 1
        except Exception as exc:
            print(f"  ERR  {label}  {exc}", file=sys.stderr)
            failed += 1

    print(f"\nDone. pushed={pushed}  skipped={skipped}  failed={failed}")
    if args.dry_run:
        print("(dry-run — nothing was actually sent to Notion)")


if __name__ == "__main__":
    main()
