# Caphé University — Linktree Ready Format v1.0
Source of truth: services-linktree.md (Master Service Matrix) + services-gtm.md (Revenue OS)
Last aligned: 2026-11-11

---

## Linktree Profile  `linktr.ee/ZoValentine`

```
NAME:   Zo Valentine
TITLE:  Instructional Designer · Professor of Information Systems
BIO:    Caphé University — Education intelligence, curriculum development
        and institutional learning systems. Los Angeles, CA.
AVATAR: Professional headshot (consistent with LinkedIn / capheuniversity.com)
```

---

## Link Block Structure

### BLOCK 1 — Free Resources  *(lead magnets, top of funnel)*

| Order | Label | URL Slug | Source Service |
|---|---|---|---|
| 1 | California Personal Finance Explainer | `/resources/pf-explainer` | INT-01 lead asset |
| 2 | Professor Readiness Checklist | `/resources/readiness-checklist` | EDU-01 lead asset |
| 3 | 13-Topic Coverage Reference (AB 2927) | `/resources/pf-topics` | INT-01 / compliance |

**Formatting note:** Use a "🆓 Free" prefix label or Linktree section header. These should feel like access, not forms. No gate required — PDF download or landing page.

---

### BLOCK 2 — Entry Services  *(fastest path to paid engagement)*

| Order | Label | Price | URL Slug | Service ID |
|---|---|---|---|---|
| 4 | Education Intelligence Brief | $750 | `/services/intelligence-brief` | INT-01 |
| 5 | Professor Readiness Audit | $750 | `/services/professor-audit` | EDU-01 |
| 6 | Course Blueprint | $2,000 | `/services/course-blueprint` | CUR-01 |

**Formatting note:** Short label + price + 1-line outcome. Example:
> *"Professor Readiness Audit — $750 · Verify instructor preparation with a structured audit and remediation report."*

---

### BLOCK 3 — Pilot Services  *(institutional, longer sales cycle)*

| Order | Label | Price | URL Slug | Service ID |
|---|---|---|---|---|
| 7 | Curriculum Alignment Audit | $2,500 | `/services/curriculum-audit` | INT-02 |
| 8 | Instructor Workshop | $1,500 | `/services/instructor-workshop` | EDU-03 |
| 9 | Institutional Readiness Audit | $2,000 | `/services/institutional-audit` | INS-03 |

**Formatting note:** Mark as "Pilot — controlled engagement." Suppress from public Linktree until at least one delivery is documented. Surface via direct outreach instead.

---

### BLOCK 4 — Digital Learning  *(demo / prototype)*

| Order | Label | URL Slug | Notes |
|---|---|---|---|
| 10 | The First Paycheck — Financial Literacy Game | `/demo/first-paycheck` | DIG-04 prototype |
| 11 | CaphèFit IQ — Financial Wellness Challenge | `/demo/caphefit` | CaphèFit MVP |

**Formatting note:** Label as "Demo" or "Preview." Drives conversion into Package D (Complete Course Build) and DIG-04 sponsorship discussions.

---

### BLOCK 5 — Connect  *(bottom of profile)*

| Order | Label | URL |
|---|---|---|
| 12 | Book a Discovery Call | calendly.com/zovalentine *(or Acuity/Cal.com)* |
| 13 | Work With Caphé University | capheuniversity.com/work-with-us |
| 14 | LinkedIn | linkedin.com/in/zovalentine *(confirm handle)* |

---

## Service Page Design Requirements

Each service link above should land on a dedicated service page. Minimum page spec per GTM doc (services-gtm.md §2):

```
Page structure (each service):
  - Hero: Service name + 1-sentence outcome
  - Who buys this: audience + decision-maker role
  - What you get: deliverable list (from services.yaml)
  - What it costs: price range + billing model
  - How it works: 3-step process
  - What happens next: expansion path
  - CTA: "Book a Discovery Call" or "Request a Proposal"
```

**Priority order for page builds:**
1. Professor Readiness Audit (`/services/professor-audit`) — highest reality score (9/10)
2. Education Intelligence Brief (`/services/intelligence-brief`) — fastest sales cycle
3. Course Blueprint (`/services/course-blueprint`) — highest revenue entry point
4. Free resource landing pages (`/resources/*`) — required before link goes live

---

## Alignment Notes

### What services-linktree.md covers (complete)
- Full 6-division service matrix (40+ services, Divisions 01–06)
- 6 packages (A–F) with pricing and upgrade paths
- Priority audiences and buyer messaging
- 30-day revenue strategy
- Hopeful vs. reality scoring per service

### What services-gtm.md covers (complete)
- Revenue Operating System architecture (PostgreSQL + Notion + n8n)
- YAML configuration files (identity, services, audiences, packages, pricing, pipeline)
- PostgreSQL migration scripts (001–003)
- Notion workspace structure (00–08)
- n8n automation trigger registry (WF-001 through WF-010)
- 14-day implementation plan

### What is still needed to wire Linktree

| Deliverable | Owner | Status |
|---|---|---|
| Service page URLs (live or staging) | Web / services/ directory | ❌ Not built |
| Discovery call booking link | Calendly / Cal.com setup | ❌ Not set |
| Free resource PDFs (3 assets) | Curriculum engine | ⚠️ Sources exist, PDF not generated |
| Linktree profile photo | Zo Valentine | ⚠️ Check current avatar |
| Linktree section headers configured | Zo Valentine | ❌ Pending |
| Demo links tested and live | Frontend | ⚠️ CaphèFit built, First Paycheck check status |
| Pilot services hidden from public | Linktree config | ❌ Pending |

### Source of truth priority
1. **services-gtm.md** — authoritative for service definitions, YAML, schema, pricing
2. **services-linktree.md** — authoritative for packaging, messaging, funnel strategy
3. **This file** — authoritative for Linktree layout and service page design spec
4. The actual Linktree profile at linktr.ee/ZoValentine

---

## Linktree Quick-Wire Checklist

```
[ ] Update profile name to "Zo Valentine"
[ ] Set title: "Instructional Designer · Professor of Information Systems"
[ ] Update bio (see above)
[ ] Add Section: "Free Resources" (3 links — PDF or landing page)
[ ] Add Section: "Services" (3 active links: INT-01, EDU-01, CUR-01)
[ ] Add Section: "Demo" (2 links: First Paycheck, CaphèFit)
[ ] Add Section: "Connect" (booking link + LinkedIn)
[ ] Set link thumbnails (service icons, consistent style)
[ ] Hide pilot services until first delivery documented
[ ] Set UTM parameters: ?utm_source=linktree&utm_medium=social&utm_campaign=bio
[ ] Test all links from mobile
```
