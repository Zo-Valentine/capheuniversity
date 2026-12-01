"""
Caphè LX — Pilot Credential Configuration
==========================================
Run once (or re-run safely) to:
  1. Update caphe-student  email → student@capheuniversity.com
  2. Update caphe-educator email → educator@capheuniversity.com
  3. Set ROLE_TOKEN_ADMIN = Zo Valentine's token (from MOODLE_TOKEN)
  4. Refresh ROLE_TOKEN_STUDENT + ROLE_TOKEN_EDUCATOR
  5. Rewrite those three lines in .env

After this runs, pilot users log in via email:
  student@capheuniversity.com   / CapheLX!Student1
  educator@capheuniversity.com  / CapheLX!Educator1
  Admin: Zo Valentine (zovalentine)

Run from repo root:
  cd "/Users/crafted_sphere/caphe edu"
  python3 drvalentine/caphe_university/curriculum_engine/moodle/CAPHE-FIN-001/scripts/configure_pilot_credentials.py
"""
from __future__ import annotations

import json
import os
import re
import sys
import time
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path
from typing import Optional

REPO_ROOT = Path(__file__).resolve().parents[6]  # caphe edu/
LOG_DIR   = REPO_ROOT / "logs" / "caphe-fin-001"
LOG_DIR.mkdir(parents=True, exist_ok=True)
TIMESTAMP = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
LOG_FILE  = LOG_DIR / f"configure-pilot-{TIMESTAMP}.log"

# ── Load .env ──────────────────────────────────────────────────────────────────
_env_file = REPO_ROOT / ".env"
_env_raw: dict[str, str] = {}  # key → raw value (for rewriting)
if _env_file.exists():
    for _line in _env_file.read_text(encoding="utf-8").splitlines():
        _line = _line.strip()
        if _line and not _line.startswith("#") and "=" in _line:
            _k, _, _v = _line.partition("=")
            _k = _k.strip()
            _v = _v.strip().strip('"').strip("'")
            _env_raw[_k] = _v
            os.environ.setdefault(_k, _v)

MOODLE_URL          = os.environ.get("MOODLE_URL", "").rstrip("/")
MOODLE_ADMIN_TOKEN  = os.environ.get("MOODLE_TOKEN", "")   # belongs to zovalentine
SERVICE_SHORTNAME   = "moodle_mobile_app"

# Pilot account definitions
PILOT_ACCOUNTS = [
    {
        "moodle_id":  4,
        "username":   "caphe-student",
        "password":   "CapheLX!Student1",
        "new_email":  "student@capheuniversity.com",
        "env_key":    "ROLE_TOKEN_STUDENT",
    },
    {
        "moodle_id":  5,
        "username":   "caphe-educator",
        "password":   "CapheLX!Educator1",
        "new_email":  "educator@capheuniversity.com",
        "env_key":    "ROLE_TOKEN_EDUCATOR",
    },
]
ADMIN_ACCOUNT = {
    "moodle_id":  2,
    "username":   "zovalentine",
    "env_key":    "ROLE_TOKEN_ADMIN",
}

_log_lines: list[str] = []


def log(msg: str, level: str = "INFO") -> None:
    ts   = datetime.now(timezone.utc).strftime("%H:%M:%S")
    line = f"[{ts}] [{level:<5}] {msg}"
    _log_lines.append(line)
    print(line)


def flush_log() -> None:
    LOG_FILE.write_text("\n".join(_log_lines), encoding="utf-8")


def rest_call(function: str, params: dict) -> dict:
    """POST to Moodle REST API using the admin token."""
    data = {
        "wstoken":          MOODLE_ADMIN_TOKEN,
        "wsfunction":       function,
        "moodlewsrestformat": "json",
        **params,
    }
    req = urllib.request.Request(
        f"{MOODLE_URL}/webservice/rest/server.php",
        urllib.parse.urlencode(data).encode(),
    )
    with urllib.request.urlopen(req, timeout=15) as resp:
        return json.loads(resp.read())


def update_user_email(user_id: int, new_email: str, username: str) -> bool:
    """Update a Moodle user's email via core_user_update_users."""
    result = rest_call("core_user_update_users", {
        "users[0][id]":    str(user_id),
        "users[0][email]": new_email,
    })
    if result is None or result == []:
        log(f"  email updated: {username} → {new_email}")
        return True
    if isinstance(result, dict) and "exception" in result:
        log(f"  email update failed for {username}: {result.get('message','?')}", "WARN")
        return False
    # Moodle returns empty list [] on success
    log(f"  email updated: {username} → {new_email}")
    return True


def get_token(username: str, password: str) -> Optional[str]:
    """Get a Moodle web-service token via /login/token.php."""
    data = urllib.parse.urlencode({
        "username": username,
        "password": password,
        "service":  SERVICE_SHORTNAME,
    }).encode()
    try:
        with urllib.request.urlopen(f"{MOODLE_URL}/login/token.php", data, timeout=15) as resp:
            body = json.loads(resp.read())
        if "token" in body:
            tok = body["token"]
            log(f"  token for {username}: ok ({tok[:8]}…)")
            return tok
        log(f"  token for {username}: Moodle error — {body.get('error', body)}", "WARN")
    except Exception as exc:
        log(f"  token for {username}: request failed — {exc}", "WARN")
    return None


def rewrite_env_tokens(updates: dict[str, str]) -> None:
    """
    Rewrite ROLE_TOKEN_* lines in .env in-place.
    updates = {env_key: new_token_value}
    """
    env_text = _env_file.read_text(encoding="utf-8")
    for key, value in updates.items():
        # Replace existing line   KEY=anything
        pattern = rf"^{re.escape(key)}=.*$"
        replacement = f"{key}={value}"
        new_text, count = re.subn(pattern, replacement, env_text, flags=re.MULTILINE)
        if count:
            env_text = new_text
            log(f"  .env: updated {key}")
        else:
            # Key not present — append
            env_text = env_text.rstrip("\n") + f"\n{replacement}\n"
            log(f"  .env: appended {key}")
    _env_file.write_text(env_text, encoding="utf-8")


def verify_tokens(tokens: dict[str, str]) -> None:
    """Hit /auth/session for each token and report live status."""
    api_base = "http://127.0.0.1:8002"
    log("")
    log("── Verifying tokens against live API ──────────────────────────────────")
    for label, token in tokens.items():
        req = urllib.request.Request(
            f"{api_base}/auth/session",
            headers={"Authorization": f"Bearer {token}"},
        )
        try:
            with urllib.request.urlopen(req, timeout=8) as resp:
                body = json.loads(resp.read())
            status = "✓ active" if body.get("active") else "✗ inactive"
        except urllib.error.HTTPError as e:
            status = f"✗ HTTP {e.code}"
        except Exception as exc:
            status = f"✗ {exc}"
        log(f"  {label:<25} → {status}")


def main() -> int:
    start = time.time()
    log("=" * 60)
    log("  Caphè LX — Pilot Credential Configuration")
    log(f"  Run: {TIMESTAMP}")
    log("=" * 60)

    if not MOODLE_URL or not MOODLE_ADMIN_TOKEN:
        log("MOODLE_URL or MOODLE_TOKEN missing from .env", "ERROR")
        return 1

    new_tokens: dict[str, str] = {}

    # ── 1. Update emails and refresh tokens for student + educator ─────────────
    for acct in PILOT_ACCOUNTS:
        log("")
        log(f"── {acct['username']} ──────────────────────────────────────────────")
        update_user_email(acct["moodle_id"], acct["new_email"], acct["username"])
        tok = get_token(acct["username"], acct["password"])
        if tok:
            new_tokens[acct["env_key"]] = tok
        else:
            log(f"  Could not obtain token for {acct['username']} — leaving existing", "WARN")

    # ── 2. Admin: Zo Valentine — reuse MOODLE_TOKEN (same account, id=2) ───────
    log("")
    log("── zovalentine (Zo Valentine / Admin) ─────────────────────────────────")
    zo_token = MOODLE_ADMIN_TOKEN
    log(f"  using existing MOODLE_TOKEN for zovalentine ({zo_token[:8]}…)")
    new_tokens[ADMIN_ACCOUNT["env_key"]] = zo_token

    # ── 3. Rewrite .env ────────────────────────────────────────────────────────
    log("")
    log("── Updating .env ────────────────────────────────────────────────────────")
    if new_tokens:
        rewrite_env_tokens(new_tokens)
    else:
        log("  No tokens updated", "WARN")

    # ── 4. Verify all three against the live API ───────────────────────────────
    verify_tokens({
        "ROLE_TOKEN_STUDENT":  new_tokens.get("ROLE_TOKEN_STUDENT",  _env_raw.get("ROLE_TOKEN_STUDENT",  "")),
        "ROLE_TOKEN_EDUCATOR": new_tokens.get("ROLE_TOKEN_EDUCATOR", _env_raw.get("ROLE_TOKEN_EDUCATOR", "")),
        "ROLE_TOKEN_ADMIN":    new_tokens.get("ROLE_TOKEN_ADMIN",    _env_raw.get("ROLE_TOKEN_ADMIN",    "")),
    })

    # ── Summary ────────────────────────────────────────────────────────────────
    elapsed = round(time.time() - start, 2)
    log("")
    log("=" * 60)
    log(f"  Done in {elapsed}s  ·  Log: {LOG_FILE}")
    log("")
    log("  Login credentials for pilot users:")
    log("    Student  → student@capheuniversity.com   / CapheLX!Student1")
    log("    Educator → educator@capheuniversity.com  / CapheLX!Educator1")
    log("    Admin    → zovalentine (Zo Valentine)    / existing Moodle password")
    log("=" * 60)

    flush_log()
    return 0


if __name__ == "__main__":
    sys.exit(main())
