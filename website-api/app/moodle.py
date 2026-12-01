"""
Minimal Moodle REST client for the learning API.

Standalone adapter using httpx (already in venv) so it doesn't pull in
the full shared integrations package (which needs optional deps like apify_client).
Reads MOODLE_URL and MOODLE_TOKEN from the environment via dotenv.
"""
from __future__ import annotations

import os
from pathlib import Path
from typing import Any, Dict, List, Optional

import httpx
from dotenv import load_dotenv

# Load .env — same resolution as main.py
_here = Path(__file__).resolve().parent.parent  # website-api/
load_dotenv(_here / ".env")
load_dotenv(_here.parent.parent.parent / ".env")  # repo root (caphe edu/)


class MoodleError(Exception):
    pass


class MoodleClient:
    def __init__(self, url: Optional[str] = None, token: Optional[str] = None):
        base = (url or os.environ.get("MOODLE_URL", "")).rstrip("/")
        if not base:
            raise RuntimeError("MOODLE_URL is not set")
        self.endpoint = f"{base}/webservice/rest/server.php"
        self.token = token or os.environ.get("MOODLE_TOKEN", "")
        if not self.token:
            raise RuntimeError("MOODLE_TOKEN is not set")

    def _call(self, function: str, **params: Any) -> Any:
        payload: Dict[str, Any] = {
            "wstoken": self.token,
            "moodlewsrestformat": "json",
            "wsfunction": function,
            **params,
        }
        resp = httpx.post(self.endpoint, data=payload, timeout=30, follow_redirects=True)
        resp.raise_for_status()
        body = resp.json()
        if isinstance(body, dict) and body.get("exception"):
            raise MoodleError(
                f"[{body.get('errorcode')}] {body.get('message')} "
                f"— {body.get('debuginfo', '')}"
            )
        return body

    def site_info(self) -> Dict:
        return self._call("core_webservice_get_site_info")

    def get_course_by_shortname(self, shortname: str) -> Optional[Dict]:
        result = self._call(
            "core_course_get_courses_by_field",
            field="shortname",
            value=shortname,
        )
        courses = result.get("courses", [])
        return courses[0] if courses else None

    def get_course_contents(self, course_id: int) -> List[Dict]:
        return self._call("core_course_get_contents", courseid=course_id)

    def get_user_by_username(self, username: str) -> Optional[Dict]:
        result = self._call(
            "core_user_get_users",
            **{"criteria[0][key]": "username", "criteria[0][value]": username},
        )
        users = result.get("users", [])
        return users[0] if users else None

    def get_completion_status(self, course_id: int, user_id: int) -> Dict:
        return self._call(
            "core_completion_get_activities_completion_status",
            courseid=course_id,
            userid=user_id,
        )

    def mark_activity_complete(self, cmid: int, completed: int = 1) -> Any:
        return self._call(
            "core_completion_update_activity_completion_status_manually",
            cmid=cmid,
            completed=completed,
        )

    def validate_token(self, token: str) -> Dict:
        """Validate a user-supplied Moodle token and return user metadata.

        Calls core_webservice_get_site_info with the given token (not the
        service token). Returns {userid, username, fullname} on success,
        raises MoodleError on invalid or expired token.
        """
        payload: Dict[str, Any] = {
            "wstoken": token,
            "moodlewsrestformat": "json",
            "wsfunction": "core_webservice_get_site_info",
        }
        resp = httpx.post(self.endpoint, data=payload, timeout=15, follow_redirects=True)
        resp.raise_for_status()
        body = resp.json()
        if isinstance(body, dict) and body.get("exception"):
            raise MoodleError(
                f"[{body.get('errorcode')}] {body.get('message')}"
            )
        return {
            "userid": body.get("userid"),
            "username": body.get("username"),
            "fullname": body.get("fullname"),
        }
