"""FastAPI dependency: validate a Moodle user token, return learner_id and role.

Role resolution uses Moodle's enrolled-users API to check the token holder's
role in CAPHE-FIN-001. Role IDs:
  student          = 5
  educator         = 3 (editing teacher) or 4 (non-editing teacher)
  admin/manager    = 1

Pilot shared tokens come from env vars ROLE_TOKEN_STUDENT, ROLE_TOKEN_EDUCATOR,
ROLE_TOKEN_ADMIN — issued by create_pilot_accounts.py and stored in .env.

Usage in an endpoint::

    from .moodle_auth import get_current_learner

    @router.get("/me/progress/{course_id}")
    def get_progress(
        course_id: str,
        learner_id: str = Depends(get_current_learner),
        db: Session = Depends(get_db),
    ):
        ...

Token source (clients):
  Authorization: Bearer <moodle_user_token>

The token is validated against Moodle core_webservice_get_site_info.
Result is cached for TOKEN_CACHE_TTL seconds to avoid hammering Moodle on
every request within an active session.

VITE_USE_MOCK / DEMO_LEARNER_ID fallback:
  When DEMO_LEARNER_ID env var is set (and no Authorization header arrives),
  the dependency returns that value unchanged — preserving the existing
  demo/mock mode without code changes in the endpoints.
"""
# ruff: noqa: E501
from __future__ import annotations

import os
import time
from typing import Dict, Optional, Tuple

from fastapi import Cookie, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

from .moodle import MoodleClient, MoodleError

# ── Cache ──────────────────────────────────────────────────────────────────────
# Simple in-process dict: {token: (learner_id, expires_at)}
# Sufficient for single-process dev/MVP. Replace with Redis for multi-worker.
TOKEN_CACHE_TTL: int = int(os.getenv("MOODLE_TOKEN_CACHE_TTL", "300"))  # 5 min
_cache: Dict[str, Tuple[str, float]] = {}

# ── Bearer scheme (auto_error=False so we can fall back to demo mode) ──────────
_bearer = HTTPBearer(auto_error=False)

DEMO_LEARNER_ID: str = os.getenv("DEMO_LEARNER_ID", "")


def _get_cached(token: str) -> Optional[str]:
    entry = _cache.get(token)
    if entry and time.monotonic() < entry[1]:
        return entry[0]
    if entry:
        del _cache[token]
    return None


def _set_cached(token: str, learner_id: str) -> None:
    _cache[token] = (learner_id, time.monotonic() + TOKEN_CACHE_TTL)


def get_current_learner(
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(_bearer),
    caphe_session: Optional[str] = Cookie(default=None),
) -> str:
    """Return the learner_id string for the current request.

    - If Authorization: Bearer <token> is present → validate against Moodle,
      cache result, return str(moodle_userid).
    - If no header and DEMO_LEARNER_ID is set → return that (demo/mock mode).
    - Otherwise → 401.
    """
    # Resolve token: Bearer header > HttpOnly session cookie > demo fallback
    if credentials is not None:
        token = credentials.credentials
    elif caphe_session:
        token = caphe_session
    elif DEMO_LEARNER_ID:
        return DEMO_LEARNER_ID
    else:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Authorization required",
            headers={"WWW-Authenticate": "Bearer"},
        )


    # Check cache first
    cached = _get_cached(token)
    if cached is not None:
        return cached

    # Validate with Moodle
    try:
        client = MoodleClient()
        info = client.validate_token(token)
    except MoodleError as exc:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=f"Invalid Moodle token: {exc}",
            headers={"WWW-Authenticate": "Bearer"},
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
            detail=f"Moodle unavailable: {exc}",
        )

    learner_id = str(info["userid"])
    _set_cached(token, learner_id)
    return learner_id


def validate_token_info(token: str) -> Dict:
    """Validate a token and return full user metadata (for /auth/validate).

    Returns {valid, user: {id, username, fullname}} on success.
    Does NOT raise — returns {valid: false, error: ...} on failure.
    """
    try:
        client = MoodleClient()
        info = client.validate_token(token)
        return {
            "valid": True,
            "user": {
                "id": info["userid"],
                "username": info["username"],
                "fullname": info["fullname"],
            },
        }
    except (MoodleError, Exception) as exc:
        return {"valid": False, "error": str(exc)}


# ── Pilot role tokens ──────────────────────────────────────────────────────────
# Stored in .env — set by create_pilot_accounts.py output.
# Maps the public role name → env var name.
PILOT_ROLE_ENV: Dict[str, str] = {
    "student":  "ROLE_TOKEN_STUDENT",
    "educator": "ROLE_TOKEN_EDUCATOR",
    "admin":    "ROLE_TOKEN_ADMIN",
}

CAPHE_FIN_001_COURSE_ID = 7
_EDUCATOR_ROLE_IDS = {3, 4}   # editing teacher, non-editing teacher
_MANAGER_ROLE_IDS  = {1}


def _role_from_moodle_roles(role_ids: list[int]) -> str:
    """Map a list of Moodle role IDs to our role name."""
    ids = set(role_ids)
    if ids & _MANAGER_ROLE_IDS:
        return "admin"
    if ids & _EDUCATOR_ROLE_IDS:
        return "educator"
    return "student"


def get_role_token(role: str) -> Optional[str]:
    """Return the pre-issued Moodle token for a pilot role from env."""
    env_key = PILOT_ROLE_ENV.get(role)
    if not env_key:
        return None
    return os.getenv(env_key)


def get_current_role(token: str) -> str:
    """Determine the role of a token holder via Moodle enrollment check.

    Calls core_enrol_get_enrolled_users on CAPHE-FIN-001 and finds the
    caller's role assignment. Falls back to 'student' on any error.
    """
    cached = _get_cached(token)
    if cached is None:
        return "student"

    # cached holds learner_id = str(moodle_userid)
    user_id = int(cached)
    try:
        client = MoodleClient()
        users = client._call(
            "core_enrol_get_enrolled_users",
            courseid=CAPHE_FIN_001_COURSE_ID,
            **{"options[0][name]": "userids", "options[0][value]": user_id},
        )
        for u in (users or []):
            if u.get("id") == user_id:
                role_ids = [r["roleid"] for r in u.get("roles", [])]
                return _role_from_moodle_roles(role_ids)
    except Exception:
        pass
    return "student"
