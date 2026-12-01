"""
Caphè LX — Pilot Role Account Setup
=====================================
One-time script. Creates the three shared pilot accounts in Moodle,
enrolls them in CAPHE-FIN-001 with the correct roles, generates
permanent web-service tokens, and prints the .env lines to add.

Run once from the repo root:
  cd "/Users/crafted_sphere/caphe edu"
  python3 drvalentine/caphe_university/curriculum_engine/moodle/CAPHE-FIN-001/scripts/create_pilot_accounts.py

Output:
  logs/caphe-fin-001/pilot-accounts-{timestamp}.log
  Printed .env lines for ROLE_TOKEN_STUDENT / ROLE_TOKEN_EDUCATOR

Accounts created:
  caphe-student   / student@capheuniversity.tech   role: student (5)
  caphe-educator  / educator@capheuniversity.tech  role: editing teacher (3)
  caphe-admin     / admin@capheuniversity.tech     role: manager (1)

These are SHARED credentials used for the public pilot demo.
All visitors who pick "Student" share one Moodle session → one progress
record + one visit log entry per click.
"""
from __future__ import annotations

import json
import subprocess
import sys
import time
from datetime import datetime, timezone
from pathlib import Path
from typing import Dict, Optional, Tuple

REPO_ROOT   = Path(__file__).resolve().parents[6]  # caphe edu/

# Load .env from repo root so MOODLE_URL etc. are available
import os as _os_env
_env_file = REPO_ROOT / ".env"
if _env_file.exists():
    for _line in _env_file.read_text(encoding="utf-8").splitlines():
        _line = _line.strip()
        if _line and not _line.startswith("#") and "=" in _line:
            _k, _, _v = _line.partition("=")
            _os_env.environ.setdefault(_k.strip(), _v.strip().strip('"').strip("'"))
LMS_DIR     = REPO_ROOT / "lms"
COURSE_ID   = 7
LOG_DIR     = REPO_ROOT / "logs" / "caphe-fin-001"
LOG_DIR.mkdir(parents=True, exist_ok=True)
TIMESTAMP   = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
LOG_FILE    = LOG_DIR / f"pilot-accounts-{TIMESTAMP}.log"

# External service shortname to issue tokens against.
# Default Moodle mobile app service — available on all installs.
SERVICE_SHORTNAME = "moodle_mobile_app"

PILOT_ACCOUNTS = [
    {
        "username":  "caphe-student",
        "password":  "CapheLX!Student1",
        "firstname": "Caphe",
        "lastname":  "Student",
        "email":     "student@capheuniversity.tech",
        "role_id":   5,         # student
        "role_name": "student",
        "env_key":   "ROLE_TOKEN_STUDENT",
    },
    {
        "username":  "caphe-educator",
        "password":  "CapheLX!Educator1",
        "firstname": "Caphe",
        "lastname":  "Educator",
        "email":     "educator@capheuniversity.tech",
        "role_id":   3,         # editing teacher
        "role_name": "educator",
        "env_key":   "ROLE_TOKEN_EDUCATOR",
    },
    {
        "username":  "caphe-admin",
        "password":  "CapheLX!Admin1",
        "firstname": "Caphe",
        "lastname":  "Admin",
        "email":     "admin@capheuniversity.tech",
        "role_id":   1,         # manager
        "role_name": "admin",
        "env_key":   "ROLE_TOKEN_ADMIN",
    },
]

_log_lines: list[str] = []

def log(msg: str, level: str = "INFO") -> None:
    ts   = datetime.now(timezone.utc).strftime("%H:%M:%S")
    line = f"[{ts}] [{level:<5}] {msg}"
    _log_lines.append(line)
    print(line)

def flush_log() -> None:
    LOG_FILE.write_text("\n".join(_log_lines), encoding="utf-8")

def _run_php(php_code: str, label: str) -> str:
    """Write PHP to a tmp file, run it via CLI, return stdout."""
    tmp = LOG_DIR / f"_tmp_{label}.php"
    tmp.write_text(php_code, encoding="utf-8")
    r = subprocess.run(
        ["php", str(tmp)],
        cwd=str(LMS_DIR),
        capture_output=True, text=True, timeout=30,
    )
    tmp.unlink(missing_ok=True)
    if r.returncode != 0 and r.stderr:
        log(f"  PHP stderr: {r.stderr.strip()[:200]}", "WARN")
    return r.stdout


def create_or_get_user(acct: Dict) -> Tuple[bool, int]:
    """Create Moodle user if not exists. Returns (ok, userid)."""
    php = f"""<?php
define('CLI_SCRIPT', true);
require('{LMS_DIR}/config.php');
\\core\\session\\manager::set_user(get_admin());

$u = $DB->get_record('user', ['username' => '{acct["username"]}']);
if ($u) {{
    mtrace("EXISTS:" . $u->id);
}} else {{
    $user = create_user_record('{acct["username"]}', '{acct["password"]}');
    $user->firstname = '{acct["firstname"]}';
    $user->lastname  = '{acct["lastname"]}';
    $user->email     = '{acct["email"]}';
    $user->confirmed = 1;
    $user->auth      = 'manual';
    $DB->update_record('user', $user);
    mtrace("CREATED:" . $user->id);
}}
"""
    out = _run_php(php, f"create_{acct['username']}")
    for line in out.splitlines():
        if line.startswith("CREATED:") or line.startswith("EXISTS:"):
            uid = int(line.split(":")[1].strip())
            status = "already exists" if line.startswith("EXISTS:") else "created"
            log(f"  user {acct['username']}: {status} (id={uid})")
            return True, uid
    log(f"  user {acct['username']}: PHP output not recognised — {out[:100]}", "WARN")
    return False, 0


def enrol_user(user_id: int, role_id: int, username: str) -> bool:
    """Enroll user in CAPHE-FIN-001 with given role."""
    php = f"""<?php
define('CLI_SCRIPT', true);
require('{LMS_DIR}/config.php');
\\core\\session\\manager::set_user(get_admin());

$enrol = enrol_get_plugin('manual');
$instance = $DB->get_record('enrol', ['courseid' => {COURSE_ID}, 'enrol' => 'manual']);
if (!$instance) {{ cli_error('No manual enrol instance for course {COURSE_ID}'); }}
$enrol->enrol_user($instance, {user_id}, {role_id});
mtrace("ENROLLED:{user_id}:{role_id}");
"""
    out = _run_php(php, f"enrol_{username}")
    enrolled = f"ENROLLED:{user_id}:{role_id}" in out
    log(f"  enroll {username} (role={role_id}): {'ok' if enrolled else 'check output — ' + out[:80]}")
    return enrolled


def generate_token(user_id: int, username: str, password: str) -> Optional[str]:
    """Get a Moodle web-service token for the user via /login/token.php."""
    import os as _os, urllib.request, urllib.parse, json as _json
    moodle_url = _os.environ.get("MOODLE_URL", "").rstrip("/")
    if not moodle_url:
        log("  MOODLE_URL not set — cannot fetch token", "WARN")
        return None
    url = f"{moodle_url}/login/token.php"
    data = urllib.parse.urlencode({
        "username": username,
        "password": password,
        "service":  SERVICE_SHORTNAME,
    }).encode()
    try:
        with urllib.request.urlopen(url, data, timeout=15) as resp:
            body = _json.loads(resp.read())
        if "token" in body:
            tok = body["token"]
            log(f"  token for {username}: ok ({tok[:8]}…)")
            return tok
        log(f"  token for {username}: Moodle error — {body.get('error', body)}", "WARN")
    except Exception as exc:
        log(f"  token for {username}: request failed — {exc}", "WARN")
    return None


def main() -> int:
    start = time.time()
    log("=" * 60)
    log("  Caphè LX — Pilot Role Account Setup")
    log(f"  Course:  CAPHE-FIN-001 (ID {COURSE_ID})")
    log(f"  Run:     {TIMESTAMP}")
    log("=" * 60)

    env_lines: list[str] = []
    results: list[Dict] = []

    for acct in PILOT_ACCOUNTS:
        log("")
        log(f"── {acct['role_name'].upper()} ({acct['username']}) ──────────────────────────────")

        ok, uid = create_or_get_user(acct)
        if not ok or not uid:
            log(f"  SKIP: could not create/get user {acct['username']}", "WARN")
            continue

        enrol_user(uid, acct["role_id"], acct["username"])

        token = generate_token(uid, acct["username"], acct["password"])
        if token:
            env_lines.append(f"{acct['env_key']}={token}")
        else:
            env_lines.append(f"# {acct['env_key']}=<generate manually in Moodle admin>")

        results.append({
            "username": acct["username"],
            "user_id":  uid,
            "role":     acct["role_name"],
            "token_ok": bool(token),
        })

    # ── Summary ───────────────────────────────────────────────────────────────
    elapsed = round(time.time() - start, 2)
    log("")
    log("=" * 60)
    log("  DONE — add these lines to your .env file:")
    log("=" * 60)
    log("")
    for line in env_lines:
        log(f"  {line}")
    log("")
    log(f"  Completed {len(results)} accounts in {elapsed}s")
    log(f"  Log: {LOG_FILE}")

    # Write JSON summary
    summary_path = LOG_DIR / f"pilot-accounts-{TIMESTAMP}.json"
    summary_path.write_text(json.dumps({
        "timestamp": TIMESTAMP,
        "accounts":  results,
        "env_lines": env_lines,
    }, indent=2), encoding="utf-8")

    flush_log()
    return 0


if __name__ == "__main__":
    sys.exit(main())
