"""
Headless LX — Learning API Router for CAPHE-FIN-001.

Completion is stored in local SQLite (LearnerProgress) as the primary source
of truth. Moodle is an optional best-effort sync; its per-activity completion
configuration does not need to match for the classroom to function.

Auth: learner_id is injected per request by get_current_learner (moodle_auth).
When DEMO_LEARNER_ID env var is set and no Authorization header is present,
the dependency returns that value — preserving mock/demo mode.
"""
from __future__ import annotations

import uuid
from typing import Any, Dict

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

import json

from .course_content import COURSE
from .db import get_db
from .models import (
    CapstoneSubmission,
    ExitTicketResult,
    LearnerProgress,
    PreAssessmentResult,
)
from .moodle import MoodleClient
from .moodle_auth import get_current_learner

router = APIRouter(prefix="/api/v1/learning", tags=["learning"])

# ── Moodle client (lazy singleton, optional) ──────────────────────────────────

_moodle = None


def _get_moodle() -> MoodleClient:
    global _moodle
    if _moodle is None:
        try:
            _moodle = MoodleClient()
        except Exception as exc:
            raise HTTPException(503, detail=f"Moodle unavailable: {exc}")
    return _moodle


def _sync_moodle(unit: Dict[str, Any]) -> None:
    """Best-effort Moodle sync — marks the mapped page cmid complete.
    Swallows all errors; never called on the hot path."""
    cmid = unit.get("moodle_cmid")
    if not cmid:
        return
    try:
        client = _get_moodle()
        client.mark_activity_complete(int(cmid))
    except Exception:
        pass


# ── Endpoints ─────────────────────────────────────────────────────────────────

@router.get("/courses/{slug}")
def get_course(slug: str) -> Dict[str, Any]:
    """Return the full course schema for the classroom page."""
    if slug != COURSE["slug"]:
        raise HTTPException(404, detail=f"Course not found: {slug}")

    units = [
        {k: v for k, v in unit.items() if k != "moodle_cmid"}
        for unit in COURSE["units"]
    ]
    course = {**COURSE, "units": units}

    try:
        client = _get_moodle()
        moodle_meta = client.get_course_by_shortname("CAPHE-FIN-001")
        if moodle_meta:
            course["moodle_id"] = moodle_meta["id"]
            course["moodle_fullname"] = moodle_meta.get("fullname", "")
    except Exception:
        pass

    return course


@router.get("/me/progress/{course_id}")
def get_progress(
    course_id: str,
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return learner progress from local SQLite (primary)."""
    if course_id != COURSE["id"]:
        raise HTTPException(404, detail=f"Course not found: {course_id}")

    unit_ids = [u["id"] for u in COURSE["units"]]
    rows = db.scalars(
        select(LearnerProgress).where(
            LearnerProgress.learner_id == learner_id,
            LearnerProgress.course_id == course_id,
        )
    ).all()
    completed_set = {r.unit_id for r in rows}
    completed = [uid for uid in unit_ids if uid in completed_set]

    current_idx = min(len(completed), len(unit_ids) - 1)
    return {
        "courseId": course_id,
        "completedUnits": completed,
        "currentUnitId": unit_ids[current_idx],
        "percentComplete": round(len(completed) / len(unit_ids) * 100),
    }


@router.post("/activities/{unit_id}/complete")
def complete_activity(
    unit_id: str,
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Mark a unit complete — writes to SQLite, then tries Moodle sync."""
    unit = next((u for u in COURSE["units"] if u["id"] == unit_id), None)
    if not unit:
        raise HTTPException(404, detail=f"Unit not found: {unit_id}")

    existing = db.scalars(
        select(LearnerProgress).where(
            LearnerProgress.learner_id == learner_id,
            LearnerProgress.unit_id == unit_id,
        )
    ).first()

    if not existing:
        db.add(LearnerProgress(
            id=str(uuid.uuid4()),
            learner_id=learner_id,
            course_id=COURSE["id"],
            unit_id=unit_id,
        ))
        db.commit()

    # Best-effort Moodle sync (never blocks response)
    _sync_moodle(unit)

    return {"ok": True, "unit_id": unit_id}


# ── Pre-assessment ────────────────────────────────────────────────────────────

@router.post("/me/pre-assessment/submit")
def submit_pre_assessment(
    body: Dict[str, Any],
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Record the learner's baseline pre-assessment score."""
    course_id = body.get("course_id", "")
    score = int(body.get("score", 0))
    total = int(body.get("total", 0))

    if course_id != COURSE["id"]:
        raise HTTPException(404, detail=f"Course not found: {course_id}")

    existing = db.scalars(
        select(PreAssessmentResult).where(
            PreAssessmentResult.learner_id == learner_id,
            PreAssessmentResult.course_id == course_id,
        )
    ).first()

    if existing:
        existing.score = score
        existing.total = total
    else:
        db.add(PreAssessmentResult(
            id=str(uuid.uuid4()),
            learner_id=learner_id,
            course_id=course_id,
            score=score,
            total=total,
        ))
    db.commit()
    return {"ok": True, "score": score, "total": total}


@router.get("/me/pre-assessment/{course_id}")
def get_pre_assessment(
    course_id: str,
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return whether the pre-assessment has been completed."""
    row = db.scalars(
        select(PreAssessmentResult).where(
            PreAssessmentResult.learner_id == learner_id,
            PreAssessmentResult.course_id == course_id,
        )
    ).first()
    if row:
        return {"completed": True, "score": row.score, "total": row.total}
    return {"completed": False}


# ── Exit tickets ──────────────────────────────────────────────────────────────

@router.post("/activities/{unit_id}/exit-ticket")
def submit_exit_ticket(
    unit_id: str,
    body: Dict[str, Any],
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Record exit-ticket score for a unit."""
    unit = next((u for u in COURSE["units"] if u["id"] == unit_id), None)
    if not unit:
        raise HTTPException(404, detail=f"Unit not found: {unit_id}")

    score = int(body.get("score", 0))
    total = int(body.get("total", 0))

    existing = db.scalars(
        select(ExitTicketResult).where(
            ExitTicketResult.learner_id == learner_id,
            ExitTicketResult.unit_id == unit_id,
        )
    ).first()

    if existing:
        existing.score = score
        existing.total = total
    else:
        db.add(ExitTicketResult(
            id=str(uuid.uuid4()),
            learner_id=learner_id,
            course_id=COURSE["id"],
            unit_id=unit_id,
            score=score,
            total=total,
        ))
    db.commit()
    return {"ok": True, "unit_id": unit_id, "score": score, "total": total}


# ── Capstone ──────────────────────────────────────────────────────────────────

@router.post("/me/capstone/submit")
def submit_capstone(
    body: Dict[str, Any],
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Store a learner's 1-Year Budget Plan capstone submission."""
    course_id = body.get("course_id", "")
    if course_id != COURSE["id"]:
        raise HTTPException(404, detail=f"Course not found: {course_id}")

    monthly_income = int(round(float(body.get("monthly_income", 0)) * 100))
    budget: Dict[str, Any] = body.get("budget", {})
    # Store budget values as cents
    budget_cents = {k: int(round(float(v) * 100)) for k, v in budget.items()}

    existing = db.scalars(
        select(CapstoneSubmission).where(
            CapstoneSubmission.learner_id == learner_id,
            CapstoneSubmission.course_id == course_id,
        )
    ).first()

    if existing:
        existing.monthly_income_cents = monthly_income
        existing.budget_json = json.dumps(budget_cents)
    else:
        db.add(CapstoneSubmission(
            id=str(uuid.uuid4()),
            learner_id=learner_id,
            course_id=course_id,
            monthly_income_cents=monthly_income,
            budget_json=json.dumps(budget_cents),
        ))
    db.commit()
    return {"ok": True}


@router.get("/me/capstone/{course_id}")
def get_capstone(
    course_id: str,
    learner_id: str = Depends(get_current_learner),
    db: Session = Depends(get_db),
) -> Dict[str, Any]:
    """Return whether the capstone has been submitted."""
    row = db.scalars(
        select(CapstoneSubmission).where(
            CapstoneSubmission.learner_id == learner_id,
            CapstoneSubmission.course_id == course_id,
        )
    ).first()
    if row:
        return {
            "completed": True,
            "monthly_income": row.monthly_income_cents / 100,
            "budget": {
                k: v / 100 for k, v in json.loads(row.budget_json).items()
            },
        }
    return {"completed": False}
