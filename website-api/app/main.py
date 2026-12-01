import os
import uuid
from pathlib import Path

from dotenv import load_dotenv
from typing import Optional
from fastapi import BackgroundTasks, Cookie, FastAPI, Depends, HTTPException, Request, Response, status
from fastapi.security import HTTPAuthorizationCredentials, HTTPBearer

_bearer = HTTPBearer(auto_error=False)

# Load .env from this service's directory first, then fall back to repo root
_here = Path(__file__).resolve().parent.parent  # website-api/
load_dotenv(_here / ".env")
load_dotenv(_here.parent.parent.parent / ".env")  # repo root (caphe edu/)
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select

from .db import init_db, get_db
from .models import UniversityLead, RoleAccessLog
from .n8n_hook import fire as fire_n8n
from .notion_sync import push_lead
from .schemas import LeadIn, LeadOut
from .learning import router as learning_router
from .moodle_auth import validate_token_info, get_role_token, PILOT_ROLE_ENV

ALLOWED_ORIGINS = [
    o.strip() for o in os.getenv(
        "ALLOWED_ORIGINS",
        ",".join([
            "http://localhost:8000",
            "http://localhost:8001",
            "http://127.0.0.1:8000",
            "http://127.0.0.1:8001",
            # Learning app dev servers
            "http://localhost:5173",
            "http://localhost:5174",
            "http://localhost:5175",
            # Vercel preview + production domains
            "https://capheuniversity-ui.vercel.app",
            "https://www.capheuniversity.tech",
            "https://capheuniversity.tech",
        ]),
    ).split(",") if o.strip()
]

app = FastAPI(
    title="Caphé University Website API",
    description="Receives and stores lead form submissions from the Caphé University website.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_methods=["GET", "POST"],
    allow_headers=["Content-Type", "Authorization"],
    allow_credentials=True,
)


app.include_router(learning_router)


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/health")
def health():
    return {"status": "ok", "service": "caphe-university-website-api"}



@app.get("/auth/session")
def auth_session(
    caphe_session: Optional[str] = Cookie(default=None),
    credentials: Optional[HTTPAuthorizationCredentials] = Depends(_bearer),
):
    """Lightweight session check used by the AuthGuard on every protected route.

    Returns 200 {"active": true} if the request carries a valid session cookie
    or Bearer token; 401 otherwise.
    """
    from .moodle_auth import _get_cached

    token = None
    if credentials is not None:
        token = credentials.credentials
    elif caphe_session:
        token = caphe_session

    if not token:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="No session")

    # Accept token if it's cached (already validated) or if it's a known pilot token
    if _get_cached(token) is not None:
        return {"active": True}

    known_tokens = {get_role_token(r) for r in PILOT_ROLE_ENV if get_role_token(r)}
    if token in known_tokens:
        return {"active": True}

    raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Session expired")


@app.post("/auth/validate")
def auth_validate(body: dict):
    """Validate a Moodle user token from the LX app login flow.

    Body: {"token": "<moodle_user_token>"}
    Returns: {"valid": bool, "user": {"id", "username", "fullname"}}
              or {"valid": false, "error": "..."}
    """
    token = body.get("token", "")
    if not token:
        return {"valid": False, "error": "token is required"}
    return validate_token_info(token)


@app.post("/auth/role")
def auth_role(
    body: dict,
    request: Request,
    response: Response,
    db: Session = Depends(get_db),
):
    """Exchange a pilot role name for an authenticated session.

    Body:    {"role": "student"|"educator"|"admin"}
    Returns: {"valid": bool, "role": str, "user": {...}}

    The Moodle token is set as an HttpOnly cookie (not returned in the
    response body). One RoleAccessLog row is written per call for
    cohort visit tracking.
    """
    role = body.get("role", "").lower().strip()
    if role not in PILOT_ROLE_ENV:
        return {"valid": False, "error": f"Unknown role '{role}'. Use student, educator, or admin."}

    credential = get_role_token(role)
    if not credential:
        return {
            "valid": False,
            "error": (
                f"Role '{role}' is not configured. "
                "Run create_pilot_accounts.py and add the output to .env."
            ),
        }

    result = validate_token_info(credential)

    # Persist session credential as HttpOnly cookie so JS never touches it
    is_production = os.getenv("ENVIRONMENT", "development") == "production"
    response.set_cookie(
        key="caphe_session",
        value=credential,
        httponly=True,
        samesite="lax",
        secure=is_production,
        max_age=86400,  # 24 hours
        path="/",
    )

    # Write visit log
    client_ip = (
        request.headers.get("x-forwarded-for", "").split(",")[0].strip()
        or (request.client.host if request.client else None)
    )
    db.add(RoleAccessLog(
        role=role,
        moodle_user_id=(result.get("user", {}).get("id") if result.get("valid") else None),
        ip_address=str(client_ip)[:64] if client_ip else None,
    ))
    db.commit()

    if result.get("valid"):
        return {"valid": True, "role": role, "user": result["user"]}
    return {"valid": False, "role": role, "error": result.get("error", "Session setup failed")}


@app.get("/auth/visits")
def auth_visits(role: str | None = None, db: Session = Depends(get_db)):
    """Return visit counts per role (admin reporting endpoint).

    ?role=student  → filter to one role
    No filter      → all roles
    """
    from sqlalchemy import func
    q = db.query(RoleAccessLog.role, func.count(RoleAccessLog.id).label("visits"))
    if role:
        q = q.filter(RoleAccessLog.role == role)
    rows = q.group_by(RoleAccessLog.role).all()
    return {"visits": [{"role": r, "count": c} for r, c in rows]}


@app.post("/api/v1/leads", response_model=LeadOut, status_code=status.HTTP_201_CREATED)
def create_lead(body: LeadIn, background_tasks: BackgroundTasks, db: Session = Depends(get_db)):
    lead = UniversityLead(
        id=str(uuid.uuid4()),
        lead_type=body.lead_type,
        name=body.name,
        email=body.email,
        organization=body.organization,
        role=body.role,
        interest=body.interest,
        organization_type=body.organization_type,
        contact_consent=body.contact_consent or False,
        source_page=body.source_page,
    )
    db.add(lead)
    db.commit()
    db.refresh(lead)
    # n8n handles downstream routing (email + Notion) when configured
    background_tasks.add_task(fire_n8n, lead)
    # Direct Notion sync as fallback when n8n is not wired
    if os.getenv("NOTION_SYNC_ENABLED", "false").lower() == "true":
        background_tasks.add_task(push_lead, lead)
    return lead


@app.get("/api/v1/leads", response_model=list[LeadOut])
def list_leads(lead_type: str | None = None, db: Session = Depends(get_db)):
    """
    Local development only — do not expose without authentication.
    Optionally filter by lead_type: ?lead_type=educator_registration
    """
    q = select(UniversityLead).order_by(UniversityLead.created_at.desc())
    if lead_type:
        q = q.where(UniversityLead.lead_type == lead_type)
    return db.scalars(q).all()
