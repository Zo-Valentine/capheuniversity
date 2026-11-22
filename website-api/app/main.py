import os
import uuid
from pathlib import Path

from dotenv import load_dotenv
from fastapi import BackgroundTasks, FastAPI, Depends, HTTPException, status

# Load .env from this service's directory first, then fall back to repo root
_here = Path(__file__).resolve().parent.parent  # website-api/
load_dotenv(_here / ".env")
load_dotenv(_here.parent.parent.parent / ".env")  # repo root (caphe edu/)
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from sqlalchemy import select

from .db import init_db, get_db
from .models import UniversityLead
from .n8n_hook import fire as fire_n8n
from .notion_sync import push_lead
from .schemas import LeadIn, LeadOut

ALLOWED_ORIGINS = [
    o.strip() for o in os.getenv(
        "ALLOWED_ORIGINS",
        ",".join([
            "http://localhost:8000",
            "http://localhost:8001",
            "http://127.0.0.1:8000",
            "http://127.0.0.1:8001",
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
    allow_headers=["Content-Type"],
)


@app.on_event("startup")
def on_startup():
    init_db()


@app.get("/health")
def health():
    return {"status": "ok", "service": "caphe-university-website-api"}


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
