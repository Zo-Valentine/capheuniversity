Caphé University website MVP — build 01
This build establishes two connected public-facing pages:
1. Homepage (index.html) — positions Caphé University, routes visitors by audience, and converts schools, educators and sponsors into leads.
2. Teacher Resource Center (teachers.html) — introduces the free California financial-literacy resource library, previews the curriculum assets and directs educators into the platform-registration funnel.
The implementation uses plain HTML, CSS and JavaScript. It is designed to run as a static website initially, without requiring React, a paid website builder or an LMS replacement.
Build decisions
- Brand: Caphé University, not Caphé LMS.
- Primary audience: California high-school educators and institutional leaders.
- Primary conversion: Free educator resource access.
- Secondary conversions: Institutional pilot inquiry and bank sponsorship inquiry.
- Visual direction: Editorial education brand, forest green, warm ivory, muted gold, spacious layouts and restrained card treatments.
- Platform: Account registration is represented as an integration point. No live identity provider or Moodle account provisioning is claimed.
- Documents: Resource descriptions and previews are included. Actual PDF downloads should be connected after the branded documents are authored and rights-reviewed.
1. Project structure
caphe-university/
│
├── index.html
├── teachers.html
│
├── assets/
│   ├── css/
│   │   └── styles.css
│   │
│   └── js/
│       ├── data.js
│       └── app.js
│
└── resources/
    └── README.md


The same CSS and JavaScript power both pages. This keeps the website modular and makes future pages—such as Institutions, Instruction and Partners—easy to add.

2. index.html — homepage

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Caphé University helps California educators and institutions design and deliver practical financial education through free curriculum resources, professor-led instruction and institutional partnerships.">
  <meta name="theme-color" content="#173f35">
  <title>Caphé University | California Financial Literacy</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>

<body>
  <div class="announcement">
    <div class="container announcement-inner">
      <span>California personal finance education</span>
      <a href="teachers.html">Explore free educator resources <span aria-hidden="true">→</span></a>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="Caphé University home">
        <span class="brand-mark">C</span>
        <span class="brand-copy">
          <strong>CAPHÉ UNIVERSITY</strong>
          <small>Financial Literacy & Institutional Learning</small>
        </span>
      </a>

      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="#california">California</a>
        <a href="teachers.html">For Educators</a>
        <a href="#instruction">Instruction</a>
        <a href="#institutions">Schools</a>
        <a href="#partners">Partners</a>
        <a class="nav-login" href="#access">Platform access</a>
        <a class="button button-small button-primary" href="teachers.html#educator-access">Free educator access</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <div class="eyebrow"><span class="eyebrow-dot"></span> California financial literacy education</div>
          <h1>Financial education designed for real life. <em>Built for California classrooms.</em></h1>
          <p class="hero-description">
            Caphé University helps educators and institutions turn California's
            personal finance education requirements into teachable courses,
            practical learning experiences and meaningful institutional programs.
          </p>

          <div class="hero-actions">
            <a class="button button-primary" href="teachers.html">Explore free teacher resources <span>→</span></a>
            <a class="button button-outline" href="#institutions">Plan an institutional pilot</a>
          </div>

          <div class="hero-proof">
            <span>Educator-led</span>
            <span>California-focused</span>
            <span>Institutionally connected</span>
          </div>
        </div>

        <div class="hero-visual">
          <div class="hero-image" role="img" aria-label="Students learning together in a classroom"></div>
          <div class="hero-note">
            <span class="note-label">THE CAPHÉ APPROACH</span>
            <strong>Curriculum. Instruction. Implementation.</strong>
            <span>One connected education experience.</span>
          </div>
          <div class="hero-stamp">LEARN<br>FOR LIFE</div>
        </div>
      </div>
    </section>

    <section class="audience-strip">
      <div class="container audience-strip-inner">
        <span>Built for the people who make learning happen</span>
        <div>Educators</div>
        <div>Schools</div>
        <div>Students</div>
        <div>Community partners</div>
        <div>Financial institutions</div>
      </div>
    </section>

    <section class="section section-ivory" id="california">
      <div class="container split-section">
        <div>
          <div class="eyebrow">The California opportunity</div>
          <h2>From state requirements to meaningful classroom experiences.</h2>
          <p>
            California's personal finance education legislation creates an
            opportunity for schools to strengthen how students learn about
            money, work, credit, banking and financial decision-making.
          </p>
          <p>
            Caphé helps educators move from understanding the requirement
            to planning instruction, organizing course materials and preparing
            for delivery.
          </p>
          <a class="text-link" href="teachers.html#california-framework">
            Explore the California framework <span>→</span>
          </a>
        </div>

        <div class="stat-panel">
          <div class="stat-item">
            <strong>13</strong>
            <span>Statutory personal finance topic areas</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <strong>2027–28</strong>
            <span>Course offering implementation year</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <strong>2030–31</strong>
            <span>Graduation requirement begins for the applicable class</span>
          </div>
          <p class="stat-source">
            Reference: California Department of Education.
            Always consult current official guidance for requirements and updates.
          </p>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">Start with what you need</div>
            <h2>One education ecosystem.<br>Four ways to participate.</h2>
          </div>
          <p>
            Whether you teach, lead a school, support students or fund
            educational access, Caphé provides a clear path into the work.
          </p>
        </div>

        <div class="audience-grid">
          <article class="audience-card audience-card-featured">
            <div class="card-number">01 / EDUCATORS</div>
            <div class="card-icon">✳</div>
            <h3>Teach with practical resources.</h3>
            <p>
              Explore free California financial literacy guides, lesson
              structures, course planning tools and classroom activities.
            </p>
            <a class="text-link" href="teachers.html">Visit the teacher resource center →</a>
          </article>

          <article class="audience-card">
            <div class="card-number">02 / SCHOOLS</div>
            <div class="card-icon">⌂</div>
            <h3>Prepare your institution.</h3>
            <p>
              Organize curriculum planning, educator preparation, course
              readiness and implementation support.
            </p>
            <a class="text-link" href="#institutions">Explore institutional services →</a>
          </article>

          <article class="audience-card">
            <div class="card-number">03 / STUDENTS</div>
            <div class="card-icon">◇</div>
            <h3>Learn for real life.</h3>
            <p>
              Build practical financial knowledge through applied lessons,
              interactive activities and real-world scenarios.
            </p>
            <a class="text-link" href="#learning">Explore learning experiences →</a>
          </article>

          <article class="audience-card">
            <div class="card-number">04 / PARTNERS</div>
            <div class="card-icon">◎</div>
            <h3>Expand access through partnership.</h3>
            <p>
              Support school programs, educator development and community
              financial education through structured partnerships.
            </p>
            <a class="text-link" href="#partners">Explore partnerships →</a>
          </article>
        </div>
      </div>
    </section>

    <section class="section section-green" id="learning">
      <div class="container learning-layout">
        <div class="learning-copy">
          <div class="eyebrow eyebrow-light">The learning experience</div>
          <h2>Financial literacy should be practiced, not just explained.</h2>
          <p>
            Students need opportunities to apply financial concepts to
            everyday decisions: receiving a paycheck, choosing a bank account,
            managing expenses, using credit and planning for the future.
          </p>
          <a class="button button-light" href="teachers.html#resource-library">Explore learning resources <span>→</span></a>
        </div>

        <div class="learning-list">
          <div class="learning-item">
            <span>01</span>
            <div><strong>Understand</strong><small>Build foundational financial knowledge.</small></div>
          </div>
          <div class="learning-item">
            <span>02</span>
            <div><strong>Practice</strong><small>Work through realistic financial decisions.</small></div>
          </div>
          <div class="learning-item">
            <span>03</span>
            <div><strong>Reflect</strong><small>Explain decisions and evaluate trade-offs.</small></div>
          </div>
          <div class="learning-item">
            <span>04</span>
            <div><strong>Apply</strong><small>Connect learning to everyday life.</small></div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="instruction">
      <div class="container split-section instructor-section">
        <div class="instructor-visual">
          <div class="instructor-image" role="img" aria-label="Educator leading a classroom discussion"></div>
          <div class="image-caption">Instruction shaped by practice and experience.</div>
        </div>
        <div>
          <div class="eyebrow">Professor-led instruction</div>
          <h2>Built by an educator. Designed around the learner.</h2>
          <p>
            Caphé brings instructional design and applied information systems
            thinking into financial education. Courses are developed around
            clear learning objectives, practical activities, assessment and
            instructor preparation.
          </p>
          <ul class="check-list">
            <li>Professor-led courses and workshops</li>
            <li>Curriculum design and course blueprints</li>
            <li>Educator readiness and facilitation resources</li>
            <li>Blended and technology-enabled instruction</li>
          </ul>
          <a class="text-link" href="#institutions">Discuss instructional services →</a>
        </div>
      </div>
    </section>

    <section class="section section-ivory" id="institutions">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">For schools and institutions</div>
            <h2>Move from course planning to implementation.</h2>
          </div>
          <p>
            Caphé supports institutional teams with structured services
            that can begin with a focused readiness engagement and grow
            into broader curriculum and instructional partnerships.
          </p>
        </div>

        <div class="service-grid">
          <article class="service-card">
            <span class="service-index">01</span>
            <h3>Course readiness</h3>
            <p>Review course plans, instructional coverage, educator needs and implementation priorities.</p>
            <span class="service-tag">Diagnostic engagement</span>
          </article>
          <article class="service-card">
            <span class="service-index">02</span>
            <h3>Curriculum development</h3>
            <p>Develop course blueprints, unit plans, assessments and practical learning materials.</p>
            <span class="service-tag">Instructional design</span>
          </article>
          <article class="service-card">
            <span class="service-index">03</span>
            <h3>Educator development</h3>
            <p>Prepare instructors through workshops, facilitation resources and course orientation.</p>
            <span class="service-tag">Professional learning</span>
          </article>
        </div>

        <div class="section-cta">
          <div>
            <strong>Planning a California personal finance course?</strong>
            <span>Start with a focused institutional conversation.</span>
          </div>
          <a class="button button-primary" href="#institution-inquiry">Request a pilot conversation →</a>
        </div>
      </div>
    </section>

    <section class="section" id="partners">
      <div class="container partner-layout">
        <div>
          <div class="eyebrow">Bank and community partnerships</div>
          <h2>Support financial education where it matters.</h2>
          <p>
            Financial institutions, employers, foundations and community
            partners can help expand access to practical financial education
            through clearly defined programs and institutional relationships.
          </p>
          <a class="button button-primary" href="#sponsor-inquiry">Explore a sponsorship partnership →</a>
        </div>
        <div class="partner-panel">
          <div class="partner-panel-label">A structured partnership model</div>
          <div class="partner-row"><span>01</span><div><strong>Fund access</strong><small>Support curriculum, educators and school participation.</small></div></div>
          <div class="partner-row"><span>02</span><div><strong>Enable instruction</strong><small>Support workshops, learning experiences and mentors.</small></div></div>
          <div class="partner-row"><span>03</span><div><strong>Measure participation</strong><small>Review aggregate program activity and learning evidence.</small></div></div>
          <div class="partner-row"><span>04</span><div><strong>Strengthen communities</strong><small>Build sustained educational partnerships.</small></div></div>
          <p class="fine-print">Sponsorship does not guarantee CRA consideration or regulatory credit. Each institution must determine eligibility and treatment.</p>
        </div>
      </div>
    </section>

    <section class="section section-ivory" id="access">
      <div class="container access-banner">
        <div>
          <div class="eyebrow">Caphé learning platform</div>
          <h2>One place to access learning and educator resources.</h2>
          <p>
            The Caphé platform is the digital learning environment supporting
            course access, educator resources and institutional delivery.
          </p>
        </div>
        <div class="access-actions">
          <a class="button button-primary" href="teachers.html#educator-access">Get free educator access</a>
          <a class="text-link" href="#institution-inquiry">Request institutional access →</a>
          <span class="fine-print">Platform registration and account provisioning are being integrated.</span>
        </div>
      </div>
    </section>

    <section class="section" id="inquiries">
      <div class="container inquiry-grid">
        <div>
          <div class="eyebrow">Start a conversation</div>
          <h2>Let's build a stronger financial education experience.</h2>
          <p>
            Tell us whether you are an educator, school leader or potential
            program partner. We will route your inquiry to the appropriate
            Caphé pathway.
          </p>
          <div class="inquiry-note">
            <strong>Built around education first.</strong>
            <span>Institutional relationships, instructor-led learning and practical implementation.</span>
          </div>
        </div>

        <form class="lead-form" id="institution-inquiry" data-lead-form>
          <h3>Institutional inquiry</h3>
          <input type="hidden" name="lead_type" value="institution">
          <label>Full name<input name="name" autocomplete="name" required></label>
          <label>Work email<input name="email" type="email" autocomplete="email" required></label>
          <label>Organization<input name="organization" autocomplete="organization" required></label>
          <label>Your role
            <select name="role" required>
              <option value="">Select a role</option>
              <option>Teacher / Educator</option>
              <option>Principal / School Administrator</option>
              <option>Curriculum Leader</option>
              <option>District / Network Leader</option>
              <option>Nonprofit / Community Organization</option>
              <option>Other</option>
            </select>
          </label>
          <label>What are you exploring?
            <select name="interest" required>
              <option value="">Select an interest</option>
              <option>Course readiness</option>
              <option>Curriculum development</option>
              <option>Professor-led instruction</option>
              <option>Educator workshop</option>
              <option>Institutional pilot</option>
            </select>
          </label>
          <button class="button button-primary button-full" type="submit">Submit inquiry</button>
          <p class="form-message" aria-live="polite"></p>
          <p class="fine-print">Prototype form: submissions are not yet connected to a CRM or server.</p>
        </form>

        <form class="lead-form sponsor-form" id="sponsor-inquiry" data-lead-form>
          <h3>Partnership inquiry</h3>
          <input type="hidden" name="lead_type" value="sponsor">
          <label>Full name<input name="name" autocomplete="name" required></label>
          <label>Work email<input name="email" type="email" autocomplete="email" required></label>
          <label>Organization<input name="organization" autocomplete="organization" required></label>
          <label>Organization type
            <select name="organization_type" required>
              <option value="">Select one</option>
              <option>Bank / Credit Union</option>
              <option>Foundation</option>
              <option>Employer</option>
              <option>Local Business</option>
              <option>Community Organization</option>
              <option>Other</option>
            </select>
          </label>
          <label>Partnership interest
            <select name="interest" required>
              <option value="">Select one</option>
              <option>School financial literacy program</option>
              <option>Educator development</option>
              <option>Student learning experience</option>
              <option>Community financial education</option>
              <option>Program sponsorship</option>
            </select>
          </label>
          <button class="button button-primary button-full" type="submit">Request partnership information</button>
          <p class="form-message" aria-live="polite"></p>
          <p class="fine-print">Prototype form: submissions are not yet connected to a CRM or server.</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <a class="brand brand-footer" href="index.html">
          <span class="brand-mark">C</span>
          <span class="brand-copy">
            <strong>CAPHÉ UNIVERSITY</strong>
            <small>Financial Literacy & Institutional Learning</small>
          </span>
        </a>
        <p>Practical financial education. Educator-led learning. Institutional partnerships.</p>
      </div>

      <div class="footer-column">
        <strong>Explore</strong>
        <a href="#california">California framework</a>
        <a href="teachers.html">Teacher resources</a>
        <a href="#instruction">Instruction</a>
        <a href="#learning">Learning experiences</a>
      </div>
      <div class="footer-column">
        <strong>Partner</strong>
        <a href="#institutions">Schools</a>
        <a href="#partners">Banks and sponsors</a>
        <a href="#institution-inquiry">Institutional inquiry</a>
        <a href="#sponsor-inquiry">Partnership inquiry</a>
      </div>
      <div class="footer-column">
        <strong>Platform</strong>
        <a href="#access">Platform access</a>
        <a href="teachers.html#educator-access">Educator registration</a>
        <a href="trust.html">Trust and privacy</a>
        <a href="about.html">About Caphé</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© <span data-year></span> Caphé University. All rights reserved.</span>
      <span>Independent educational resources. Consult official California guidance for statutory requirements.</span>
    </div>
  </footer>

  <script src="assets/js/data.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>



3. teachers.html — Teacher Resource Center
This page is the primary acquisition page. Its job is to make the free offer concrete, show educators what they will receive, and introduce account registration without forcing visitors to create an account just to understand the resources.

<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="description" content="Explore free Caphé University California financial literacy curriculum resources, lesson planning tools and educator preparation materials.">
  <meta name="theme-color" content="#173f35">
  <title>Teacher Resource Center | Caphé University</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="assets/css/styles.css">
</head>

<body>
  <div class="announcement">
    <div class="container announcement-inner">
      <span>Free educator resources</span>
      <a href="#educator-access">Create your educator access profile <span aria-hidden="true">→</span></a>
    </div>
  </div>

  <header class="site-header">
    <div class="container nav-wrap">
      <a class="brand" href="index.html" aria-label="Caphé University home">
        <span class="brand-mark">C</span>
        <span class="brand-copy">
          <strong>CAPHÉ UNIVERSITY</strong>
          <small>Financial Literacy & Institutional Learning</small>
        </span>
      </a>

      <button class="menu-toggle" aria-label="Open navigation" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>

      <nav class="main-nav" aria-label="Main navigation">
        <a href="index.html#california">California</a>
        <a class="active" href="teachers.html">For Educators</a>
        <a href="index.html#instruction">Instruction</a>
        <a href="index.html#institutions">Schools</a>
        <a href="index.html#partners">Partners</a>
        <a class="nav-login" href="#educator-access">Educator access</a>
        <a class="button button-small button-primary" href="#resource-library">Explore resources</a>
      </nav>
    </div>
  </header>

  <main>
    <section class="teacher-hero">
      <div class="container teacher-hero-grid">
        <div>
          <div class="eyebrow"><span class="eyebrow-dot"></span> Caphé California Financial Literacy Resource Center</div>
          <h1>More support for the people who teach <em>what matters.</em></h1>
          <p>
            Explore free educator resources designed to support California
            personal finance instruction—from course planning and lesson
            preparation to practical student learning activities.
          </p>
          <div class="hero-actions">
            <a class="button button-primary" href="#resource-library">Explore free resources <span>→</span></a>
            <a class="button button-outline" href="#educator-access">Create educator access</a>
          </div>
          <div class="teacher-hero-points">
            <span>Free entry resources</span>
            <span>California-focused</span>
            <span>Designed for educators</span>
          </div>
        </div>

        <div class="resource-cover-stack" aria-label="Preview of Caphé educator resource documents">
          <div class="cover cover-back">
            <span>CAPHE UNIVERSITY</span>
            <strong>STUDENT<br>FINANCIAL LIFE<br>WORKBOOK</strong>
            <small>Practical decisions for real life</small>
          </div>
          <div class="cover cover-front">
            <span>CAPHE UNIVERSITY / EDUCATOR SERIES</span>
            <div class="cover-rule"></div>
            <strong>CALIFORNIA<br>PERSONAL FINANCE<br>EDUCATOR<br>STARTER KIT</strong>
            <small>Course planning • Instruction • Readiness</small>
            <div class="cover-footer">RESOURCE EDITION 01</div>
          </div>
        </div>
      </div>
    </section>

    <section class="resource-benefits">
      <div class="container benefit-grid">
        <div><strong>01</strong><span>Plan your course</span></div>
        <div><strong>02</strong><span>Prepare instruction</span></div>
        <div><strong>03</strong><span>Engage students</span></div>
        <div><strong>04</strong><span>Organize evidence</span></div>
      </div>
    </section>

    <section class="section" id="resource-library">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">The free resource library</div>
            <h2>Start with the resources you need.</h2>
          </div>
          <p>
            A growing collection of California-focused educator materials.
            Use the previews to understand each resource before entering
            the educator workspace.
          </p>
        </div>

        <div class="resource-toolbar">
          <div>
            <span class="resource-count" id="resource-count">5 resources</span>
            <span class="resource-count-note">in the initial library</span>
          </div>
          <label class="search-box">
            <span class="sr-only">Search resources</span>
            <input type="search" id="resource-search" placeholder="Search educator resources">
            <span aria-hidden="true">⌕</span>
          </label>
        </div>

        <div class="resource-grid" id="resource-grid">
          <article class="resource-card" data-search="starter kit california ab 2927 educator checklist">
            <div class="resource-cover resource-cover-green">
              <span>CAPHE UNIVERSITY</span>
              <strong>CALIFORNIA<br>PERSONAL FINANCE<br>EDUCATOR<br>STARTER KIT</strong>
              <small>Educator Series / 01</small>
            </div>
            <div class="resource-card-body">
              <div class="resource-meta"><span>EDUCATOR GUIDE</span><span>FREE</span></div>
              <h3>California Personal Finance Educator Starter Kit</h3>
              <p>
                An introductory guide to the California requirement,
                statutory topic areas, course planning and educator preparation.
              </p>
              <button class="text-link preview-button" data-resource="starter-kit">Preview resource →</button>
            </div>
          </article>

          <article class="resource-card" data-search="course blueprint semester scope sequence learning objectives">
            <div class="resource-cover resource-cover-ivory">
              <span>CAPHE UNIVERSITY</span>
              <strong>COURSE<br>BLUEPRINT</strong>
              <small>Planning a teachable course / 02</small>
            </div>
            <div class="resource-card-body">
              <div class="resource-meta"><span>CURRICULUM PLANNING</span><span>FREE</span></div>
              <h3>California Personal Finance Course Blueprint</h3>
              <p>
                A planning framework for course pacing, learning objectives,
                units, classroom activities and assessment design.
              </p>
              <button class="text-link preview-button" data-resource="course-blueprint">Preview resource →</button>
            </div>
          </article>

          <article class="resource-card" data-search="student workbook paycheck banking budget credit debt">
            <div class="resource-cover resource-cover-gold">
              <span>CAPHE UNIVERSITY</span>
              <strong>STUDENT<br>FINANCIAL LIFE<br>WORKBOOK</strong>
              <small>Learning through decisions / 03</small>
            </div>
            <div class="resource-card-body">
              <div class="resource-meta"><span>STUDENT WORKBOOK</span><span>FREE</span></div>
              <h3>Student Financial Life Workbook</h3>
              <p>
                Student-facing activities on paychecks, banking, budgeting,
                credit, borrowing and everyday financial decisions.
              </p>
              <button class="text-link preview-button" data-resource="student-workbook">Preview resource →</button>
            </div>
          </article>

          <article class="resource-card" data-search="13 topic statutory alignment matrix standards assessment evidence">
            <div class="resource-cover resource-cover-sage">
              <span>CAPHE UNIVERSITY</span>
              <strong>13-TOPIC<br>ALIGNMENT<br>MATRIX</strong>
              <small>Coverage and evidence / 04</small>
            </div>
            <div class="resource-card-body">
              <div class="resource-meta"><span>ALIGNMENT TOOL</span><span>FREE</span></div>
              <h3>California 13-Topic Alignment Matrix</h3>
              <p>
                Organize topic coverage, learning objectives, lesson evidence,
                assessments and supporting instructional materials.
              </p>
              <button class="text-link preview-button" data-resource="alignment-matrix">Preview resource →</button>
            </div>
          </article>

          <article class="resource-card" data-search="instructor facilitator guide teaching discussion accessibility answer keys">
            <div class="resource-cover resource-cover-dark">
              <span>CAPHE UNIVERSITY</span>
              <strong>INSTRUCTOR<br>& FACILITATOR<br>GUIDE</strong>
              <small>Preparing to teach / 05</small>
            </div>
            <div class="resource-card-body">
              <div class="resource-meta"><span>INSTRUCTOR GUIDE</span><span>FREE</span></div>
              <h3>Instructor & Facilitator Guide</h3>
              <p>
                Teaching notes, classroom discussion prompts, common
                misconceptions, accessibility and facilitation support.
              </p>
              <button class="text-link preview-button" data-resource="instructor-guide">Preview resource →</button>
            </div>
          </article>
        </div>

        <div class="empty-state" id="resource-empty" hidden>
          No resources match your search. Try a different keyword.
        </div>
      </div>
    </section>

    <section class="section section-ivory" id="california-framework">
      <div class="container framework-layout">
        <div>
          <div class="eyebrow">California course context</div>
          <h2>Build from the official framework. Design for the classroom.</h2>
          <p>
            Caphé resources are intended to help educators interpret and
            organize instructional work around California's personal finance
            education framework.
          </p>
          <p>
            The California Department of Education and State Board of
            Education remain the authoritative sources for state guidance.
            Caphé materials are independent educator resources, not state
            approval or legal advice.
          </p>
          <a class="text-link" href="https://www.cde.ca.gov/ci/cr/cf/personalfinance.asp" target="_blank" rel="noopener noreferrer">
            Visit the California Department of Education resource page →
          </a>
        </div>

        <div class="framework-card">
          <span class="framework-label">COURSE PLANNING FRAMEWORK</span>
          <strong>13</strong>
          <h3>Statutory topic areas</h3>
          <p>
            Use a documented coverage process to connect course objectives,
            lessons, student activities and assessment evidence to the
            applicable statutory areas.
          </p>
          <div class="framework-chips">
            <span>Banking</span><span>Budgeting</span><span>Credit</span>
            <span>Employment</span><span>Insurance</span><span>Consumer protection</span>
            <span>Financial well-being</span><span>And other statutory topics</span>
          </div>
          <a class="text-link" href="https://www.cde.ca.gov/ci/cr/documents/pfcgapdx6pfcurrtool.pdf" target="_blank" rel="noopener noreferrer">
            View CDE provider alignment tool →
          </a>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="section-heading">
          <div>
            <div class="eyebrow">How educators use Caphé</div>
            <h2>From a free resource to a working course.</h2>
          </div>
          <p>
            The resource center is the public entry point. The educator
            workspace is where materials, saved resources and future
            course tools can be organized.
          </p>
        </div>

        <div class="process-grid">
          <div class="process-step"><span>01</span><h3>Explore</h3><p>Review free guides, lesson structures and planning tools.</p></div>
          <div class="process-step"><span>02</span><h3>Organize</h3><p>Create an educator profile and save resources in one workspace.</p></div>
          <div class="process-step"><span>03</span><h3>Develop</h3><p>Build course plans, learning objectives and classroom activities.</p></div>
          <div class="process-step"><span>04</span><h3>Deliver</h3><p>Connect instructional materials to course delivery and student learning.</p></div>
        </div>
      </div>
    </section>

    <section class="section section-green" id="educator-access">
      <div class="container educator-access-layout">
        <div>
          <div class="eyebrow eyebrow-light">Free educator access</div>
          <h2>Build your educator workspace.</h2>
          <p>
            Register your interest in Caphé educator access. The future
            workspace will support resource organization, course planning
            and access to platform learning tools.
          </p>
          <ul class="light-check-list">
            <li>Access to the free educator resource collection</li>
            <li>Course planning and curriculum updates</li>
            <li>Educator workspace and platform onboarding</li>
          </ul>
          <p class="fine-print fine-print-light">
            Registration on this prototype does not create a live platform account.
          </p>
        </div>

        <form class="access-form" id="educator-registration" data-lead-form>
          <h3>Educator access request</h3>
          <input type="hidden" name="lead_type" value="educator_registration">

          <label>Full name<input name="name" autocomplete="name" required></label>
          <label>Professional email<input name="email" type="email" autocomplete="email" required></label>
          <label>School or organization<input name="organization" autocomplete="organization" required></label>

          <label>Your role
            <select name="role" required>
              <option value="">Select your role</option>
              <option>High school teacher</option>
              <option>Department chair</option>
              <option>Curriculum specialist</option>
              <option>School administrator</option>
              <option>District / network leader</option>
              <option>Education nonprofit</option>
              <option>Other educator</option>
            </select>
          </label>

          <label>What are you looking for?
            <select name="interest" required>
              <option value="">Select an option</option>
              <option>Free curriculum resources</option>
              <option>Personal finance lesson plans</option>
              <option>Course planning support</option>
              <option>Instructor workshops</option>
              <option>Institutional pilot information</option>
            </select>
          </label>

          <label class="consent-check">
            <input type="checkbox" name="contact_consent" value="yes" required>
            <span>I agree to be contacted about my educator access request and related Caphé resources.</span>
          </label>

          <button class="button button-primary button-full" type="submit">Request free educator access →</button>
          <p class="form-message" aria-live="polite"></p>
          <p class="fine-print">Do not submit student information through this form.</p>
        </form>
      </div>
    </section>

    <section class="section">
      <div class="container teacher-services-banner">
        <div>
          <div class="eyebrow">Need additional support?</div>
          <h2>Bring instructional expertise into your program.</h2>
          <p>
            Caphé also provides professor-led instruction, curriculum
            development, educator workshops and institutional readiness services.
          </p>
        </div>
        <a class="button button-outline" href="index.html#instruction">Explore instructional services →</a>
      </div>
    </section>
  </main>

  <div class="modal" id="resource-modal" aria-hidden="true">
    <div class="modal-backdrop" data-close-modal></div>
    <div class="modal-dialog" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <button class="modal-close" type="button" aria-label="Close preview" data-close-modal>×</button>
      <div class="eyebrow">Caphé resource preview</div>
      <h2 id="modal-title"></h2>
      <div id="modal-content"></div>
      <div class="modal-actions">
        <a class="button button-primary" href="#educator-access" data-close-modal>Request educator access →</a>
        <span class="fine-print">Full document publication is in progress.</span>
      </div>
    </div>
  </div>

  <footer class="site-footer">
    <div class="container footer-main">
      <div class="footer-brand">
        <a class="brand brand-footer" href="index.html">
          <span class="brand-mark">C</span>
          <span class="brand-copy">
            <strong>CAPHÉ UNIVERSITY</strong>
            <small>Financial Literacy & Institutional Learning</small>
          </span>
        </a>
        <p>Free educator resources. Practical financial education. Instructor-led learning.</p>
      </div>
      <div class="footer-column">
        <strong>Resources</strong>
        <a href="#resource-library">Resource library</a>
        <a href="#california-framework">California framework</a>
        <a href="index.html#instruction">Instructional services</a>
      </div>
      <div class="footer-column">
        <strong>For institutions</strong>
        <a href="index.html#institutions">School partnerships</a>
        <a href="index.html#partners">Bank and community partners</a>
        <a href="index.html#sponsor-inquiry">Partnership inquiry</a>
      </div>
      <div class="footer-column">
        <strong>Information</strong>
        <a href="index.html">Caphé University</a>
        <a href="trust.html">Trust and privacy</a>
        <a href="https://www.cde.ca.gov/ci/cr/cf/personalfinance.asp" target="_blank" rel="noopener noreferrer">California Department of Education</a>
      </div>
    </div>
    <div class="container footer-bottom">
      <span>© <span data-year></span> Caphé University. All rights reserved.</span>
      <span>Independent educator resources. Not an official state publication.</span>
    </div>
  </footer>

  <script src="assets/js/data.js"></script>
  <script src="assets/js/app.js"></script>
</body>
</html>



4. assets/css/styles.css — shared design system
The CSS is responsive and uses reusable components. The resource covers are built with HTML/CSS so the website can render branded previews without waiting for final PDF artwork.

:root {
  --forest: #173f35;
  --forest-deep: #102f29;
  --forest-soft: #285c4d;
  --ivory: #f7f5ee;
  --paper: #fffefa;
  --sage: #dce5d9;
  --sage-dark: #aebfae;
  --gold: #c9a86a;
  --ink: #202b27;
  --muted: #68736d;
  --line: #e5e6df;
  --white: #ffffff;
  --radius: 18px;
  --shadow: 0 18px 50px rgba(23, 63, 53, 0.09);
  --serif: "Playfair Display", Georgia, serif;
  --sans: "DM Sans", Arial, sans-serif;
}

* { box-sizing: border-box; }

html {
  scroll-behavior: smooth;
  scroll-padding-top: 100px;
}

body {
  margin: 0;
  color: var(--ink);
  background: var(--paper);
  font-family: var(--sans);
  font-size: 16px;
  line-height: 1.65;
}

body.modal-open { overflow: hidden; }

a { color: inherit; text-decoration: none; }
button, input, select { font: inherit; }
button, a { -webkit-tap-highlight-color: transparent; }

img { max-width: 100%; }

.container {
  width: min(1160px, calc(100% - 48px));
  margin-inline: auto;
}

.section { padding: 104px 0; }
.section-ivory { background: var(--ivory); }
.section-green {
  color: var(--white);
  background: var(--forest);
}

h1, h2, h3, p { margin-top: 0; }

h1, h2 {
  font-family: var(--serif);
  font-weight: 600;
  letter-spacing: -0.035em;
  line-height: 1.12;
}

h1 { font-size: clamp(2.8rem, 5.5vw, 5.1rem); }
h2 { font-size: clamp(2.2rem, 4vw, 3.6rem); }
h3 { font-size: 1.35rem; line-height: 1.3; }

h1 em, h2 em {
  color: var(--forest-soft);
  font-weight: 500;
}

.section-green h2 em,
.eyebrow-light { color: #d7c294; }

p { color: var(--muted); }
.section-green p { color: rgba(255,255,255,.76); }

.announcement {
  color: var(--white);
  background: var(--forest-deep);
  font-size: .78rem;
  letter-spacing: .025em;
}

.announcement-inner {
  min-height: 38px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
}

.announcement a { color: #e5d4ad; }
.announcement a:hover { text-decoration: underline; }

.site-header {
  position: sticky;
  z-index: 50;
  top: 0;
  background: rgba(255,254,250,.96);
  border-bottom: 1px solid var(--line);
  backdrop-filter: blur(16px);
}

.nav-wrap {
  min-height: 86px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  flex-shrink: 0;
}

.brand-mark {
  display: grid;
  width: 42px;
  height: 42px;
  place-items: center;
  border-radius: 50%;
  color: var(--ivory);
  background: var(--forest);
  font-family: var(--serif);
  font-size: 1.65rem;
  font-weight: 600;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.25;
}

.brand-copy strong {
  color: var(--forest);
  font-size: .82rem;
  letter-spacing: .13em;
}

.brand-copy small {
  margin-top: 4px;
  color: var(--muted);
  font-size: .65rem;
}

.main-nav {
  display: flex;
  align-items: center;
  gap: 22px;
  font-size: .82rem;
  font-weight: 600;
}

.main-nav > a:not(.button) {
  color: #48534d;
  transition: color .2s ease;
}

.main-nav > a:hover,
.main-nav > a.active { color: var(--forest-soft); }

.nav-login { margin-left: 3px; }

.menu-toggle {
  display: none;
  width: 42px;
  height: 42px;
  padding: 10px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--white);
  cursor: pointer;
}

.menu-toggle span {
  display: block;
  height: 2px;
  margin: 4px 0;
  background: var(--forest);
}

.button {
  min-height: 50px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  padding: 13px 22px;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: .86rem;
  font-weight: 700;
  line-height: 1.2;
  cursor: pointer;
  transition: transform .2s ease, background .2s ease, border-color .2s ease;
}

.button:hover { transform: translateY(-2px); }

.button-primary {
  color: var(--white);
  background: var(--forest);
}

.button-primary:hover { background: var(--forest-soft); }

.button-outline {
  color: var(--forest);
  background: transparent;
  border-color: #aab8ae;
}

.button-outline:hover {
  background: var(--sage);
  border-color: var(--sage-dark);
}

.button-light {
  color: var(--forest);
  background: var(--ivory);
}

.button-small {
  min-height: 40px;
  padding: 10px 15px;
  font-size: .76rem;
}

.button-full { width: 100%; }

.hero {
  overflow: hidden;
  padding: 94px 0 100px;
  background:
    radial-gradient(circle at 88% 10%, rgba(220,229,217,.7), transparent 34%),
    var(--ivory);
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr .95fr;
  align-items: center;
  gap: 76px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 9px;
  margin-bottom: 22px;
  color: var(--forest-soft);
  font-size: .73rem;
  font-weight: 700;
  letter-spacing: .13em;
  text-transform: uppercase;
}

.eyebrow-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--gold);
}

.hero h1 { max-width: 680px; margin-bottom: 24px; }
.hero-description { max-width: 590px; font-size: 1.08rem; }

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.hero-proof {
  display: flex;
  flex-wrap: wrap;
  gap: 22px;
  margin-top: 35px;
  color: #68736d;
  font-size: .75rem;
  font-weight: 600;
}

.hero-proof span::before {
  content: "✓";
  margin-right: 7px;
  color: var(--forest-soft);
}

.hero-visual {
  position: relative;
  min-height: 500px;
}

.hero-image {
  position: absolute;
  inset: 0 18px 30px 28px;
  border-radius: 220px 220px 18px 18px;
  background:
    linear-gradient(180deg, rgba(18,49,41,.04), rgba(18,49,41,.14)),
    url("https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=1100&q=85") center/cover;
  box-shadow: var(--shadow);
}

.hero-note {
  position: absolute;
  left: -25px;
  bottom: 0;
  width: 265px;
  padding: 22px;
  border: 1px solid rgba(23,63,53,.08);
  border-radius: 12px;
  background: var(--white);
  box-shadow: var(--shadow);
}

.note-label, .hero-note span:last-child {
  display: block;
  color: var(--muted);
  font-size: .72rem;
}

.note-label {
  margin-bottom: 9px;
  color: var(--forest-soft);
  font-size: .63rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.hero-note strong {
  display: block;
  margin-bottom: 7px;
  font-family: var(--serif);
  font-size: 1.25rem;
  line-height: 1.25;
}

.hero-stamp {
  position: absolute;
  top: 22px;
  right: -8px;
  display: grid;
  width: 91px;
  height: 91px;
  place-items: center;
  border: 1px solid rgba(255,255,255,.65);
  border-radius: 50%;
  color: var(--white);
  background: var(--forest);
  font-family: var(--serif);
  font-size: .8rem;
  line-height: 1.15;
  text-align: center;
  transform: rotate(10deg);
}

.audience-strip {
  border-bottom: 1px solid var(--line);
  background: var(--paper);
}

.audience-strip-inner {
  min-height: 82px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  color: var(--forest);
  font-size: .8rem;
  font-weight: 600;
}

.audience-strip-inner > span {
  color: var(--muted);
  font-weight: 500;
}

.split-section {
  display: grid;
  grid-template-columns: 1fr .9fr;
  align-items: center;
  gap: 100px;
}

.split-section h2 { margin-bottom: 24px; }
.split-section p { max-width: 570px; }

.text-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border: 0;
  color: var(--forest-soft);
  background: none;
  font-size: .85rem;
  font-weight: 700;
  text-align: left;
  cursor: pointer;
}

.text-link:hover { text-decoration: underline; }

.stat-panel {
  padding: 36px;
  border: 1px solid #e5e5da;
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: var(--shadow);
}

.stat-item strong {
  display: block;
  color: var(--forest);
  font-family: var(--serif);
  font-size: 3.3rem;
  line-height: 1.1;
}

.stat-item span { color: var(--muted); font-size: .87rem; }
.stat-divider { height: 1px; margin: 24px 0; background: var(--line); }
.stat-source { margin: 25px 0 0; font-size: .68rem; }

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 50px;
  margin-bottom: 42px;
}

.section-heading h2 { margin-bottom: 0; }
.section-heading > p { max-width: 420px; margin-bottom: 4px; }

.audience-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.audience-card {
  min-height: 350px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 25px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--white);
  transition: transform .2s ease, box-shadow .2s ease;
}

.audience-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.audience-card-featured {
  border-color: var(--forest);
  background: var(--forest);
  color: var(--white);
}

.card-number {
  color: var(--muted);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.audience-card-featured .card-number { color: #d7c294; }

.card-icon {
  display: grid;
  width: 48px;
  height: 48px;
  margin: 30px 0 20px;
  place-items: center;
  border-radius: 50%;
  color: var(--forest);
  background: var(--sage);
  font-size: 1.35rem;
}

.audience-card h3 { margin-bottom: 12px; }
.audience-card p { font-size: .85rem; }
.audience-card-featured p { color: rgba(255,255,255,.72); }
.audience-card .text-link { margin-top: auto; }
.audience-card-featured .text-link { color: #e5d4ad; }

.learning-layout {
  display: grid;
  grid-template-columns: 1fr .8fr;
  align-items: center;
  gap: 100px;
}

.learning-copy h2 { max-width: 580px; }
.learning-copy p { max-width: 540px; margin-bottom: 30px; }

.learning-list {
  border-top: 1px solid rgba(255,255,255,.2);
}

.learning-item {
  display: flex;
  align-items: center;
  gap: 22px;
  padding: 21px 0;
  border-bottom: 1px solid rgba(255,255,255,.2);
}

.learning-item > span {
  color: #d7c294;
  font-family: var(--serif);
  font-size: 1.35rem;
}

.learning-item strong, .learning-item small { display: block; }
.learning-item strong { font-family: var(--serif); font-size: 1.25rem; }
.learning-item small { color: rgba(255,255,255,.65); font-size: .8rem; }

.instructor-section { grid-template-columns: .9fr 1fr; }

.instructor-visual { position: relative; padding: 0 28px 28px 0; }

.instructor-image {
  min-height: 450px;
  border-radius: 12px;
  background:
    linear-gradient(180deg, rgba(18,49,41,.03), rgba(18,49,41,.12)),
    url("https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=1000&q=85") center/cover;
}

.image-caption {
  position: absolute;
  right: 0;
  bottom: 0;
  max-width: 250px;
  padding: 18px;
  border-radius: 9px;
  color: var(--forest);
  background: var(--ivory);
  font-family: var(--serif);
  font-size: 1.05rem;
}

.check-list, .light-check-list {
  display: grid;
  gap: 12px;
  padding: 0;
  margin: 28px 0;
  list-style: none;
}

.check-list li::before, .light-check-list li::before {
  content: "✓";
  margin-right: 12px;
  color: var(--forest-soft);
  font-weight: 700;
}

.service-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
}

.service-card {
  min-height: 260px;
  padding: 28px;
  border: 1px solid #e4e5db;
  border-radius: 14px;
  background: var(--paper);
}

.service-index {
  display: block;
  margin-bottom: 32px;
  color: var(--gold);
  font-family: var(--serif);
  font-size: 1.5rem;
}

.service-card p { font-size: .87rem; }

.service-tag {
  display: inline-block;
  margin-top: 16px;
  padding: 6px 10px;
  border-radius: 30px;
  color: var(--forest);
  background: var(--sage);
  font-size: .68rem;
  font-weight: 700;
}

.section-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  margin-top: 34px;
  padding: 25px 28px;
  border: 1px solid #e4e5db;
  border-radius: 12px;
  background: var(--white);
}

.section-cta strong, .section-cta span { display: block; }
.section-cta strong { color: var(--forest); }
.section-cta span { color: var(--muted); font-size: .8rem; }

.partner-layout {
  display: grid;
  grid-template-columns: .9fr 1fr;
  align-items: center;
  gap: 100px;
}

.partner-layout h2 { max-width: 520px; }
.partner-panel {
  padding: 32px;
  border-radius: var(--radius);
  background: var(--ivory);
}

.partner-panel-label {
  margin-bottom: 20px;
  color: var(--forest-soft);
  font-size: .68rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.partner-row {
  display: flex;
  gap: 18px;
  padding: 17px 0;
  border-bottom: 1px solid #e1e2d8;
}

.partner-row > span {
  color: var(--gold);
  font-family: var(--serif);
  font-size: 1.2rem;
}

.partner-row strong, .partner-row small { display: block; }
.partner-row small { color: var(--muted); font-size: .77rem; }
.fine-print { color: #78817b; font-size: .68rem; line-height: 1.5; }
.partner-panel .fine-print { margin: 20px 0 0; }

.access-banner {
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: 50px;
  padding: 45px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--white);
  box-shadow: var(--shadow);
}

.access-banner h2 { max-width: 650px; }
.access-banner p { max-width: 620px; margin-bottom: 0; }

.access-actions {
  display: flex;
  min-width: 230px;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.inquiry-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  align-items: start;
  gap: 20px;
}

.inquiry-grid > div:first-child { padding: 25px 20px 0 0; }
.inquiry-grid h2 { font-size: clamp(2rem, 3vw, 2.8rem); }

.inquiry-note {
  display: flex;
  flex-direction: column;
  gap: 5px;
  padding: 18px;
  border-left: 3px solid var(--gold);
  background: var(--ivory);
}

.inquiry-note strong { color: var(--forest); }
.inquiry-note span { color: var(--muted); font-size: .8rem; }

.lead-form, .access-form {
  padding: 25px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--white);
}

.lead-form h3, .access-form h3 { margin-bottom: 20px; }

.lead-form label, .access-form label {
  display: block;
  margin-bottom: 14px;
  color: #49554e;
  font-size: .75rem;
  font-weight: 700;
}

.lead-form input, .lead-form select,
.access-form input, .access-form select {
  width: 100%;
  min-height: 45px;
  display: block;
  margin-top: 6px;
  padding: 10px 12px;
  border: 1px solid #dce1da;
  border-radius: 7px;
  color: var(--ink);
  background: #fff;
  outline: none;
}

.lead-form input:focus, .lead-form select:focus,
.access-form input:focus, .access-form select:focus {
  border-color: var(--forest-soft);
  box-shadow: 0 0 0 3px rgba(40,92,77,.1);
}

.form-message {
  min-height: 22px;
  margin: 12px 0 0;
  color: var(--forest-soft);
  font-size: .78rem;
}

.site-footer {
  color: var(--white);
  background: var(--forest-deep);
}

.footer-main {
  display: grid;
  grid-template-columns: 1.5fr 1fr 1fr 1fr;
  gap: 45px;
  padding-top: 65px;
  padding-bottom: 55px;
}

.brand-footer .brand-mark {
  color: var(--forest);
  background: var(--ivory);
}

.brand-footer .brand-copy strong { color: var(--white); }
.brand-footer .brand-copy small { color: rgba(255,255,255,.6); }

.footer-brand p {
  max-width: 270px;
  margin-top: 20px;
  color: rgba(255,255,255,.6);
  font-size: .8rem;
}

.footer-column {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
  font-size: .78rem;
}

.footer-column strong {
  margin-bottom: 8px;
  color: #e3d1a8;
}

.footer-column a { color: rgba(255,255,255,.68); }
.footer-column a:hover { color: var(--white); }

.footer-bottom {
  min-height: 65px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  border-top: 1px solid rgba(255,255,255,.15);
  color: rgba(255,255,255,.52);
  font-size: .66rem;
}

/* Teacher resource center */

.teacher-hero {
  overflow: hidden;
  padding: 85px 0 90px;
  background:
    radial-gradient(circle at 80% 20%, rgba(220,229,217,.7), transparent 33%),
    var(--ivory);
}

.teacher-hero-grid {
  display: grid;
  grid-template-columns: 1fr .8fr;
  align-items: center;
  gap: 100px;
}

.teacher-hero h1 { max-width: 700px; }
.teacher-hero p { max-width: 620px; font-size: 1.05rem; }

.teacher-hero-points {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  margin-top: 30px;
  color: var(--forest-soft);
  font-size: .74rem;
  font-weight: 700;
}

.teacher-hero-points span::before {
  content: "✓";
  margin-right: 6px;
  color: var(--gold);
}

.resource-cover-stack {
  position: relative;
  min-height: 430px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.cover {
  position: absolute;
  width: 270px;
  height: 355px;
  display: flex;
  flex-direction: column;
  padding: 26px;
  box-shadow: 0 25px 50px rgba(23,63,53,.17);
}

.cover span, .cover small {
  font-size: .57rem;
  letter-spacing: .12em;
}

.cover strong {
  margin-top: 55px;
  font-family: var(--serif);
  font-size: 1.8rem;
  line-height: 1.1;
}

.cover small { margin-top: 16px; }

.cover-front {
  z-index: 2;
  border: 1px solid rgba(255,255,255,.15);
  color: var(--white);
  background: var(--forest);
  transform: rotate(-5deg) translateX(-30px);
}

.cover-front span { color: #d9c89e; }
.cover-front strong { font-size: 1.65rem; }
.cover-front small { color: rgba(255,255,255,.65); }
.cover-rule { width: 45px; height: 3px; margin-top: 22px; background: var(--gold); }

.cover-footer {
  margin-top: auto;
  color: #d9c89e;
  font-size: .57rem;
  letter-spacing: .12em;
}

.cover-back {
  z-index: 1;
  color: var(--forest);
  background: #e4e8d9;
  transform: rotate(8deg) translate(85px, 12px);
}

.resource-benefits { border-bottom: 1px solid var(--line); }
.benefit-grid {
  min-height: 95px;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  align-items: center;
  gap: 20px;
}

.benefit-grid div {
  display: flex;
  align-items: center;
  gap: 14px;
}

.benefit-grid strong {
  color: var(--gold);
  font-family: var(--serif);
  font-size: 1.45rem;
}

.benefit-grid span { color: var(--forest); font-size: .83rem; font-weight: 700; }

.resource-toolbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 25px;
  margin-bottom: 25px;
}

.resource-count {
  color: var(--forest);
  font-size: .82rem;
  font-weight: 700;
}

.resource-count-note {
  margin-left: 8px;
  color: var(--muted);
  font-size: .75rem;
}

.search-box {
  position: relative;
  width: min(330px, 100%);
}

.search-box input {
  width: 100%;
  min-height: 44px;
  padding: 10px 38px 10px 14px;
  border: 1px solid var(--line);
  border-radius: 7px;
  outline: none;
}

.search-box input:focus { border-color: var(--forest-soft); }

.search-box > span:last-child {
  position: absolute;
  top: 5px;
  right: 13px;
  color: var(--forest);
  font-size: 1.4rem;
}

.resource-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 22px;
}

.resource-card {
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--white);
  transition: transform .2s ease, box-shadow .2s ease;
}

.resource-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
}

.resource-cover {
  min-height: 245px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  padding: 30px;
}

.resource-cover > span {
  font-size: .58rem;
  font-weight: 700;
  letter-spacing: .13em;
}

.resource-cover strong {
  display: block;
  margin: 28px 0 17px;
  font-family: var(--serif);
  font-size: 1.7rem;
  line-height: 1.12;
}

.resource-cover small { font-size: .65rem; }

.resource-cover-green { color: var(--white); background: var(--forest); }
.resource-cover-green > span, .resource-cover-green small { color: #d9c89e; }
.resource-cover-ivory { color: var(--forest); background: #e9e8dc; }
.resource-cover-gold { color: #302a20; background: #d8c29a; }
.resource-cover-sage { color: var(--forest); background: #dce5d9; }
.resource-cover-dark { color: var(--white); background: #283a34; }
.resource-cover-dark > span, .resource-cover-dark small { color: #d9c89e; }

.resource-card-body { padding: 22px; }

.resource-meta {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  color: var(--forest-soft);
  font-size: .61rem;
  font-weight: 700;
  letter-spacing: .08em;
}

.resource-card h3 { margin: 15px 0 10px; font-size: 1.2rem; }
.resource-card p { min-height: 90px; font-size: .8rem; }
.resource-card .text-link { font-size: .78rem; }

.empty-state {
  padding: 35px;
  border: 1px dashed var(--sage-dark);
  border-radius: 12px;
  color: var(--muted);
  text-align: center;
}

.framework-layout {
  display: grid;
  grid-template-columns: 1fr .9fr;
  align-items: center;
  gap: 85px;
}

.framework-card {
  padding: 34px;
  border: 1px solid #e4e5db;
  border-radius: var(--radius);
  background: var(--paper);
  box-shadow: var(--shadow);
}

.framework-label {
  color: var(--forest-soft);
  font-size: .65rem;
  font-weight: 700;
  letter-spacing: .12em;
}

.framework-card > strong {
  display: block;
  margin-top: 15px;
  color: var(--forest);
  font-family: var(--serif);
  font-size: 5rem;
  line-height: 1;
}

.framework-card h3 { margin: 10px 0; }
.framework-card p { font-size: .83rem; }

.framework-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin: 22px 0;
}

.framework-chips span {
  padding: 6px 10px;
  border-radius: 30px;
  color: var(--forest);
  background: var(--sage);
  font-size: .66rem;
  font-weight: 600;
}

.process-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

.process-step {
  padding-top: 22px;
  border-top: 2px solid var(--sage-dark);
}

.process-step > span {
  color: var(--gold);
  font-family: var(--serif);
  font-size: 1.5rem;
}

.process-step h3 { margin: 18px 0 9px; }
.process-step p { font-size: .82rem; }

.educator-access-layout {
  display: grid;
  grid-template-columns: 1fr .8fr;
  align-items: center;
  gap: 100px;
}

.educator-access-layout h2 { max-width: 560px; }
.educator-access-layout > div > p { max-width: 540px; }

.light-check-list li::before { color: #d9c89e; }
.fine-print-light { color: rgba(255,255,255,.55); }

.access-form {
  color: var(--ink);
  box-shadow: 0 20px 50px rgba(0,0,0,.13);
}

.consent-check {
  display: flex !important;
  align-items: flex-start;
  gap: 10px;
  font-weight: 500 !important;
}

.consent-check input {
  width: 16px;
  min-height: 16px;
  margin: 3px 0 0;
  accent-color: var(--forest);
}

.consent-check span { font-size: .72rem; line-height: 1.5; }

.teacher-services-banner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 40px;
  padding: 42px;
  border: 1px solid var(--line);
  border-radius: var(--radius);
  background: var(--ivory);
}

.teacher-services-banner h2 { max-width: 620px; }
.teacher-services-banner p { max-width: 650px; margin-bottom: 0; }

/* Resource preview modal */

.modal {
  position: fixed;
  z-index: 100;
  inset: 0;
  display: none;
  align-items: center;
  justify-content: center;
  padding: 24px;
}

.modal.is-open { display: flex; }

.modal-backdrop {
  position: absolute;
  inset: 0;
  background: rgba(12,29,24,.72);
}

.modal-dialog {
  position: relative;
  z-index: 1;
  width: min(650px, 100%);
  max-height: 85vh;
  overflow-y: auto;
  padding: 38px;
  border-radius: 16px;
  background: var(--paper);
  box-shadow: 0 25px 80px rgba(0,0,0,.25);
}

.modal-dialog h2 { font-size: 2.1rem; }
.modal-close {
  position: absolute;
  top: 15px;
  right: 17px;
  width: 38px;
  height: 38px;
  border: 1px solid var(--line);
  border-radius: 50%;
  color: var(--forest);
  background: var(--white);
  font-size: 1.5rem;
  cursor: pointer;
}

.modal-content-list {
  padding-left: 20px;
  color: var(--muted);
  font-size: .9rem;
}

.modal-content-list li { margin: 8px 0; }
.modal-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 15px; margin-top: 25px; }

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0,0,0,0);
  white-space: nowrap;
  clip-path: inset(50%);
}

[hidden] { display: none !important; }

@media (max-width: 1050px) {
  .main-nav { gap: 13px; font-size: .75rem; }
  .hero-grid, .teacher-hero-grid { gap: 45px; }
  .split-section, .partner-layout, .framework-layout, .educator-access-layout { gap: 55px; }
  .audience-grid { grid-template-columns: repeat(2, 1fr); }
  .inquiry-grid { grid-template-columns: 1fr 1fr; }
  .inquiry-grid > div:first-child { grid-column: 1 / -1; }
}

@media (max-width: 780px) {
  .container { width: min(100% - 34px, 620px); }
  .section { padding: 72px 0; }
  .announcement-inner { min-height: 42px; font-size: .68rem; }
  .nav-wrap { min-height: 72px; }
  .menu-toggle { display: block; }

  .main-nav {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    display: none;
    align-items: stretch;
    flex-direction: column;
    gap: 0;
    padding: 12px 22px 22px;
    border-bottom: 1px solid var(--line);
    background: var(--paper);
    box-shadow: var(--shadow);
  }

  .main-nav.is-open { display: flex; }
  .main-nav > a:not(.button) { padding: 12px 0; }
  .main-nav .button { margin-top: 8px; }
  .hero, .teacher-hero { padding: 65px 0 75px; }
  .hero-grid, .teacher-hero-grid, .split-section, .learning-layout,
  .partner-layout, .framework-layout, .educator-access-layout {
    grid-template-columns: 1fr;
    gap: 45px;
  }

  .hero-visual { min-height: 390px; margin: 0 12px; }
  .hero-image { inset: 0 15px 25px 15px; }
  .hero-note { left: -5px; width: 235px; }
  .hero-stamp { right: 0; }
  .audience-strip-inner { justify-content: flex-start; flex-wrap: wrap; padding: 20px 0; }
  .audience-strip-inner > span { width: 100%; }
  .section-heading { display: block; }
  .section-heading > p { margin-top: 20px; }
  .audience-grid, .service-grid, .resource-grid { grid-template-columns: 1fr 1fr; }
  .audience-card { min-height: 320px; }
  .instructor-visual { max-width: 500px; }
  .instructor-image { min-height: 350px; }
  .section-cta, .access-banner, .teacher-services-banner { align-items: flex-start; flex-direction: column; }
  .access-banner { display: flex; padding: 30px; }
  .inquiry-grid { grid-template-columns: 1fr; }
  .inquiry-grid > div:first-child { grid-column: auto; }
  .footer-main { grid-template-columns: 1fr 1fr; }
  .footer-brand { grid-column: 1 / -1; }
  .footer-bottom { align-items: flex-start; flex-direction: column; justify-content: center; padding: 18px 0; }
  .resource-cover-stack { min-height: 380px; }
  .benefit-grid { grid-template-columns: 1fr 1fr; padding: 20px 0; }
  .process-grid { grid-template-columns: 1fr 1fr; }
  .educator-access-layout { gap: 35px; }
}

@media (max-width: 480px) {
  h1 { font-size: 2.7rem; }
  h2 { font-size: 2.25rem; }
  .brand-copy strong { font-size: .7rem; }
  .brand-copy small { max-width: 180px; font-size: .57rem; }
  .brand-mark { width: 38px; height: 38px; }
  .hero-actions { align-items: stretch; flex-direction: column; }
  .hero-actions .button { width: 100%; }
  .hero-proof { gap: 10px 16px; }
  .hero-visual { min-height: 330px; }
  .hero-note { width: 210px; padding: 16px; }
  .audience-grid, .service-grid, .resource-grid { grid-template-columns: 1fr; }
  .audience-card { min-height: 280px; }
  .stat-panel, .partner-panel { padding: 25px; }
  .section-cta { align-items: stretch; }
  .section-cta .button { width: 100%; }
  .footer-main { grid-template-columns: 1fr 1fr; gap: 30px 18px; }
  .footer-column { font-size: .72rem; }
  .resource-toolbar { align-items: stretch; flex-direction: column; }
  .search-box { width: 100%; }
  .cover { width: 235px; height: 325px; padding: 22px; }
  .cover strong { font-size: 1.5rem; }
  .cover-front { transform: rotate(-5deg) translateX(-18px); }
  .cover-back { transform: rotate(8deg) translate(55px, 12px); }
  .process-grid { gap: 20px; }
  .modal-dialog { padding: 30px 22px; }
  .modal-dialog h2 { font-size: 1.8rem; }
  .modal-actions { align-items: flex-start; flex-direction: column; }
}



5. assets/js/data.js — resource catalog and preview content
This is the content layer. The resource catalog is separated from the page markup so future curriculum documents can be added without rebuilding the interface.

window.CAPHE_DATA = {
  brand: {
    name: "Caphé University",
    focus: "California Financial Literacy & Institutional Learning"
  },

  resources: {
    "starter-kit": {
      title: "California Personal Finance Educator Starter Kit",
      category: "Educator guide",
      description:
        "An introductory resource for educators preparing to plan or teach a California personal finance course.",
      sections: [
        "California personal finance education: legislative and implementation context.",
        "Overview of the 13 statutory personal finance topic areas.",
        "Questions to ask when reviewing an existing course.",
        "Instructor preparation and professional learning checklist.",
        "Course planning and implementation readiness checklist.",
        "Official California source register."
      ],
      note:
        "This Caphé resource is an independent educator guide. It does not replace the California Department of Education's official guidance."
    },

    "course-blueprint": {
      title: "California Personal Finance Course Blueprint",
      category: "Curriculum planning",
      description:
        "A structured planning framework for organizing a course into teachable units and measurable learning objectives.",
      sections: [
        "Course purpose, audience and prerequisites.",
        "Suggested semester scope and sequence.",
        "Unit-level learning objectives.",
        "Lesson planning and classroom activity structures.",
        "Formative and summative assessment planning.",
        "Course review and revision checklist."
      ],
      note:
        "Suggested pacing and instructional structures are planning examples, not state-prescribed course requirements."
    },

    "student-workbook": {
      title: "Student Financial Life Workbook",
      category: "Student workbook",
      description:
        "Applied activities that help students connect financial concepts to everyday decisions.",
      sections: [
        "Understanding a first paycheck.",
        "Comparing bank accounts and account fees.",
        "Creating a personal budget.",
        "Understanding credit, interest and borrowing.",
        "Recognizing consumer risks and financial scams.",
        "Reflecting on financial decisions and future goals."
      ],
      note:
        "Activities use illustrative scenarios. They are educational exercises, not individualized financial advice."
    },

    "alignment-matrix": {
      title: "California 13-Topic Alignment Matrix",
      category: "Alignment tool",
      description:
        "A working matrix for documenting how course objectives, lessons and assessments address applicable statutory topic areas.",
      sections: [
        "Statutory topic reference.",
        "Course learning objective.",
        "Unit and lesson reference.",
        "Student activity or instructional resource.",
        "Assessment evidence.",
        "Coverage review and revision status."
      ],
      note:
        "Use the current California Education Code and official CDE materials as the authority when completing an alignment review."
    },

    "instructor-guide": {
      title: "Instructor & Facilitator Guide",
      category: "Instructor guide",
      description:
        "A practical teaching companion for preparing, facilitating and reviewing financial literacy lessons.",
      sections: [
        "Lesson preparation and teaching sequence.",
        "Classroom discussion prompts.",
        "Common student misconceptions.",
        "Scenario-based facilitation techniques.",
        "Accessibility and learner support considerations.",
        "Reflection, feedback and instructional improvement."
      ],
      note:
        "The guide is an instructional support resource, not a teaching credential or official educator certification."
    }
  }
};



6. assets/js/app.js — navigation, resource search, previews and form handling
The forms currently validate in the browser and show a prototype confirmation. They do not store or transmit personal information. The backend integration point is deliberately kept separate so we can later connect FastAPI, PostgreSQL, n8n and the CRM without rewriting the pages.

(() => {
  "use strict";

  const data = window.CAPHE_DATA || {};

  // Shared footer year
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = new Date().getFullYear();
  });

  // Responsive navigation
  const menuButton = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("is-open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  // Resource library search
  const searchInput = document.querySelector("#resource-search");
  const resourceCards = [...document.querySelectorAll(".resource-card")];
  const emptyState = document.querySelector("#resource-empty");
  const resourceCount = document.querySelector("#resource-count");

  function filterResources() {
    if (!searchInput) return;

    const query = searchInput.value.trim().toLowerCase();
    let visible = 0;

    resourceCards.forEach((card) => {
      const searchable = [
        card.dataset.search || "",
        card.textContent || ""
      ].join(" ").toLowerCase();

      const matches = searchable.includes(query);
      card.hidden = !matches;

      if (matches) visible += 1;
    });

    if (resourceCount) {
      resourceCount.textContent = `${visible} resource${visible === 1 ? "" : "s"}`;
    }

    if (emptyState) {
      emptyState.hidden = visible !== 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", filterResources);
  }

  // Resource preview modal
  const modal = document.querySelector("#resource-modal");
  const modalTitle = document.querySelector("#modal-title");
  const modalContent = document.querySelector("#modal-content");
  const closeModalButtons = document.querySelectorAll("[data-close-modal]");
  let lastFocusedElement = null;

  function openResourcePreview(resourceId, trigger) {
    const resource = data.resources?.[resourceId];

    if (!resource || !modal || !modalTitle || !modalContent) return;

    lastFocusedElement = trigger || document.activeElement;
    modalTitle.textContent = resource.title;

    const description = document.createElement("p");
    description.textContent = resource.description;

    const heading = document.createElement("h3");
    heading.textContent = "What's included";

    const list = document.createElement("ul");
    list.className = "modal-content-list";

    resource.sections.forEach((section) => {
      const item = document.createElement("li");
      item.textContent = section;
      list.appendChild(item);
    });

    const note = document.createElement("p");
    note.className = "fine-print";
    note.textContent = resource.note;

    modalContent.replaceChildren(description, heading, list, note);
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    modal.querySelector(".modal-close")?.focus();
  }

  function closeResourcePreview() {
    if (!modal) return;

    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  document.querySelectorAll(".preview-button").forEach((button) => {
    button.addEventListener("click", () => {
      openResourcePreview(button.dataset.resource, button);
    });
  });

  closeModalButtons.forEach((button) => {
    button.addEventListener("click", closeResourcePreview);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal?.classList.contains("is-open")) {
      closeResourcePreview();
    }
  });

  // Prototype form handling
  // Replace this function with a POST request to the Caphé API.
  async function submitLead(form, formData) {
    /*
      Production integration example:

      const response = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error("Unable to submit the request.");
      }

      return response.json();
    */

    // Intentionally no network request or local storage in this prototype.
    return {
      accepted: true,
      prototype: true
    };
  }

  document.querySelectorAll("[data-lead-form]").forEach((form) => {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const message = form.querySelector(".form-message");
      const submitButton = form.querySelector('button[type="submit"]');

      if (!form.reportValidity()) return;

      const formData = Object.fromEntries(new FormData(form).entries());

      if (message) {
        message.textContent = "Processing your request...";
      }

      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = "Please wait...";
      }

      try {
        const result = await submitLead(form, formData);

        if (result.prototype) {
          if (message) {
            message.textContent =
              "Prototype confirmation: the form validated successfully. " +
              "No information was transmitted or saved. Live registration " +
              "will be available after the Caphé API is connected.";
          }
        }

        form.reset();
      } catch (error) {
        if (message) {
          message.textContent =
            "We could not process this request. Please try again later.";
        }
      } finally {
        if (submitButton) {
          submitButton.disabled = false;
          submitButton.textContent =
            form.id === "educator-registration"
              ? "Request free educator access →"
              : form.id === "sponsor-inquiry"
                ? "Request partnership information"
                : "Submit inquiry";
        }
      }
    });
  });
})();



7. resources/README.md — document publishing rules

# Caphé University Resource Publishing

This directory is reserved for published Caphé-branded educator and student resources.

## Planned resource files

- caphe-california-personal-finance-educator-starter-kit-v1.pdf
- caphe-california-personal-finance-course-blueprint-v1.pdf
- caphe-student-financial-life-workbook-v1.pdf
- caphe-california-13-topic-alignment-matrix-v1.pdf
- caphe-instructor-facilitator-guide-v1.pdf

## Publishing requirements

Before a PDF is published:

1. Confirm the document owner and author.
2. Record source references and applicable California topic areas.
3. Review copyright and redistribution permissions.
4. Check factual accuracy against current official sources.
5. Review accessibility, reading order, headings and document metadata.
6. Add version number and publication date.
7. Add permitted-use and attribution information.
8. Confirm the public download path.
9. Record the document in the Caphé resource registry.

## Resource status

The website currently contains resource descriptions and previews.
The final PDFs must be authored, reviewed and placed in this directory
before public download links are enabled.

## Suggested metadata

- resource_id
- title
- description
- version
- publication_date
- revision_date
- author
- reviewer
- source_register
- california_topic_references
- license
- file_path
- publication_status




8. Run the website locally
From the caphe-university directory:
python -m http.server 8000


Open:
http://localhost:8000


The browser will serve both pages and their shared assets.

For a quick deployment, the static site can be hosted on GitHub Pages or Cloudflare Pages. The forms remain demonstration-only until the backend is connected.
9. Current implementation status
Component	Status
Homepage	Source provided
Teacher Resource Center	Source provided
Responsive navigation	Implemented in source
Resource search	Implemented in source
Resource preview modal	Implemented in source
Educator registration interface	Prototype only
Institutional inquiry form	Prototype only
Sponsor inquiry form	Prototype only
Branded PDF documents	Not yet authored
Moodle account integration	Planned
CRM and n8n integration	Planned

Two implementation details to address before deployment:
1. trust.html and about.html are future pages referenced by the navigation. Either build those pages next or temporarily redirect those links to the relevant homepage sections.
2. The classroom photographs use remote Unsplash image URLs as visual placeholders. Replace them with licensed or Caphé-owned images before production.
10. Next integration milestone: make the funnel operational
The next step is not adding more marketing pages. It is connecting the three conversion paths to one backend.
Caphé lead and access architecture
Website forms and educator registration

Teacher · Institution · Sponsor


FastAPI intake service

Validation · consent · routing · duplicate detection


PostgreSQL

Contacts, organizations, registrations and resource access


n8n

Notifications, onboarding, follow-ups and CRM sync




Caphé operational destinations

Educator workspace · Institutional pipeline · Sponsor pipeline · Moodle


I recommend the following build sequence:
1. Create the PostgreSQL lead, organization and resource registry.
2. Implement POST /api/v1/leads and POST /api/v1/educator-registrations.
3. Connect the forms to FastAPI with server-side validation and consent records.
4. Add educator authentication and role assignment.
5. Connect the educator workspace to the resource library.
6. Add Moodle course access after institutional authorization.
7. Add n8n onboarding and CRM workflows.
This keeps the public website lightweight and the business logic centralized.

The immediate priority is the California Personal Finance Educator Starter Kit. It is the lead magnet, the first demonstration of Caphé's instructional quality, and the bridge between free teacher access and paid professor-led services.