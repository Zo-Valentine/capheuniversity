Yes. I can generate the complete HTML, CSS, and JavaScript directly in the conversation without data analysis.

I recommend building it as a multi-page static website, with shared components and mock data, so it can later connect to FastAPI, PostgreSQL, and Moodle without rebuilding the interface.

## Proposed project structure

```
caphe-university/
│
├── index.html
├── intelligence.html
├── reports.html
├── report-detail.html
├── courses.html
├── course-detail.html
├── institutions.html
├── partners.html
├── roadmap.html
├── about.html
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── js/
│   │   ├── app.js
│   │   ├── reports.js
│   │   └── mock-data.js
│   └── images/
│
├── data/
│   ├── reports.json
│   ├── courses.json
│   └── roadmap.json
│
└── README.md
```

## Implementation sequence

| Build | Pages/components        | Functionality                                  |
| ----- | ----------------------- | ---------------------------------------------- |
| 1     | Homepage                | Navigation, positioning, featured intelligence |
| 2     | Intelligence hub        | Search, policy categories, source references   |
| 3     | Report library          | Filters, report previews, PDF/print            |
| 4     | Course library          | Course cards, blueprint details                |
| 5     | Institutional workspace | Review and implementation previews             |
| 6     | Partner workspace       | Mock sponsor dashboard                         |
| 7     | Roadmap                 | Phase status and product architecture          |

## Technology decisions

- HTML5 for page structure.
- CSS3 for the shared design system.
- Vanilla JavaScript for the first interactive components.
- JSON for mock records.
- Browser print-to-PDF for report previews.
- Later: React, FastAPI, PostgreSQL, object storage, n8n, and Moodle integration.

## Important distinction

The first HTML release can be functional without a backend:

- Navigation works.
- Report search and filtering work.
- Course cards open detail pages.
- Report previews can print to PDF.
- Mock dashboards display sample data.
- Coming-soon modules are visibly differentiated.

It will not yet have user accounts, persistent data, live policy monitoring, server-side PDF generation, or Moodle integration.

I can write the actual source code here, file by file. I recommend beginning with `index.html`, `assets/css/styles.css`, and `assets/js/app.js`, then extending the same design system across the remaining pages.


## user interface
# Caphé University — Website source code, v0.1

We’ll build the website as a modular static application. The first implementation establishes the visual identity, shared navigation, responsive layout, reusable status indicators, and homepage interactions. Subsequent pages will use the same CSS and JavaScript rather than introducing separate designs.

Design direction

- Deep forest green, warm ivory, muted lime, and restrained gold.
- Institutional credibility combined with a modern education technology interface.
- Editorial typography, generous spacing, and dashboard-style information panels.
- Clear distinctions between Active, Preview, and Coming Soon.
- California Education Intelligence as the primary product and entry point.

## 1. Project structure

Create this directory structure:

```
caphe-university/
├── index.html
├── intelligence.html
├── reports.html
├── report-detail.html
├── courses.html
├── course-detail.html
├── institutions.html
├── partners.html
├── roadmap.html
├── about.html
│
└── assets/
    ├── css/
    │   └── styles.css
    └── js/
        ├── app.js
        └── mock-data.js
```

The first three files below establish the foundation.

## 2. `index.html`

This is the public-facing homepage. It introduces the platform, makes California policy intelligence the hot feature, previews the larger product ecosystem, and gives investors a visible picture of the product roadmap.

```
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Caphé University connects education policy, curriculum intelligence, and institutional learning implementation.">
  <meta name="theme-color" content="#123c32">
  <title>Caphé University | Education Intelligence & Learning Systems</title>

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" rel="stylesheet">

  <link rel="stylesheet" href="assets/css/styles.css">
  <script src="assets/js/mock-data.js" defer></script>
  <script src="assets/js/app.js" defer></script>
</head>

<body>
  <div class="announcement-bar">
    <div class="container announcement-inner">
      <span class="announcement-dot"></span>
      <span>California Personal Finance Education Intelligence</span>
      <a href="intelligence.html">Explore the intelligence hub <span aria-hidden="true">→</span></a>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-container">
      <a class="brand" href="index.html" aria-label="Caphé University home">
        <span class="brand-mark">C</span>
        <span class="brand-copy">
          <strong>CAPHÉ</strong>
          <small>UNIVERSITY</small>
        </span>
      </a>

      <button class="mobile-menu-toggle" aria-label="Toggle navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="intelligence.html">Intelligence</a>
        <a href="reports.html">Reports</a>
        <a href="courses.html">Courses</a>
        <a href="institutions.html">Institutions</a>
        <a href="partners.html">Partners</a>
      </nav>

      <div class="nav-actions">
        <a class="nav-login" href="institutions.html">Workspace</a>
        <a class="button button-dark button-small" href="intelligence.html">Explore platform <span>→</span></a>
      </div>
    </div>
  </header>

  <main>
    <!-- HERO -->
    <section class="hero-section">
      <div class="container hero-grid">
        <div class="hero-content">
          <div class="eyebrow">
            <span class="eyebrow-line"></span>
            EDUCATION INTELLIGENCE. INSTITUTIONAL ACTION.
          </div>

          <h1>
            Turn education requirements into
            <span class="highlight-text">actionable learning.</span>
          </h1>

          <p class="hero-description">
            Caphé University connects education policy, curriculum development,
            institutional implementation, and workforce learning in one
            coordinated ecosystem.
          </p>

          <div class="hero-actions">
            <a href="intelligence.html" class="button button-primary">
              Explore California Intelligence <span>→</span>
            </a>
            <a href="roadmap.html" class="button button-outline">
              Explore the platform
            </a>
          </div>

          <div class="hero-proof">
            <div class="proof-avatars" aria-hidden="true">
              <span>C</span><span>E</span><span>I</span>
            </div>
            <p><strong>Built for institutions.</strong><br>Designed for educators, learners, and partners.</p>
          </div>
        </div>

        <div class="hero-visual">
          <div class="visual-topline">
            <span>CALIFORNIA EDUCATION INTELLIGENCE</span>
            <span class="status status-active"><i></i> ACTIVE</span>
          </div>

          <div class="intelligence-panel">
            <div class="panel-heading">
              <div>
                <span class="panel-kicker">POLICY BRIEF / 2026</span>
                <h2>Personal Finance Education</h2>
              </div>
              <div class="panel-icon">↗</div>
            </div>

            <p class="panel-description">
              A practical view of California's personal finance course
              requirement and the institutional work ahead.
            </p>

            <div class="stat-grid">
              <div class="stat-card">
                <strong>13</strong>
                <span>Statutory topic areas</span>
              </div>
              <div class="stat-card">
                <strong>27–28</strong>
                <span>Course offering begins</span>
              </div>
              <div class="stat-card">
                <strong>2030–31</strong>
                <span>Graduation requirement begins</span>
              </div>
            </div>

            <div class="panel-progress">
              <div class="progress-label">
                <span>Institutional preparation framework</span>
                <strong>01 / 04</strong>
              </div>
              <div class="progress-track"><span></span></div>
              <div class="progress-caption">
                <span>Understand the requirement</span>
                <span>Build implementation plan</span>
              </div>
            </div>

            <a href="report-detail.html" class="panel-link">
              View intelligence brief <span>→</span>
            </a>
          </div>

          <div class="floating-note">
            <span class="floating-note-icon">✓</span>
            <div>
              <strong>From policy to practice</strong>
              <small>Research · Curriculum · Implementation</small>
            </div>
          </div>
        </div>
      </div>

      <div class="hero-bottom container">
        <span>AN INSTITUTIONAL LEARNING SYSTEM</span>
        <span class="hero-bottom-line"></span>
        <span>POLICY → CURRICULUM → DELIVERY → INSIGHT</span>
      </div>
    </section>

    <!-- VALUE PROPOSITION -->
    <section class="section intro-section">
      <div class="container intro-grid">
        <div>
          <span class="section-label">THE CAPHÉ MODEL</span>
          <h2 class="section-heading">
            The missing connection between
            <span class="serif-accent">what is required</span>
            and what gets delivered.
          </h2>
        </div>

        <div class="intro-copy">
          <p>
            Institutions operate across disconnected systems: policy guidance,
            curriculum resources, educator workflows, learning platforms, and
            external funding partners.
          </p>
          <p>
            Caphé creates a connective layer that organizes these resources
            into an actionable institutional learning process.
          </p>
          <a href="about.html" class="text-link">Understand our approach <span>→</span></a>
        </div>
      </div>
    </section>

    <!-- FEATURED PRODUCT -->
    <section class="section intelligence-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-label">THE FIRST ACTIVE PRODUCT</span>
            <h2 class="section-heading">California Education Intelligence</h2>
            <p class="section-subheading">
              A structured starting point for understanding requirements,
              preparing institutions, and producing useful implementation assets.
            </p>
          </div>
          <a href="intelligence.html" class="button button-outline">Open intelligence hub <span>→</span></a>
        </div>

        <div class="feature-grid">
          <article class="feature-card feature-card-main">
            <div class="feature-card-top">
              <span class="status status-active"><i></i> ACTIVE</span>
              <span class="feature-index">01 / POLICY</span>
            </div>
            <div class="feature-symbol symbol-dark">⌘</div>
            <h3>Understand the requirement.</h3>
            <p>
              Explore statutory topics, state guidance, implementation
              considerations, and source references in one organized view.
            </p>
            <a href="intelligence.html" class="card-link">Explore policy intelligence <span>→</span></a>
          </article>

          <article class="feature-card">
            <div class="feature-card-top">
              <span class="status status-preview"><i></i> PREVIEW</span>
              <span class="feature-index">02 / REPORTS</span>
            </div>
            <div class="feature-symbol symbol-lime">▤</div>
            <h3>Turn research into reports.</h3>
            <p>
              Access institutional briefs, readiness checklists, topic matrices,
              and printable implementation resources.
            </p>
            <a href="reports.html" class="card-link">Explore report library <span>→</span></a>
          </article>

          <article class="feature-card">
            <div class="feature-card-top">
              <span class="status status-preview"><i></i> PREVIEW</span>
              <span class="feature-index">03 / CURRICULUM</span>
            </div>
            <div class="feature-symbol symbol-gold">▦</div>
            <h3>Connect standards to learning.</h3>
            <p>
              Preview course blueprints, instructional resources, alignment
              matrices, and educator-facing materials.
            </p>
            <a href="courses.html" class="card-link">Explore curriculum <span>→</span></a>
          </article>
        </div>
      </div>
    </section>

    <!-- HOW IT WORKS -->
    <section class="section process-section">
      <div class="container">
        <div class="process-heading">
          <span class="section-label">THE OPERATING MODEL</span>
          <h2 class="section-heading">One connected system.<br><span class="serif-accent">Four coordinated stages.</span></h2>
        </div>

        <div class="process-grid">
          <article class="process-step">
            <span class="step-number">01</span>
            <div class="step-line"></div>
            <h3>Intelligence</h3>
            <p>Organize authoritative guidance, requirements, and institutional context.</p>
            <span class="step-tag">RESEARCH & SOURCES</span>
          </article>

          <article class="process-step">
            <span class="step-number">02</span>
            <div class="step-line"></div>
            <h3>Curriculum</h3>
            <p>Translate requirements into structured courses, objectives, and resources.</p>
            <span class="step-tag">DESIGN & ALIGNMENT</span>
          </article>

          <article class="process-step">
            <span class="step-number">03</span>
            <div class="step-line"></div>
            <h3>Implementation</h3>
            <p>Support educators and institutions through review, deployment, and delivery.</p>
            <span class="step-tag">WORKFLOWS & DELIVERY</span>
          </article>

          <article class="process-step">
            <span class="step-number">04</span>
            <div class="step-line"></div>
            <h3>Program insight</h3>
            <p>Give partners privacy-conscious visibility into reach and program outcomes.</p>
            <span class="step-tag">REPORTING & LEARNING</span>
          </article>
        </div>
      </div>
    </section>

    <!-- ECOSYSTEM -->
    <section class="section ecosystem-section">
      <div class="container">
        <div class="section-header">
          <div>
            <span class="section-label">THE BROADER PLATFORM</span>
            <h2 class="section-heading">A full institutional ecosystem.</h2>
            <p class="section-subheading">
              The product roadmap extends beyond policy research into curriculum
              operations, institutional collaboration, and partner intelligence.
            </p>
          </div>
        </div>

        <div class="ecosystem-grid">
          <a href="institutions.html" class="ecosystem-card">
            <span class="ecosystem-number">01</span>
            <span class="ecosystem-icon">⌂</span>
            <h3>Institutional workspace</h3>
            <p>Readiness, local review, implementation planning, and educator workflows.</p>
            <span class="status status-coming"><i></i> COMING SOON</span>
          </a>

          <a href="courses.html" class="ecosystem-card">
            <span class="ecosystem-number">02</span>
            <span class="ecosystem-icon">▤</span>
            <h3>Curriculum studio</h3>
            <p>Course blueprints, standards mapping, instructional design, and versioning.</p>
            <span class="status status-preview"><i></i> PREVIEW</span>
          </a>

          <a href="partners.html" class="ecosystem-card">
            <span class="ecosystem-number">03</span>
            <span class="ecosystem-icon">◎</span>
            <h3>Partner intelligence</h3>
            <p>Program design, aggregate reporting, and sponsor collaboration.</p>
            <span class="status status-preview"><i></i> PREVIEW</span>
          </a>

          <a href="roadmap.html" class="ecosystem-card">
            <span class="ecosystem-number">04</span>
            <span class="ecosystem-icon">⌁</span>
            <h3>Expansion architecture</h3>
            <p>Additional jurisdictions, course areas, and reusable institutional workflows.</p>
            <span class="status status-coming"><i></i> PLANNED</span>
          </a>
        </div>
      </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
      <div class="container cta-inner">
        <div>
          <span class="section-label section-label-light">START WITH THE REQUIREMENT</span>
          <h2>Make the next institutional decision an informed one.</h2>
          <p>Explore California's personal finance education landscape and the resources being assembled around it.</p>
        </div>
        <a href="intelligence.html" class="button button-light">Explore the intelligence hub <span>→</span></a>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <a class="brand brand-footer" href="index.html">
          <span class="brand-mark">C</span>
          <span class="brand-copy">
            <strong>CAPHÉ</strong>
            <small>UNIVERSITY</small>
          </span>
        </a>
        <p>Connecting education intelligence, curriculum, and institutional learning systems.</p>
      </div>

      <div class="footer-column">
        <strong>Explore</strong>
        <a href="intelligence.html">Intelligence</a>
        <a href="reports.html">Reports</a>
        <a href="courses.html">Courses</a>
      </div>

      <div class="footer-column">
        <strong>Platform</strong>
        <a href="institutions.html">Institutions</a>
        <a href="partners.html">Partners</a>
        <a href="roadmap.html">Roadmap</a>
      </div>

      <div class="footer-column">
        <strong>Company</strong>
        <a href="about.html">About Caphé</a>
        <a href="mailto:info@capheuniversity.com">Contact</a>
      </div>
    </div>

    <div class="container footer-bottom">
      <span>© <span data-current-year>2026</span> Caphé University. All rights reserved.</span>
      <span>Independent education intelligence and learning infrastructure.</span>
    </div>
  </footer>
</body>
</html>
```

## 3. `assets/css/styles.css`

This is the shared design system. All future pages should use these tokens, components, and layout conventions.

```
/* =========================================================
   CAPHÉ UNIVERSITY — DESIGN SYSTEM
   Version 0.1
   ========================================================= */

/* 1. DESIGN TOKENS */
:root {
  --forest-950: #102e27;
  --forest-900: #123c32;
  --forest-800: #194c3f;
  --forest-700: #286451;

  --ivory-50: #fcfbf7;
  --ivory-100: #f5f3eb;
  --ivory-200: #ebe8dc;

  --lime-300: #d5e69a;
  --lime-400: #c6dc7d;

  --gold-300: #e8d5a2;
  --gold-500: #b8954d;

  --ink: #1d2924;
  --muted: #68736d;
  --line: #e4e5dc;
  --white: #ffffff;

  --success: #347d5d;
  --preview: #9a762e;
  --coming: #6f7772;

  --font-body: "DM Sans", sans-serif;
  --font-display: "Manrope", sans-serif;

  --container: 1160px;
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 22px;

  --shadow-soft: 0 12px 40px rgba(16, 46, 39, 0.07);
}

/* 2. RESET & BASE */
* {
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
}

body {
  margin: 0;
  background: var(--ivory-50);
  color: var(--ink);
  font-family: var(--font-body);
  font-size: 15px;
  line-height: 1.65;
  -webkit-font-smoothing: antialiased;
}

a {
  color: inherit;
  text-decoration: none;
}

button,
input,
select,
textarea {
  font: inherit;
}

button,
a {
  -webkit-tap-highlight-color: transparent;
}

img {
  max-width: 100%;
  display: block;
}

.container {
  width: min(var(--container), calc(100% - 48px));
  margin-inline: auto;
}

/* 3. TYPOGRAPHY */
h1,
h2,
h3,
h4,
p {
  margin-top: 0;
}

h1,
h2,
h3,
h4 {
  font-family: var(--font-display);
  letter-spacing: -0.045em;
  line-height: 1.13;
}

h1 {
  font-size: clamp(42px, 5.3vw, 68px);
  font-weight: 700;
}

h2 {
  font-size: clamp(30px, 3.4vw, 44px);
}

h3 {
  font-size: 21px;
}

p {
  color: var(--muted);
}

.serif-accent {
  color: var(--forest-700);
  font-family: Georgia, serif;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.055em;
}

/* 4. ANNOUNCEMENT BAR */
.announcement-bar {
  background: var(--forest-950);
  color: rgba(255, 255, 255, 0.84);
  font-size: 11px;
  letter-spacing: 0.045em;
}

.announcement-inner {
  min-height: 37px;
  display: flex;
  align-items: center;
  gap: 10px;
}

.announcement-dot {
  width: 7px;
  height: 7px;
  background: var(--lime-400);
  border-radius: 50%;
}

.announcement-inner a {
  margin-left: auto;
  color: var(--lime-300);
  font-weight: 600;
}

/* 5. HEADER & NAVIGATION */
.site-header {
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(252, 251, 247, 0.95);
  border-bottom: 1px solid rgba(228, 229, 220, 0.9);
  backdrop-filter: blur(14px);
}

.nav-container {
  min-height: 82px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
}

.brand-mark {
  width: 39px;
  height: 39px;
  display: grid;
  place-items: center;
  border-radius: 11px;
  background: var(--forest-900);
  color: var(--lime-300);
  font-family: Georgia, serif;
  font-size: 25px;
  font-weight: 700;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
}

.brand-copy strong {
  color: var(--forest-900);
  font-family: var(--font-display);
  font-size: 15px;
  letter-spacing: 0.12em;
}

.brand-copy small {
  margin-top: 4px;
  color: var(--muted);
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.24em;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 27px;
}

.main-nav a,
.nav-login {
  color: #49554e;
  font-size: 12px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.main-nav a:hover,
.nav-login:hover {
  color: var(--forest-700);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 20px;
}

.mobile-menu-toggle {
  display: none;
  border: 0;
  background: transparent;
  cursor: pointer;
}

.mobile-menu-toggle span {
  display: block;
  width: 22px;
  height: 2px;
  margin: 5px;
  background: var(--forest-900);
}

/* 6. BUTTONS */
.button {
  min-height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 0 21px;
  border: 1px solid transparent;
  border-radius: 7px;
  font-size: 12px;
  font-weight: 700;
  transition: transform 0.2s ease, background 0.2s ease;
}

.button:hover {
  transform: translateY(-2px);
}

.button-small {
  min-height: 40px;
  padding-inline: 16px;
  font-size: 11px;
}

.button-primary {
  background: var(--lime-300);
  color: var(--forest-950);
}

.button-primary:hover {
  background: var(--lime-400);
}

.button-dark {
  background: var(--forest-900);
  color: var(--white);
}

.button-dark:hover {
  background: var(--forest-700);
}

.button-outline {
  border-color: #cdd3ca;
  background: transparent;
  color: var(--forest-900);
}

.button-outline:hover {
  background: var(--ivory-100);
}

.button-light {
  background: var(--ivory-50);
  color: var(--forest-900);
}

.button-light:hover {
  background: var(--lime-300);
}

/* 7. SHARED LABELS & STATUS */
.section-label,
.eyebrow {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: var(--forest-700);
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.15em;
}

.eyebrow-line {
  width: 25px;
  height: 1px;
  background: var(--gold-500);
}

.status {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  width: fit-content;
  padding: 5px 8px;
  border-radius: 4px;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.09em;
  line-height: 1;
}

.status i {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
}

.status-active {
  background: #e6f1e9;
  color: var(--success);
}

.status-preview {
  background: #f4eedf;
  color: var(--preview);
}

.status-coming {
  background: #eceeeb;
  color: var(--coming);
}

/* 8. HERO */
.hero-section {
  position: relative;
  overflow: hidden;
  padding: 85px 0 25px;
  background:
    radial-gradient(circle at 83% 40%, rgba(213, 230, 154, 0.2), transparent 28%),
    var(--ivory-100);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  align-items: center;
  gap: 75px;
}

.hero-content h1 {
  max-width: 650px;
  margin: 24px 0;
  color: var(--forest-950);
}

.highlight-text {
  display: block;
  color: var(--forest-700);
  font-family: Georgia, serif;
  font-style: italic;
  font-weight: 400;
}

.hero-description {
  max-width: 525px;
  margin-bottom: 29px;
  font-size: 16px;
  line-height: 1.8;
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}

.hero-proof {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 43px;
}

.proof-avatars {
  display: flex;
}

.proof-avatars span {
  width: 31px;
  height: 31px;
  display: grid;
  place-items: center;
  margin-left: -5px;
  border: 2px solid var(--ivory-100);
  border-radius: 50%;
  background: var(--forest-700);
  color: white;
  font-size: 9px;
  font-weight: 700;
}

.proof-avatars span:first-child {
  margin-left: 0;
  background: var(--gold-500);
}

.proof-avatars span:last-child {
  background: #899b6a;
}

.hero-proof p {
  margin: 0;
  font-size: 11px;
  line-height: 1.5;
}

.hero-proof strong {
  color: var(--ink);
}

/* 9. HERO INTELLIGENCE PANEL */
.hero-visual {
  position: relative;
  padding: 17px;
  border: 1px solid #dfe3d8;
  border-radius: var(--radius-lg);
  background: rgba(255, 255, 255, 0.54);
  box-shadow: var(--shadow-soft);
}

.visual-topline {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 3px 14px;
  color: var(--muted);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.intelligence-panel {
  padding: 28px;
  border-radius: 13px;
  background: var(--forest-900);
  color: white;
}

.panel-heading {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 15px;
}

.panel-kicker {
  color: var(--lime-300);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.panel-heading h2 {
  max-width: 300px;
  margin: 10px 0 0;
  color: white;
  font-size: 27px;
}

.panel-icon {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255,255,255,0.25);
  border-radius: 50%;
  color: var(--lime-300);
}

.panel-description {
  max-width: 360px;
  margin: 17px 0 23px;
  color: rgba(255,255,255,0.69);
  font-size: 12px;
}

.stat-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 9px;
}

.stat-card {
  min-height: 100px;
  padding: 15px 11px;
  border: 1px solid rgba(255,255,255,0.13);
  border-radius: 8px;
  background: rgba(255,255,255,0.055);
}

.stat-card strong {
  display: block;
  margin-bottom: 7px;
  color: var(--lime-300);
  font-family: var(--font-display);
  font-size: 23px;
  letter-spacing: -0.05em;
}

.stat-card span {
  display: block;
  color: rgba(255,255,255,0.7);
  font-size: 9px;
  line-height: 1.45;
}

.panel-progress {
  margin-top: 25px;
}

.progress-label,
.progress-caption {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 9px;
}

.progress-label {
  color: rgba(255,255,255,0.8);
}

.progress-label strong {
  color: var(--lime-300);
}

.progress-track {
  height: 5px;
  margin: 10px 0 7px;
  overflow: hidden;
  border-radius: 10px;
  background: rgba(255,255,255,0.16);
}

.progress-track span {
  display: block;
  width: 25%;
  height: 100%;
  border-radius: inherit;
  background: var(--lime-300);
}

.progress-caption {
  color: rgba(255,255,255,0.52);
  font-size: 8px;
}

.panel-link {
  display: flex;
  justify-content: space-between;
  margin-top: 24px;
  padding-top: 15px;
  border-top: 1px solid rgba(255,255,255,0.17);
  color: var(--lime-300);
  font-size: 11px;
  font-weight: 700;
}

.floating-note {
  position: absolute;
  right: -23px;
  bottom: -24px;
  display: flex;
  align-items: center;
  gap: 11px;
  padding: 13px 17px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: white;
  box-shadow: var(--shadow-soft);
}

.floating-note-icon {
  width: 27px;
  height: 27px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: var(--lime-300);
  color: var(--forest-900);
  font-weight: 700;
}

.floating-note strong,
.floating-note small {
  display: block;
}

.floating-note strong {
  color: var(--forest-900);
  font-size: 10px;
}

.floating-note small {
  color: var(--muted);
  font-size: 8px;
}

.hero-bottom {
  display: flex;
  align-items: center;
  gap: 17px;
  margin-top: 90px;
  color: #89928a;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.13em;
}

.hero-bottom-line {
  height: 1px;
  flex: 1;
  background: #d8ddd3;
}

/* 10. SECTIONS */
.section {
  padding: 95px 0;
}

.section-heading {
  margin: 16px 0 0;
  color: var(--forest-950);
}

.section-subheading {
  max-width: 590px;
  margin: 15px 0 0;
  font-size: 14px;
}

.intro-section {
  background: var(--ivory-50);
}

.intro-grid {
  display: grid;
  grid-template-columns: 1.1fr 0.9fr;
  align-items: center;
  gap: 100px;
}

.intro-grid .section-heading {
  max-width: 570px;
}

.intro-copy p {
  font-size: 14px;
  line-height: 1.85;
}

.text-link {
  display: inline-flex;
  gap: 10px;
  margin-top: 10px;
  color: var(--forest-700);
  font-size: 12px;
  font-weight: 700;
}

/* 11. FEATURE CARDS */
.intelligence-section {
  background: #f1f1e9;
}

.section-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 35px;
  margin-bottom: 38px;
}

.feature-grid {
  display: grid;
  grid-template-columns: 1.12fr 1fr 1fr;
  gap: 16px;
}

.feature-card {
  min-height: 335px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 25px;
  border: 1px solid #e2e4da;
  border-radius: var(--radius-md);
  background: white;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.feature-card:hover,
.ecosystem-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-soft);
}

.feature-card-main {
  background: var(--forest-900);
  color: white;
}

.feature-card-top {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.feature-index {
  color: #9aa49b;
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.feature-card-main .feature-index {
  color: rgba(255,255,255,0.45);
}

.feature-symbol {
  width: 43px;
  height: 43px;
  display: grid;
  place-items: center;
  margin: 30px 0 18px;
  border-radius: 11px;
  font-size: 22px;
}

.symbol-dark {
  background: rgba(255,255,255,0.13);
  color: var(--lime-300);
}

.symbol-lime {
  background: #edf3d9;
  color: var(--forest-800);
}

.symbol-gold {
  background: #f4eddb;
  color: #987b42;
}

.feature-card h3 {
  margin-bottom: 12px;
  color: var(--forest-900);
}

.feature-card-main h3 {
  color: white;
}

.feature-card p {
  margin-bottom: 20px;
  font-size: 12px;
  line-height: 1.75;
}

.feature-card-main p {
  color: rgba(255,255,255,0.65);
}

.card-link {
  display: inline-flex;
  gap: 9px;
  margin-top: auto;
  color: var(--forest-700);
  font-size: 11px;
  font-weight: 700;
}

.feature-card-main .card-link {
  color: var(--lime-300);
}

/* 12. PROCESS */
.process-section {
  background: var(--ivory-50);
}

.process-heading {
  max-width: 650px;
  margin-bottom: 55px;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.process-step {
  position: relative;
  padding-top: 15px;
  border-top: 1px solid #d9ded5;
}

.step-number {
  color: var(--gold-500);
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 700;
}

.step-line {
  width: 7px;
  height: 7px;
  margin: 18px 0 23px;
  border-radius: 50%;
  background: var(--forest-700);
}

.process-step h3 {
  margin-bottom: 12px;
  color: var(--forest-900);
}

.process-step p {
  min-height: 70px;
  font-size: 12px;
  line-height: 1.7;
}

.step-tag {
  display: inline-block;
  margin-top: 15px;
  color: #89928a;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

/* 13. ECOSYSTEM */
.ecosystem-section {
  background: var(--ivory-100);
}

.ecosystem-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.ecosystem-card {
  position: relative;
  min-height: 280px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 23px;
  border: 1px solid #e1e3d9;
  border-radius: var(--radius-md);
  background: var(--ivory-50);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.ecosystem-number {
  position: absolute;
  top: 22px;
  right: 22px;
  color: #a3aaa1;
  font-size: 9px;
  font-weight: 700;
}

.ecosystem-icon {
  width: 42px;
  height: 42px;
  display: grid;
  place-items: center;
  margin: 15px 0 20px;
  border-radius: 10px;
  background: var(--forest-900);
  color: var(--lime-300);
  font-size: 20px;
}

.ecosystem-card h3 {
  margin-bottom: 10px;
  color: var(--forest-900);
  font-size: 17px;
}

.ecosystem-card p {
  margin-bottom: 20px;
  font-size: 11px;
  line-height: 1.7;
}

.ecosystem-card .status {
  margin-top: auto;
}

/* 14. CTA */
.cta-section {
  padding: 72px 0;
  background: var(--forest-900);
}

.cta-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 50px;
}

.section-label-light {
  color: var(--lime-300);
}

.cta-inner h2 {
  max-width: 650px;
  margin: 17px 0;
  color: white;
}

.cta-inner p {
  max-width: 570px;
  margin-bottom: 0;
  color: rgba(255,255,255,0.66);
  font-size: 13px;
}

/* 15. FOOTER */
.site-footer {
  background: var(--forest-950);
  color: white;
}

.footer-main {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 45px;
  padding-top: 60px;
  padding-bottom: 50px;
}

.brand-footer .brand-copy strong {
  color: white;
}

.brand-footer .brand-copy small {
  color: rgba(255,255,255,0.5);
}

.footer-brand p {
  max-width: 280px;
  margin-top: 20px;
  color: rgba(255,255,255,0.55);
  font-size: 11px;
}

.footer-column {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.footer-column strong {
  margin-bottom: 8px;
  color: var(--lime-300);
  font-size: 11px;
}

.footer-column a {
  color: rgba(255,255,255,0.65);
  font-size: 11px;
}

.footer-column a:hover {
  color: white;
}

.footer-bottom {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  padding-top: 20px;
  padding-bottom: 23px;
  border-top: 1px solid rgba(255,255,255,0.13);
  color: rgba(255,255,255,0.45);
  font-size: 9px;
}

/* 16. RESPONSIVE */
@media (max-width: 1050px) {
  .main-nav {
    gap: 15px;
  }

  .nav-actions {
    gap: 12px;
  }

  .hero-grid {
    gap: 40px;
  }

  .ecosystem-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 800px) {
  .container {
    width: min(100% - 36px, var(--container));
  }

  .nav-container {
    min-height: 72px;
  }

  .mobile-menu-toggle {
    display: block;
    margin-left: auto;
  }

  .main-nav {
    position: absolute;
    top: 72px;
    left: 0;
    right: 0;
    display: none;
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    padding: 12px 24px 20px;
    border-bottom: 1px solid var(--line);
    background: var(--ivory-50);
  }

  .main-nav.is-open {
    display: flex;
  }

  .main-nav a {
    padding: 12px 0;
    border-bottom: 1px solid var(--line);
  }

  .nav-actions {
    display: none;
  }

  .hero-section {
    padding-top: 60px;
  }

  .hero-grid,
  .intro-grid {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .hero-content h1 {
    max-width: 650px;
  }

  .hero-visual {
    max-width: 600px;
  }

  .hero-bottom {
    margin-top: 65px;
  }

  .feature-grid {
    grid-template-columns: 1fr 1fr;
  }

  .feature-card-main {
    grid-column: span 2;
  }

  .process-grid {
    grid-template-columns: repeat(2, 1fr);
    row-gap: 35px;
  }

  .cta-inner {
    align-items: flex-start;
    flex-direction: column;
  }

  .footer-main {
    grid-template-columns: 1.5fr 1fr 1fr;
  }

  .footer-brand {
    grid-column: span 3;
  }
}

@media (max-width: 540px) {
  .announcement-inner {
    flex-wrap: wrap;
    padding-top: 8px;
    padding-bottom: 8px;
    font-size: 9px;
  }

  .announcement-inner a {
    width: 100%;
    margin-left: 17px;
  }

  .hero-section {
    padding-top: 45px;
  }

  .hero-content h1 {
    font-size: 43px;
  }

  .hero-description {
    font-size: 14px;
  }

  .hero-actions {
    align-items: stretch;
    flex-direction: column;
  }

  .hero-actions .button {
    width: 100%;
  }

  .hero-visual {
    padding: 10px;
  }

  .intelligence-panel {
    padding: 20px 16px;
  }

  .panel-heading h2 {
    font-size: 22px;
  }

  .stat-grid {
    gap: 5px;
  }

  .stat-card {
    min-height: 90px;
    padding: 11px 7px;
  }

  .stat-card strong {
    font-size: 19px;
  }

  .stat-card span {
    font-size: 8px;
  }

  .floating-note {
    right: 5px;
    bottom: -35px;
  }

  .hero-bottom {
    flex-wrap: wrap;
    margin-top: 65px;
    font-size: 7px;
  }

  .hero-bottom-line {
    min-width: 30px;
  }

  .section {
    padding: 68px 0;
  }

  .section-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .feature-grid,
  .process-grid,
  .ecosystem-grid {
    grid-template-columns: 1fr;
  }

  .feature-card-main {
    grid-column: auto;
  }

  .process-step p {
    min-height: auto;
  }

  .footer-main {
    grid-template-columns: 1fr 1fr;
    gap: 30px;
  }

  .footer-brand {
    grid-column: span 2;
  }

  .footer-bottom {
    flex-direction: column;
  }
}

/* 17. ACCESSIBILITY */
:focus-visible {
  outline: 3px solid var(--gold-500);
  outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition-duration: 0.01ms !important;
    animation-duration: 0.01ms !important;
  }
}
```

## 4. `assets/js/mock-data.js`

This provides sample records for the upcoming report and course pages. These are interface demonstration records, not published Caphé research or verified institutional outcomes.

```
window.CAPHE_DATA = {
  reports: [
    {
      id: "CA-PF-001",
      title: "California Personal Finance Education: Institutional Brief",
      category: "Policy Intelligence",
      status: "Active",
      description: "An overview of California's personal finance course requirement and institutional preparation considerations.",
      format: "PDF",
      updated: "November 2026",
      href: "report-detail.html"
    },
    {
      id: "CA-PF-002",
      title: "13 Statutory Topic Areas",
      category: "Standards Reference",
      status: "Preview",
      description: "A structured reference to the statutory personal finance topic areas.",
      format: "PDF",
      updated: "Sample record",
      href: "report-detail.html"
    },
    {
      id: "CA-PF-003",
      title: "Institutional Readiness Checklist",
      category: "Implementation",
      status: "Preview",
      description: "A planning template for institutions preparing for course implementation.",
      format: "PDF",
      updated: "Sample record",
      href: "report-detail.html"
    }
  ],

  courses: [
    {
      id: "COURSE-001",
      title: "Personal Finance Foundations",
      category: "Personal Finance",
      status: "Preview",
      description: "A proposed course structure covering financial foundations, banking, budgeting, and consumer decision-making.",
      modules: 13,
      audience: "High School",
      href: "course-detail.html"
    },
    {
      id: "COURSE-002",
      title: "Credit and Financial Decision-Making",
      category: "Personal Finance",
      status: "Preview",
      description: "A proposed instructional sequence covering credit, borrowing, interest, and debt.",
      modules: 4,
      audience: "High School",
      href: "course-detail.html"
    },
    {
      id: "COURSE-003",
      title: "Career and Income Readiness",
      category: "Workforce Readiness",
      status: "Coming Soon",
      description: "A planned learning experience connecting employment, income, and financial planning.",
      modules: 0,
      audience: "High School",
      href: "course-detail.html"
    }
  ],

  roadmap: [
    {
      phase: "01",
      title: "California Education Intelligence",
      status: "Active",
      description: "Policy references, statutory topic exploration, institutional briefs, and downloadable resources."
    },
    {
      phase: "02",
      title: "Curriculum Studio",
      status: "Preview",
      description: "Course blueprints, standards mapping, instructional review, and versioned curriculum packages."
    },
    {
      phase: "03",
      title: "Institutional Workspace",
      status: "Coming Soon",
      description: "Institutional onboarding, review workflows, implementation planning, and educator collaboration."
    },
    {
      phase: "04",
      title: "Partner Intelligence",
      status: "Preview",
      description: "Program design, sponsor collaboration, and aggregate reporting."
    },
    {
      phase: "05",
      title: "Expansion Architecture",
      status: "Planned",
      description: "Additional jurisdictions, curriculum areas, and reusable institutional workflows."
    }
  ]
};
```

## 5. `assets/js/app.js`

This provides the shared navigation behavior, current-year footer, status rendering helper, and reusable mock-data access.

```
/* =========================================================
   CAPHÉ UNIVERSITY — SHARED APPLICATION LOGIC
   Version 0.1
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  initializeMobileNavigation();
  initializeCurrentYear();
  initializeStatusIndicators();
});

/* MOBILE NAVIGATION */
function initializeMobileNavigation() {
  const toggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".main-nav");

  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* CURRENT FOOTER YEAR */
function initializeCurrentYear() {
  const yearElements = document.querySelectorAll("[data-current-year]");
  const currentYear = new Date().getFullYear();

  yearElements.forEach(element => {
    element.textContent = currentYear;
  });
}

/* STATUS INDICATORS */
function initializeStatusIndicators() {
  document.querySelectorAll("[data-status]").forEach(element => {
    const status = element.dataset.status;

    element.classList.add("status");

    if (status === "Active") {
      element.classList.add("status-active");
    } else if (status === "Preview") {
      element.classList.add("status-preview");
    } else {
      element.classList.add("status-coming");
    }
  });
}

/* REUSABLE STATUS HTML */
function createStatusBadge(status) {
  const classMap = {
    "Active": "status-active",
    "Preview": "status-preview",
    "Coming Soon": "status-coming",
    "Planned": "status-coming"
  };

  const className = classMap[status] || "status-coming";

  return `
    <span class="status ${className}">
      <i></i>
      ${escapeHTML(status.toUpperCase())}
    </span>
  `;
}

/* SAFE TEXT OUTPUT */
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#039;"
    };

    return entities[character];
  });
}

/* REPORT DATA ACCESS */
function getReports() {
  return window.CAPHE_DATA?.reports || [];
}

/* COURSE DATA ACCESS */
function getCourses() {
  return window.CAPHE_DATA?.courses || [];
}

/* ROADMAP DATA ACCESS */
function getRoadmap() {
  return window.CAPHE_DATA?.roadmap || [];
}
```

## 6. What this first build establishes

| Component            | Initial implementation                           |
| -------------------- | ------------------------------------------------ |
| Brand identity       | Shared Caphé visual system                       |
| Navigation           | Responsive desktop and mobile navigation         |
| Homepage             | Product positioning and primary CTA              |
| Intelligence feature | California policy intelligence entry point       |
| Product ecosystem    | Curriculum, institutions, partners, expansion    |
| Status architecture  | Active, Preview, Coming Soon, Planned            |
| Data architecture    | Reusable mock JSON-style records                 |
| Responsive behavior  | Desktop, tablet, and mobile layouts              |
| Accessibility        | Focus states, semantic structure, reduced motion |

Important content distinction: The homepage references the California personal finance requirement. The dates and statutory topic count should be tied to the official CDE source when we build the intelligence page. The sample course records and roadmap statuses are demonstration content, not evidence of completed curriculum or institutional adoption.

## 7. Next pages in the build sequence

Page 02 — California Intelligence Hub

Next

Policy categories, statutory topic navigation, source references, implementation guidance, and downloadable resources.

Page 03 — Report Library

After 02

Search, filters, report cards, PDF previews, and printable institutional assets.

Page 04 — Report Detail

Executive summary, statutory references, institutional action steps, topic matrices, and a functional print-to-PDF interaction.

Pages 05–10 — Platform expansion

Course catalog, course detail, institutional workspace, partner intelligence, roadmap, and company profile.

Architecture decision: We should complete the intelligence hub and report-detail experience before building the remaining pages. Those two pages establish the actual value proposition: Caphé does not just display information; it turns authoritative information into usable institutional documents.

The first functional PDF should be the California Personal Finance Institutional Brief. It gives the MVP a tangible output that a school administrator, educator, or potential sponsor can inspect.