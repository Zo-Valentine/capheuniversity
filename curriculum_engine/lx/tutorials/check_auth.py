#!/usr/bin/env python3
"""
Caphè University — auth smoke test (all 3 roles).
Usage: python3 tutorials/check_auth.py
Exits 0 if all roles authenticate, 1 if any fail.

Requires: website-api running on :8002, Moodle running on :8890.
Run start_cu.sh first if services are not up.
"""
import json
import os
import sys
import urllib.request
import urllib.error
from pathlib import Path
from http.cookiejar import CookieJar

# ── Config ───────────────────────────────────────────────────────────────────
HERE = Path(__file__).resolve()
REPO = HERE.parents[5]           # caphe edu/
LX_APP = HERE.parents[1] / "apps" / "learning"

try:
    from dotenv import load_dotenv
    load_dotenv(REPO / ".env")
    load_dotenv(LX_APP / ".env")
except ImportError:
    for env_file in [REPO / ".env", LX_APP / ".env"]:
        if env_file.exists():
            for line in env_file.read_text().splitlines():
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, _, v = line.partition("=")
                    os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))

API_BASE = os.environ.get("VITE_API_BASE", "http://localhost:8002")
ROLES = ["student", "educator", "admin"]

# ── Helper ───────────────────────────────────────────────────────────────────
def post_json(url: str, body: dict, timeout: int = 10) -> tuple[int, dict, str]:
    """POST JSON to url. Returns (status_code, body_dict, set_cookie_header)."""
    data = json.dumps(body).encode()
    req = urllib.request.Request(
        url,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            cookie = resp.headers.get("Set-Cookie", "")
            return resp.status, json.loads(resp.read()), cookie
    except urllib.error.HTTPError as e:
        return e.code, {}, ""
    except urllib.error.URLError as e:
        print(f"\n  ERROR: Could not reach {url}")
        print(f"  Reason: {e.reason}")
        print("  Is website-api running?  bash tutorials/start_cu.sh\n")
        sys.exit(1)

def get_json(url: str, cookie: str, timeout: int = 10) -> tuple[int, dict]:
    """GET url with a session cookie. Returns (status_code, body_dict)."""
    req = urllib.request.Request(url, headers={"Cookie": cookie})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, json.loads(resp.read())
    except urllib.error.HTTPError as e:
        return e.code, {}
    except urllib.error.URLError as e:
        return 0, {"error": str(e.reason)}

# ── Run auth test ─────────────────────────────────────────────────────────────
print(f"\nCaphè University — auth check ({API_BASE})\n" + "─" * 46)

role_url    = f"{API_BASE}/auth/role"
session_url = f"{API_BASE}/auth/session"

passed   = 0
failures = []
session_cookie = None

for role in ROLES:
    status, body, set_cookie = post_json(role_url, {"role": role})
    valid    = body.get("valid", False)
    fullname = (body.get("user") or {}).get("fullname", "—")
    error    = body.get("error", "")

    mark = "✓" if valid else "✗"
    print(f"  {mark}  {role:<10}  valid={str(valid):<5}  |  {fullname}")
    if error:
        print(f"           error: {error}")

    if valid:
        passed += 1
        if session_cookie is None and set_cookie:
            # Extract just the caphe_session value for /auth/session check
            for part in set_cookie.split(";"):
                part = part.strip()
                if part.startswith("caphe_session="):
                    session_cookie = part
                    break
    else:
        failures.append(role)

# ── Session cookie check ─────────────────────────────────────────────────────
print(f"\n  Session cookie check:")
if session_cookie:
    s_status, s_body = get_json(session_url, session_cookie)
    active = s_body.get("active", False)
    mark   = "✓" if active else "✗"
    print(f"  {mark}  GET /auth/session  {s_status}  active={active}")
else:
    print("  —  no cookie captured (all roles failed)")

# ── Summary ──────────────────────────────────────────────────────────────────
print("\n" + "─" * 46)
if failures:
    print(f"\n  {passed}/{len(ROLES)} roles passed.  Failed: {', '.join(failures)}")
    print("\n  Troubleshooting:")
    print("  1. Check website-api log: tail logs/website-api.log")
    print("  2. Check Moodle is running: curl -s http://localhost:8890 -o /dev/null -w '%{http_code}'")
    print("  3. Verify ROLE_TOKEN_* vars: python3 tutorials/check_env.py\n")
    sys.exit(1)
else:
    print(f"\n  {passed}/{len(ROLES)} roles passed. Auth stack healthy.\n")
