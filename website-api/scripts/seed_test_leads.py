"""
Seed test leads for Shinra Emriyu across all three lead_type categories.

Usage (from website-api/ directory, with server running on :8002):
  python scripts/seed_test_leads.py

Or hit a custom host:
  CAPHE_API=http://54.144.93.210:8002 python scripts/seed_test_leads.py
"""
import json
import os
import sys
import urllib.request
import urllib.error

API_BASE = os.getenv("CAPHE_API", "http://localhost:8002")
ENDPOINT = f"{API_BASE}/api/v1/leads"

TEST_LEADS = [
    {
        "lead_type": "institution",
        "name": "Shinra Emriyu",
        "email": "shinra.emriyu@testschool.edu",
        "organization": "Emriyu Preparatory Academy",
        "role": "Curriculum Coordinator",
        "interest": "Personal Finance Curriculum",
        "source_page": "index.html",
        "contact_consent": False,
    },
    {
        "lead_type": "sponsor",
        "name": "Shinra Emriyu",
        "email": "shinra.emriyu@emriyu-ventures.com",
        "organization": "Emriyu Ventures LLC",
        "organization_type": "Financial Institution",
        "interest": "Curriculum Sponsorship",
        "source_page": "index.html",
        "contact_consent": False,
    },
    {
        "lead_type": "educator_registration",
        "name": "Shinra Emriyu",
        "email": "shinra.emriyu@emriyu-edu.org",
        "organization": "Emriyu School District",
        "role": "Teacher",
        "interest": "Free Educator Resources",
        "source_page": "teachers.html",
        "contact_consent": True,
    },
]


def post(payload: dict) -> dict:
    data = json.dumps(payload).encode()
    req = urllib.request.Request(
        ENDPOINT,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read())


def main() -> None:
    print(f"Seeding {len(TEST_LEADS)} test leads → {ENDPOINT}\n")
    for lead in TEST_LEADS:
        try:
            result = post(lead)
            print(f"  OK  [{lead['lead_type']:24s}]  id={result['id']}  status={result['status']}")
        except urllib.error.HTTPError as exc:
            body = exc.read().decode()
            print(f"  ERR [{lead['lead_type']:24s}]  HTTP {exc.code} — {body[:200]}", file=sys.stderr)
        except Exception as exc:
            print(f"  ERR [{lead['lead_type']:24s}]  {exc}", file=sys.stderr)

    print("\nDone. Check Notion → Caphé University Leads for the new rows.")
    print("(Notion sync fires as a background task — allow ~2 s before refreshing.)")


if __name__ == "__main__":
    main()
