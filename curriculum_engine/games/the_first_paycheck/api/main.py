"""
Caphè University — The First Paycheck: Game Session API (MVP stub)
FastAPI backend for game session persistence and score validation.

Endpoints:
  POST /sessions            Start a new game session
  POST /sessions/{id}/events  Record a game event
  POST /sessions/{id}/complete  Complete session, persist score
  GET  /sessions/{id}/result    Retrieve learning evidence record

MVP: runs in-memory / SQLite. For production: PostgreSQL + auth.
"""

from __future__ import annotations

import uuid
from datetime import datetime
from typing import Any

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="Caphè University Game Session API",
    version="0.1.0",
    description="Game session management for The First Paycheck (MVP)",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type"],
)

# ── In-memory store (replace with PostgreSQL for production) ──────────────────
_sessions: dict[str, dict[str, Any]] = {}


# ── Schemas ───────────────────────────────────────────────────────────────────

class StartSessionRequest(BaseModel):
    game_id: str = "first_paycheck"
    version: str = "0.1.0"
    # Pseudonymous learner identifier — no PII stored here
    learner_token: str | None = None


class GameEvent(BaseModel):
    event_type: str            # e.g. "budget_allocation_changed"
    scenario_id: str
    event_data: dict[str, Any]
    event_timestamp: str       # ISO 8601


class CompleteSessionRequest(BaseModel):
    score: dict[str, Any]       # SessionScore from ScoreEngine
    budget_result: dict[str, Any]


class SessionResult(BaseModel):
    session_id: str
    game_id: str
    started_at: str
    completed_at: str | None
    events_count: int
    score: dict[str, Any] | None
    budget_result: dict[str, Any] | None


# ── Routes ────────────────────────────────────────────────────────────────────

@app.post("/sessions", status_code=201)
def start_session(req: StartSessionRequest) -> dict[str, str]:
    session_id = str(uuid.uuid4())
    _sessions[session_id] = {
        "session_id":   session_id,
        "game_id":      req.game_id,
        "version":      req.version,
        "learner_token": req.learner_token,
        "started_at":   datetime.utcnow().isoformat() + "Z",
        "completed_at": None,
        "events":       [],
        "score":        None,
        "budget_result": None,
    }
    return {"session_id": session_id}


@app.post("/sessions/{session_id}/events", status_code=201)
def record_event(session_id: str, event: GameEvent) -> dict[str, str]:
    if session_id not in _sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    if _sessions[session_id]["completed_at"]:
        raise HTTPException(status_code=409, detail="Session already completed")
    _sessions[session_id]["events"].append(event.model_dump())
    return {"status": "recorded"}


@app.post("/sessions/{session_id}/complete")
def complete_session(session_id: str, req: CompleteSessionRequest) -> dict[str, str]:
    if session_id not in _sessions:
        raise HTTPException(status_code=404, detail="Session not found")
    # Server-side validation placeholder: verify score dimensions are within bounds
    for dim in req.score.get("dimensions", {}).values():
        if dim.get("earned", 0) > dim.get("max", 3):
            raise HTTPException(status_code=400, detail="Score exceeds maximum — rejected")
    _sessions[session_id]["completed_at"] = datetime.utcnow().isoformat() + "Z"
    _sessions[session_id]["score"]  = req.score
    _sessions[session_id]["budget_result"] = req.budget_result
    return {"status": "completed", "session_id": session_id}


@app.get("/sessions/{session_id}/result")
def get_result(session_id: str) -> SessionResult:
    s = _sessions.get(session_id)
    if not s:
        raise HTTPException(status_code=404, detail="Session not found")
    return SessionResult(
        session_id=s["session_id"],
        game_id=s["game_id"],
        started_at=s["started_at"],
        completed_at=s["completed_at"],
        events_count=len(s["events"]),
        score=s["score"],
        budget_result=s["budget_result"],
    )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "caphe-game-api", "version": "0.1.0"}
