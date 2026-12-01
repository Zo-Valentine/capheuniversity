#!/usr/bin/env python3
"""
Caphè University — environment variable pre-flight check.
Usage: python3 tutorials/check_env.py
Exits 0 if all vars are set, 1 if any are missing.
"""
import os
import sys
from pathlib import Path

# ── Load .env files ──────────────────────────────────────────────────────────
HERE = Path(__file__).resolve()
REPO = HERE.parents[5]           # caphe edu/
LX_APP = HERE.parents[1] / "apps" / "learning"

try:
    from dotenv import load_dotenv
    load_dotenv(REPO / ".env")
    load_dotenv(LX_APP / ".env")
except ImportError:
    # dotenv not available — read manually
    for env_file in [REPO / ".env", LX_APP / ".env"]:
        if env_file.exists():
            for line in env_file.read_text().splitlines():
                line = line.strip()
                if line and not line.startswith("#") and "=" in line:
                    k, _, v = line.partition("=")
                    os.environ.setdefault(k.strip(), v.strip().strip('"').strip("'"))

# ── Variables to check ───────────────────────────────────────────────────────
CHECKS = [
    # (env_var_name,     is_secret,  description)
    ("MOODLE_URL",         False, "Moodle base URL"),
    ("MOODLE_TOKEN",       True,  "Moodle admin webservice token"),
    ("ROLE_TOKEN_STUDENT", True,  "Pilot student Moodle token"),
    ("ROLE_TOKEN_EDUCATOR",True,  "Pilot educator Moodle token"),
    ("ROLE_TOKEN_ADMIN",   True,  "Pilot admin Moodle token"),
    ("VITE_API_BASE",      False, "LX → API base URL"),
    ("VITE_USE_MOCK",      False, "Mock mode toggle (should be 'false' for auth test)"),
]

# ── Run checks ───────────────────────────────────────────────────────────────
print("\nCaphè University — env check\n" + "─" * 40)
failures = []

for var, secret, desc in CHECKS:
    val = os.environ.get(var)
    if val:
        display = "SET (value hidden)" if secret else val
        print(f"  ✓  {var:<26}  {display}")
    else:
        print(f"  ✗  {var:<26}  MISSING  ← {desc}")
        failures.append(var)

print("─" * 40)

if failures:
    print(f"\n  {len(failures)} variable(s) missing.")
    print("  Add them to: caphe edu/.env  or lx/apps/learning/.env\n")
    sys.exit(1)
else:
    print(f"\n  All {len(CHECKS)} checks passed.\n")

# ── Bonus: warn if VITE_USE_MOCK=true (auth won't be tested) ─────────────────
if os.environ.get("VITE_USE_MOCK", "true").lower() != "false":
    print("  NOTE: VITE_USE_MOCK is not 'false' — login auth is bypassed in dev mode.")
    print("        Set VITE_USE_MOCK=false in lx/apps/learning/.env to test real auth.\n")
