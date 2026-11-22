Technical Blueprint: District-Level Headless Moodle Financial Literacy Platform

Architecture selected
 Existing Moodle
 Developer-built games

1. Executive architecture decision
The selected deployment is a district-managed, headless Moodle platform with a custom student application and independently deployable financial simulation services.

This means:
- Students never need to navigate the traditional Moodle interface.
- Teachers and administrators retain Moodle's existing administrative capabilities initially.
- Moodle remains the authoritative academic system.
- The custom frontend becomes the primary student experience.
- Financial simulations operate as independent applications.
- EVERFI and other educational publishers are presented through a unified course catalog.
- District-level identity, security, reporting, and access controls govern the entire environment.
I would build this as a modular monolith initially, with independently deployable game services where necessary. Do not start with a large microservices architecture. A district MVP does not need that operational overhead.
Target production architecture
Student / Teacher Experience
Next.js · React · Tailwind · shadcn/ui

Student portal · Teacher portal · Admin dashboard · PWA

HTTPS · OIDC · API

Backend-for-Frontend / Integration Layer
NestJS API

Identity mapping · Moodle adapters · Course catalog · Game orchestration · Grade synchronization

Keycloak

District identity / OIDC

PostgreSQL

Game state / integration data

Redis

Caching / jobs

Worker

Grade sync / events




Moodle

Courses · Enrollment · Gradebook · Quizzes · Completion

Game platform

Budgeting · Credit · Investing · Life simulations

External content

EVERFI · DOE · H5P · Licensed resources

Learning analytics

xAPI · Activity events · District reporting


District infrastructure

Private networking · Backups · Monitoring · Audit logs · FERPA controls


Architectural ownership
Capability	Authoritative system
Student identity	District identity provider
Application identity	Keycloak, federated with district identity
Course enrollment	Moodle
Course structure	Moodle
Grades	Moodle
Quiz attempts	Moodle
Financial game state	Game service
Game scoring	Game service, with verified results sent to Moodle
Course content from publishers	Original publisher
Cross-platform learning events	Learning Record Store
Student dashboard	Next.js application

One distinction: Keycloak should not automatically become a second student directory. The district's existing Microsoft Entra ID, Google Workspace, or other identity provider should remain the identity authority. Keycloak can act as the federation and application access layer if the district needs it.

2. Repository shortlist: what to use, fork, or build
I would divide repositories into four categories:
- Foundation: use directly.
- Reference: study implementation patterns.
- Integration: connect to Moodle.
- Custom: build your own domain-specific application.
The objective is to avoid reinventing infrastructure while retaining ownership of the financial literacy experience.
2.1 Recommended repositories
Repository links are primary project sources. Licensing and compatibility should be checked against the exact version selected for production.
Repository / project	Action	Purpose
Next.js	Use	Student and teacher applications
shadcn/ui	Use	UI components
Tailwind CSS	Use	Design system
NestJS	Use	Integration API
Keycloak	Evaluate	Identity federation
Moodle App	Reference	Moodle API patterns
dnd-kit	Use	Budgeting interactions
Phaser	Use selectively	Advanced 2D simulations
React Flow	Use later	Financial decision-tree builder
SQL LRS	Evaluate	xAPI learning records
Moodle core	Preserve	Existing LMS

Additional technical references:
- Moodle External Services API
- Keycloak documentation
- Next.js self-hosting
- Phaser documentation
- Moodle H5P documentation
Moodle's official application is useful for understanding how to communicate with Moodle externally, but I would not fork it as the foundation of your new frontend. It introduces an Angular/Ionic application architecture when the intended product is a Next.js application. 

moodlehq/moodleapp: The Moodle App · GitHub+2

2.2 My technology choices
Core stack
Selected

Component	Selection
Frontend	Next.js App Router
Language	TypeScript
UI	shadcn/ui
Styling	Tailwind CSS
Drag-and-drop	dnd-kit
Game rendering	Phaser
Charts	Recharts
Backend	NestJS
Database	PostgreSQL
Cache	Redis
Background jobs	BullMQ
Authentication	District IdP + Keycloak if needed
LMS integration	Moodle REST
Learning events	xAPI / SQL LRS
Deployment	Docker
Reverse proxy	Nginx
Monitoring	Prometheus + Grafana + OpenTelemetry


Two important selections:

BullMQ instead of RabbitMQ for the MVP. BullMQ uses Redis and is sufficient for background jobs such as grade synchronization, content imports, and retries. Introduce RabbitMQ only if independent services require more sophisticated message routing.

SQL LRS instead of Learning Locker. Learning Locker's former open-source version stopped active development in 2021. Yet Analytics SQL LRS is a better candidate to evaluate for a self-hosted xAPI implementation. 

Moodle US+1

Phaser should be introduced only when a game needs a game engine. Most budgeting, credit, and investment activities can be implemented as ordinary React applications.

3. Proposed codebase structure
I recommend a monorepo.

This lets one engineering team maintain the frontend, API, game modules, shared contracts, and deployment configuration without maintaining several unrelated repositories.

Use pnpm workspaces and Turborepo.
Repository name
district-financial-learning-platform
Directory architecture
district-financial-learning-platform/
│
├── apps/
│   ├── student-portal/
│   │   ├── app/
│   │   │   ├── dashboard/
│   │   │   ├── courses/
│   │   │   ├── games/
│   │   │   ├── progress/
│   │   │   └── achievements/
│   │   └── components/
│   │
│   ├── teacher-portal/
│   │   ├── app/
│   │   │   ├── dashboard/
│   │   │   ├── classes/
│   │   │   ├── assignments/
│   │   │   └── analytics/
│   │   └── components/
│   │
│   ├── admin-portal/
│   │   ├── users/
│   │   ├── integrations/
│   │   └── configuration/
│   │
│   ├── api/
│   │   ├── modules/
│   │   │   ├── identity/
│   │   │   ├── moodle/
│   │   │   ├── courses/
│   │   │   ├── enrollment/
│   │   │   ├── simulations/
│   │   │   ├── grading/
│   │   │   ├── content/
│   │   │   └── analytics/
│   │   └── workers/
│   │
│   └── games/
│       ├── budget-builder/
│       ├── credit-simulator/
│       ├── investment-simulator/
│       └── life-simulator/
│
├── packages/
│   ├── ui/
│   ├── design-tokens/
│   ├── contracts/
│   ├── auth/
│   ├── moodle-client/
│   ├── game-sdk/
│   ├── scoring/
│   ├── analytics/
│   └── validation/
│
├── moodle/
│   └── local/
│       └── districtbridge/
│
├── infrastructure/
│   ├── docker/
│   ├── nginx/
│   ├── keycloak/
│   ├── database/
│   ├── monitoring/
│   └── deployment/
│
├── docs/
│   ├── architecture/
│   ├── api/
│   ├── data-model/
│   ├── security/
│   └── operations/
│
└── package.json


Why this structure?
Module	Responsibility	Independence
Student portal	Learning experience	High
Teacher portal	Classroom management	High
API	Integration and business logic	Medium
Moodle adapter	LMS-specific operations	High
Game SDK	Common game functionality	High
Individual games	Financial simulations	Very high
Scoring engine	Evaluation rules	High
Analytics	Learning events and reporting	High

The most important design choice is the game-sdk.

Every game should implement the same interface. That means the budgeting game and investment game can be developed independently without creating a different Moodle integration for each one.

4. Moodle integration architecture
The existing Moodle installation should not be modified unnecessarily.

I would create one custom local plugin called:

local_districtbridge

Its purpose is to expose controlled integration functionality and provide a stable contract between Moodle and the custom platform.
4.1 What Moodle already provides
Moodle's External Services framework supports external applications communicating with Moodle through web services. The available API functions depend on the installed version, enabled services, permissions, and plugins. 

Moodle Developer Resources+1

Before developing the plugin, inspect the existing installation:
1. Moodle version and build.
2. Enabled web services.
3. Available API functions.
4. Existing authentication plugins.
5. Course and enrollment structure.
6. Existing gradebook configuration.
7. Installed H5P and LTI plugins.
8. Existing district integrations.
This becomes your compatibility baseline.
4.2 Integration responsibilities
Operation	Moodle	District API
Student enrollment	Source of truth	Read and synchronize
Course list	Source of truth	Cache and present
Course contents	Source of truth	Transform for frontend
Course completion	Source of truth	Read
Quiz attempts	Source of truth	Read approved summaries
Game configuration	Not required	Source of truth
Game state	Not required	Source of truth
Game grade	Receives result	Calculates and submits
Achievements	Optional	Source of truth initially

4.3 Custom Moodle plugin functions
I would define a narrow integration contract.
Function	Purpose
districtbridge_get_courses	Retrieve permitted courses
districtbridge_get_course_content	Retrieve course structure
districtbridge_get_user_context	Map external identity to Moodle user
districtbridge_get_enrollments	Retrieve course enrollment
districtbridge_get_progress	Retrieve completion information
districtbridge_record_game_result	Submit verified simulation result
districtbridge_get_grade_status	Verify synchronization

These are proposed custom external functions, not existing Moodle core API functions.

The plugin should use Moodle's supported internal APIs rather than direct SQL writes to Moodle's gradebook tables.
4.4 Why create a custom plugin?
Without one, you risk spreading Moodle-specific logic throughout your Next.js and NestJS applications.

Instead:
Next.js
   │
   ▼
NestJS
   │
   ▼
Moodle Adapter
   │
   ▼
DistrictBridge Plugin
   │
   ▼
Moodle Core APIs


If Moodle changes versions or the district later migrates to another LMS, you only need to replace the adapter and its contract implementation.
4.5 Moodle API authentication
Use a dedicated integration service account with only the capabilities required by the integration.
- Never expose Moodle web service tokens to the browser.
- Never give the frontend administrator privileges.
- Restrict the API token to the required external service.
- Keep integration secrets in a secrets manager.
- Log API operations without logging sensitive student information.
- Use separate credentials for staging and production.
The frontend should communicate with NestJS. NestJS communicates with Moodle.

5. Identity and single sign-on
This is an important decision because you already have a district Moodle installation.

I would first determine whether the district uses:
- Microsoft Entra ID.
- Google Workspace.
- Active Directory / LDAP.
- Another SAML or OIDC provider.
Then use that existing identity system.
Preferred identity flow
MoodleNestJSDistrict IdP / KeycloakNext.jsStudentMoodleNestJSDistrict IdP / KeycloakNext.jsStudent#chatgpt-mermaid-_r_4sv_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-_r_4sv_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4sv_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4sv_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-_r_4sv_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4sv_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-_r_4sv_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-_r_4sv_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-_r_4sv_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-_r_4sv_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-_r_4sv_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-_r_4sv_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-_r_4sv_ p{margin:0;}#chatgpt-mermaid-_r_4sv_ .actor{stroke:rgb(31, 78, 148);fill:rgb(9, 23, 44);stroke-width:1;}#chatgpt-mermaid-_r_4sv_ rect.actor.outer-path[data-look="neo"]{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ rect.note[data-look="neo"]{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ text.actor>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-_r_4sv_ .actor-line{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ .innerArc{stroke-width:1.5;stroke-dasharray:none;}#chatgpt-mermaid-_r_4sv_ .messageLine0{stroke-width:1.5;stroke-dasharray:none;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ .messageLine1{stroke-width:1.5;stroke-dasharray:2,2;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ [id$="-arrowhead"] path{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ .sequenceNumber{fill:#505050;}#chatgpt-mermaid-_r_4sv_ [id$="-sequencenumber"]{fill:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ [id$="-crosshead"] path{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4sv_ .messageText{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-_r_4sv_ .labelBox{stroke:rgba(255, 255, 255, 0.15);fill:rgb(0, 0, 0);filter:none;}#chatgpt-mermaid-_r_4sv_ .labelText,#chatgpt-mermaid-_r_4sv_ .labelText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-_r_4sv_ .loopText,#chatgpt-mermaid-_r_4sv_ .loopText>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-_r_4sv_ .sectionTitle,#chatgpt-mermaid-_r_4sv_ .sectionTitle>tspan{fill:rgb(237, 237, 237);stroke:none;}#chatgpt-mermaid-_r_4sv_ .loopLine{stroke-width:2px;stroke-dasharray:2,2;stroke:rgba(255, 255, 255, 0.15);fill:rgba(255, 255, 255, 0.15);}#chatgpt-mermaid-_r_4sv_ .note{stroke:rgb(58, 132, 63);fill:rgb(48, 48, 48);}#chatgpt-mermaid-_r_4sv_ .noteText,#chatgpt-mermaid-_r_4sv_ .noteText>tspan{fill:rgb(237, 237, 237);stroke:none;font-weight:normal;}#chatgpt-mermaid-_r_4sv_ .activation0{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-_r_4sv_ .activation1{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-_r_4sv_ .activation2{fill:rgb(48, 48, 48);stroke:hsl(0, 0%, 8.8235294118%);}#chatgpt-mermaid-_r_4sv_ .actorPopupMenu{position:absolute;}#chatgpt-mermaid-_r_4sv_ .actorPopupMenuPanel{position:absolute;fill:rgb(9, 23, 44);box-shadow:0px 8px 16px 0px rgba(0,0,0,0.2);filter:drop-shadow(3px 5px 2px rgb(0 0 0 / 0.4));}#chatgpt-mermaid-_r_4sv_ .actor-man circle,#chatgpt-mermaid-_r_4sv_ line{fill:rgb(9, 23, 44);stroke-width:2px;}#chatgpt-mermaid-_r_4sv_ g rect.rect{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));stroke:rgb(31, 78, 148);}#chatgpt-mermaid-_r_4sv_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node rect,#chatgpt-mermaid-_r_4sv_ [data-look="neo"].cluster rect,#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-_r_4sv_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-_r_4sv_-gradient);stroke-width:1px;}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-_r_4sv_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-_r_4sv_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-_r_4sv_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4sv_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Open student portalRedirect to district loginAuthenticate studentComplete loginAuthorization codeExchange codeCreate secure sessionAuthenticated API requestResolve district identityRead Moodle contextCourses and enrollmentStudent dashboard data





Critical implementation details
1. Use Authorization Code Flow with PKCE.
2. Store session credentials securely on the server.
3. Use HttpOnly, Secure, and appropriate SameSite cookie settings.
4. Use an immutable district identifier for account mapping.
5. Do not match student accounts using email alone.
6. Implement logout and session revocation across the participating systems.
Keycloak supports identity brokering with external OIDC identity providers. It is useful when you need centralized application identity, multiple authentication sources, or independent application clients. 

Keycloak+1

My recommendation: Do not introduce Keycloak if the district's existing identity provider can securely support the portal and Moodle integration directly. Fewer identity systems mean fewer failure points.

6. Game integration architecture
This is the part I would standardize before developing the first simulation.

Each game should be a self-contained module, but all games must follow the same integration contract.
6.1 Standard game lifecycle
#chatgpt-mermaid-_r_4ta_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-_r_4ta_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4ta_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4ta_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-_r_4ta_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-_r_4ta_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-_r_4ta_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-_r_4ta_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-_r_4ta_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-_r_4ta_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ta_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ta_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-_r_4ta_ p{margin:0;}#chatgpt-mermaid-_r_4ta_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .cluster-label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .cluster-label span{color:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-_r_4ta_ .label text,#chatgpt-mermaid-_r_4ta_ span{fill:rgb(237, 237, 237);color:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .node rect,#chatgpt-mermaid-_r_4ta_ .node circle,#chatgpt-mermaid-_r_4ta_ .node ellipse,#chatgpt-mermaid-_r_4ta_ .node polygon,#chatgpt-mermaid-_r_4ta_ .node path{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .rough-node .label text,#chatgpt-mermaid-_r_4ta_ .node .label text,#chatgpt-mermaid-_r_4ta_ .image-shape .label,#chatgpt-mermaid-_r_4ta_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-_r_4ta_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .rough-node .label,#chatgpt-mermaid-_r_4ta_ .node .label,#chatgpt-mermaid-_r_4ta_ .image-shape .label,#chatgpt-mermaid-_r_4ta_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-_r_4ta_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-_r_4ta_ .root .anchor path{fill:rgb(175, 175, 175)!important;stroke-width:0;stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ta_ .arrowheadPath{fill:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ta_ .edgePath .path{stroke:rgb(175, 175, 175);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .flowchart-link{stroke:rgb(175, 175, 175);fill:none;}#chatgpt-mermaid-_r_4ta_ .edgeLabel{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-_r_4ta_ .edgeLabel p{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-_r_4ta_ .edgeLabel rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-_r_4ta_ .labelBkg{background-color:rgba(0, 0, 0, 0.5);}#chatgpt-mermaid-_r_4ta_ .cluster rect{fill:rgb(48, 48, 48);stroke:rgba(255, 255, 255, 0.15);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .cluster text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ .cluster span{color:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(48, 48, 48);border:1px solid rgba(255, 255, 255, 0.15);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-_r_4ta_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ta_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-_r_4ta_ .icon-shape,#chatgpt-mermaid-_r_4ta_ .image-shape{background-color:rgb(0, 0, 0);text-align:center;}#chatgpt-mermaid-_r_4ta_ .icon-shape p,#chatgpt-mermaid-_r_4ta_ .image-shape p{background-color:rgb(0, 0, 0);padding:2px;}#chatgpt-mermaid-_r_4ta_ .icon-shape .label rect,#chatgpt-mermaid-_r_4ta_ .image-shape .label rect{opacity:0.5;background-color:rgb(0, 0, 0);fill:rgb(0, 0, 0);}#chatgpt-mermaid-_r_4ta_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-_r_4ta_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-_r_4ta_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node rect,#chatgpt-mermaid-_r_4ta_ [data-look="neo"].cluster rect,#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-_r_4ta_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-_r_4ta_-gradient);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-_r_4ta_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-_r_4ta_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ta_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-_r_4ta_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ta_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(153, 206, 255);}#chatgpt-mermaid-_r_4ta_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(153, 206, 255);}#chatgpt-mermaid-_r_4ta_ .node tspan[font-weight="normal"],#chatgpt-mermaid-_r_4ta_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-_r_4ta_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .node rect,#chatgpt-mermaid-_r_4ta_ .node circle,#chatgpt-mermaid-_r_4ta_ .node ellipse,#chatgpt-mermaid-_r_4ta_ .node polygon,#chatgpt-mermaid-_r_4ta_ .node path{fill:rgb(0, 40, 77);stroke:rgba(255, 255, 255, 0.1);stroke-width:1px;}#chatgpt-mermaid-_r_4ta_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-_r_4ta_ .mermaid-decision .label-container{fill:rgb(0, 14, 26);stroke:rgb(26, 62, 95);stroke-dasharray:2,2;}#chatgpt-mermaid-_r_4ta_ .edgePaths .flowchart-link{stroke:rgb(175, 175, 175);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-_r_4ta_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ta_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Student opens activityAPI verifies identityLoad game configurationCreate simulation sessionStudent playsSave decisions and stateActivity finished?Calculate scoreEvaluate learning objectivesCreate immutable resultQueue Moodle grade syncVerify grade submissionUpdate student dashboardNoYes





6.2 Common game interface
Every game should implement these methods:
Method	Function
initialize()	Load configuration
start()	Start simulation
saveState()	Save current state
restoreState()	Resume activity
submitAction()	Record student decision
calculateScore()	Calculate final score
complete()	Finalize activity
getResults()	Return assessment results

A TypeScript contract could look like this:

export type GameStatus =
  | "created"
  | "in_progress"
  | "submitted"
  | "graded"
  | "sync_pending"
  | "synced";

export interface GameContext {
  activityId: string;
  sessionId: string;
  studentId: string;
  courseId: string;
  gradeLevel: number;
}

export interface GameResult {
  activityId: string;
  sessionId: string;
  score: number;
  maxScore: number;
  passed: boolean;
  objectives: {
    objectiveId: string;
    score: number;
    maxScore: number;
  }[];
  completedAt: string;
}

export interface FinancialGame {
  initialize(context: GameContext): Promise<void>;
  start(): Promise<void>;
  saveState(): Promise<void>;
  restoreState(): Promise<void>;
  submitAction(action: unknown): Promise<void>;
  calculateScore(): Promise<GameResult>;
  complete(): Promise<GameResult>;
}



This contract gives you a common framework for all financial simulations.

The frontend should not determine the official score. The backend must independently validate submitted decisions and calculate the authoritative result.
6.3 First game: Budget Builder
I would make this the first production simulation.






















13











Game mechanics:
1. Student receives fictional monthly income.
2. Student receives a set of expense cards.
3. Student drags cards into budget categories.
4. Student adjusts spending.
5. An unexpected event appears.
6. Student revises the budget.
7. Game calculates the outcome.
8. Student receives feedback and reflection questions.
Technical components:
Component	Technology
Game interface	React
Drag/drop	dnd-kit
Budget calculations	TypeScript domain service
Visual feedback	Recharts
Game state	Zustand or React state
Persistence	NestJS
Storage	PostgreSQL
Assessment	Scoring package
Grade reporting	Moodle adapter

For this first game, I would not use Phaser. The activity is primarily a financial decision-making interface, not an animated 2D game.
6.4 Second game: Credit Simulator






















7











Student makes decisions about:
- Credit utilization.
- Payment timing.
- Minimum payments.
- Interest.
- Borrowing.
- Debt repayment.
The simulator should show how different decisions affect a fictional credit profile over time.
6.5 Third game: Investment Simulator






















9











Student allocates fictional money across:
- Stocks.
- Bonds.
- Cash.
- Diversified funds.
The engine models risk, market fluctuations, and compound growth.

Do not connect this MVP to real brokerage accounts or live financial trading.

7. Data model and database design
I would use PostgreSQL for the platform's own records.

Moodle retains its own database. The new application must not read or write directly to Moodle's internal database.
7.1 Core entities
Table	Purpose
districts	District configuration
schools	School-level organization
users	Application identity
external_identity_map	District identity to Moodle mapping
courses	Cached Moodle course metadata
course_modules	Cached learning activity metadata
content_providers	EVERFI, DOE, OER
content_items	External learning resources
game_templates	Game definitions
game_activities	Configured game assignments
game_sessions	Student simulation sessions
game_events	Individual student decisions
game_results	Final assessment results
grade_sync_jobs	Moodle synchronization queue
learning_events	xAPI/event records
achievements	Gamification records

7.2 Relationship model
#chatgpt-mermaid-_r_4ut_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-_r_4ut_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4ut_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-_r_4ut_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-_r_4ut_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ut_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-_r_4ut_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-_r_4ut_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-_r_4ut_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-_r_4ut_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-_r_4ut_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-_r_4ut_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ut_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-_r_4ut_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-_r_4ut_ p{margin:0;}#chatgpt-mermaid-_r_4ut_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-_r_4ut_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-_r_4ut_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-_r_4ut_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-_r_4ut_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-_r_4ut_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-_r_4ut_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ut_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-_r_4ut_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-_r_4ut_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-_r_4ut_ .node rect,#chatgpt-mermaid-_r_4ut_ .node circle,#chatgpt-mermaid-_r_4ut_ .node ellipse,#chatgpt-mermaid-_r_4ut_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-_r_4ut_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-_r_4ut_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-_r_4ut_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-_r_4ut_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node rect,#chatgpt-mermaid-_r_4ut_ [data-look="neo"].cluster rect,#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-_r_4ut_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-_r_4ut_-gradient);stroke-width:1px;}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-_r_4ut_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-_r_4ut_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ut_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-_r_4ut_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-_r_4ut_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}DISTRICTSCHOOLUSERIDENTITY_MAPCOURSEGAME_ACTIVITYGAME_TEMPLATEGAME_SESSIONGAME_EVENTGAME_RESULTGRADE_SYNC_JOBcontainsenrollsmapscontainsconfigureslaunchesplaysrecordsproducessubmits





7.3 Important database rules
- Every district-owned record should have a district_id.
- Every student should map to a stable external identifier.
- Every simulation must record its configuration version.
- Every final result should be immutable.
- Every grade synchronization operation should have an idempotency key.
- Every game event should be associated with a session and timestamp.
- Every score should be traceable to a rubric version.
This becomes especially important when teachers change simulation settings after a student has started an activity.
7.4 Example game result
{
  "activity_id": "budget-001",
  "session_id": "session-8921",
  "student_id": "district-user-120",
  "score": 85,
  "max_score": 100,
  "status": "completed",
  "objectives": [
    {
      "objective_id": "needs-wants",
      "score": 90,
      "max_score": 100
    },
    {
      "objective_id": "budget-balance",
      "score": 80,
      "max_score": 100
    }
  ],
  "rubric_version": "1.0",
  "completed_at": "2026-10-31T09:00:00Z"
}


In production, the API derives the student identity from the authenticated session. It must not trust a browser-supplied student_id.

8. Course catalog and external provider integration
The platform needs a unified catalog without requiring every provider to become a Moodle plugin.

I would create a provider adapter architecture.
8.1 Provider adapters
                 COURSE CATALOG
                       |
                       v
                CONTENT SERVICE
                       |
       +---------------+---------------+
       |               |               |
       v               v               v
   Moodle Adapter  EVERFI Adapter   OER Adapter
       |               |               |
       v               v               v
    Moodle          EVERFI        DOE / CFPB


Each adapter returns a normalized content record.

Example:
interface LearningResource {
  id: string;
  provider: string;
  title: string;
  description: string;
  gradeLevels: number[];
  subject: string;
  estimatedMinutes?: number;
  deliveryType:
    | "moodle"
    | "lti"
    | "scorm"
    | "external"
    | "native";
  launchUrl?: string;
  completionMethod:
    | "grade"
    | "completion_event"
    | "provider_report"
    | "manual";
}


8.2 EVERFI integration plan
Do not assume that EVERFI will expose an unrestricted course API.

Ask the publisher or district account representative for:
1. Supported SSO mechanism.
2. Whether LTI 1.3 is available for the district's subscription.
3. Whether SCORM exports are available.
4. Student launch and return URL behavior.
5. Completion and grade reporting methods.
6. API access and licensing permissions.
7. Whether student identifiers can be mapped to district identifiers.
Until these are verified, treat EVERFI as an external provider with a controlled launch workflow.
8.3 DOE / public curriculum
Build a resource ingestion process rather than a complicated API integration initially.

A content administrator can:
- Import approved resource metadata.
- Add links and descriptions.
- Map materials to grade levels.
- Map materials to learning standards.
- Attach activities.
- Configure completion requirements.
The catalog should distinguish between content that is merely linked and content that the district is licensed to reproduce or modify.
8.4 Standards alignment
I would include a standards mapping service from the beginning.

For example:
Financial Literacy
   |
   +-- Budgeting
   |     +-- Income
   |     +-- Fixed expenses
   |     +-- Variable expenses
   |     +-- Savings
   |
   +-- Credit
   |     +-- Credit utilization
   |     +-- Interest
   |     +-- Repayment
   |
   +-- Investing
         +-- Risk
         +-- Diversification
         +-- Compound growth


A student dashboard could then show competency progress rather than just the number of completed courses.

9. API architecture
I recommend REST for the MVP.

GraphQL is not necessary just because the frontend is decoupled. NestJS REST endpoints are easier to document, secure, test, and monitor for this integration workload.
9.1 Proposed API routes
Endpoint	Function
GET /api/v1/me	Current student profile
GET /api/v1/courses	Student course list
GET /api/v1/courses/:id	Course detail
GET /api/v1/courses/:id/progress	Course progress
GET /api/v1/activities	Available activities
POST /api/v1/games/:id/sessions	Start game
GET /api/v1/games/sessions/:id	Resume game
POST /api/v1/games/sessions/:id/actions	Submit decision
POST /api/v1/games/sessions/:id/complete	Complete simulation
GET /api/v1/results/:id	Retrieve results
GET /api/v1/achievements	Retrieve achievements
GET /api/v1/teacher/classes	Teacher class list
GET /api/v1/teacher/classes/:id/analytics	Class analytics

9.2 API security boundaries
API	Access
Student profile	Own identity only
Student grades	Own permitted records
Game sessions	Own sessions
Teacher analytics	Assigned classes only
Course configuration	Authorized teacher
District configuration	District administrator
Moodle integration	Server-to-server only

Implement role-based access control and resource-level authorization. A teacher must not gain access to a different school's students simply by changing a URL identifier.
9.3 API documentation
Use OpenAPI/Swagger generated from NestJS.

Maintain versioned API contracts so the frontend and game modules can be developed independently.

10. Deployment architecture
For an existing district Moodle installation, I would initially deploy the custom platform separately.

Do not put the new application inside Moodle's PHP hosting environment.
Recommended deployment topology
District application environment
Nginx / TLS / Reverse Proxy

Next.js

Student and teacher UI

NestJS

Application API

PostgreSQL

Application database

Redis / Worker

Jobs and cache

Keycloak

Optional identity broker

Observability

Metrics and logs



Existing Moodle infrastructure

Private API access where available


Deployment options
Option	Use case	Recommendation
Docker Compose	Development and demonstration	Start here
Docker on district VM	Initial production pilot	Good MVP deployment
Kubernetes	Multiple services and district-wide scale	Introduce when operationally justified
Managed container platform	District cloud infrastructure	Good if already approved

Next.js supports Node.js and Docker deployments with its full feature set. For self-hosting, its documentation recommends using a reverse proxy in front of the application. 

Next.js+1

I would not deploy Kubernetes solely because the architecture has multiple logical modules. Start with containers and a clearly defined migration path.
Infrastructure requirements
- Separate development, staging, and production environments.
- Encrypted database storage.
- Automated backups and tested restoration.
- Centralized secrets management.
- Network restrictions on Moodle integration endpoints.
- TLS for all external connections.
- Centralized audit logs.
- Database migrations under version control.
- Health checks and deployment rollback.
For monitoring, use:
- Prometheus for metrics.
- Grafana for dashboards.
- Loki for centralized logs.
- OpenTelemetry for application traces.

11. MVP implementation plan
I would organize development around working deliverables, not just technical milestones.

A reasonable planning estimate is 10–14 weeks for a focused MVP, assuming one full-stack engineer, one frontend/game engineer, and access to a Moodle administrator. District procurement, identity approvals, and publisher integrations can extend this timeline.
Phase 0 — Existing Moodle assessment
Week 1
Deliverables
- Moodle version and plugin inventory.
- REST API capability inventory.
- Course and enrollment mapping.
- Identity and SSO assessment.
- Gradebook integration design.
- EVERFI integration requirements.
Acceptance criteria: We can authenticate a test student, identify their Moodle account, retrieve their courses, and determine how to submit a test grade.
Phase 1 — Application foundation
Weeks 2–3
Build:
- Monorepo.
- Next.js student application.
- NestJS API.
- PostgreSQL.
- District authentication.
- Moodle adapter.
- Docker development environment.
- API documentation.
Acceptance criteria: A student signs in and sees actual Moodle courses without visiting the Moodle interface.
Phase 2 — Student portal
Weeks 3–5
Build:
- Student dashboard.
- Course catalog.
- Course detail page.
- Learning activity navigation.
- Progress dashboard.
- Mobile-responsive design.
Acceptance criteria: Students can navigate their courses and launch approved learning resources from one interface.
Phase 3 — Budget Builder
Weeks 5–8
Build:
- Game SDK.
- Drag-and-drop budget allocation.
- Financial rules engine.
- Simulation persistence.
- Scenario events.
- Scoring engine.
- Results and feedback.
- Moodle grade synchronization.
Acceptance criteria: A student completes a budgeting simulation, can resume an unfinished activity, receives a calculated result, and the result is reflected in Moodle.
Phase 4 — Content integrations
Weeks 8–10
Build:
- EVERFI launch adapter.
- DOE/OER resource catalog.
- Content metadata management.
- H5P activity support where appropriate.
- Completion reconciliation.
Acceptance criteria: The student dashboard presents internal and external learning resources consistently, with verified completion behavior.
Phase 5 — Teacher and district reporting
Weeks 10–12
Build:
- Teacher class dashboard.
- Student progress reports.
- Simulation performance.
- Learning objective reporting.
- District-level reporting permissions.
Acceptance criteria: Teachers can see results for their assigned classes without accessing other schools' student records.
Phase 6 — Production hardening
Weeks 12–14
- Accessibility testing.
- Security review.
- Load testing.
- Grade synchronization recovery.
- Backup and restoration testing.
- Monitoring.
- Pilot deployment.
Acceptance criteria: The platform passes the district's security, accessibility, operational, and privacy reviews.
MVP feature priority
Feature	MVP priority
District authentication	Must have
Moodle course integration	Must have
Student dashboard	Must have
Budgeting simulation	Must have
Grade synchronization	Must have
External content catalog	Must have
Teacher reporting	Must have
Credit simulator	Next release
Investment simulator	Next release
Teacher no-code game builder	Later
Full xAPI analytics	Later
Multiplayer financial games	Later


12. Testing and district acceptance criteria
A district implementation should have measurable acceptance criteria.

I would use the following test matrix.
Test	Expected result
Student authentication	Only authorized district users can enter
Account mapping	Correct Moodle account is resolved
Course retrieval	Only permitted courses are shown
Student authorization	Students cannot access other students' sessions
Budget persistence	Session resumes after logout
Score calculation	Server calculates the official score
Grade synchronization	Moodle receives one correct grade
Retry handling	Failed sync does not create duplicate grades
Teacher permissions	Teachers only access assigned classes
Accessibility	Keyboard and assistive technology support
Performance	Dashboard and games meet agreed response targets
Recovery	Backups can be restored successfully

Suggested performance targets
These are proposed engineering targets, not measured results:
- Dashboard API: p95 under 500 ms, excluding Moodle or external provider latency.
- Game action API: p95 under 300 ms.
- Course catalog: cached response under 500 ms.
- Grade synchronization: asynchronous with visible status.
- Initial student portal load: target under 3 seconds on the district's representative devices and network.
Accessibility is especially important for drag-and-drop
Do not make drag-and-drop the only interaction method.

Every budgeting game should support:
- Keyboard-based allocation.
- Accessible select or move controls.
- Screen-reader announcements.
- Visible focus states.
- Color-independent indicators.
- Mobile touch interaction.
The goal should be WCAG 2.2 AA, including testing with actual assistive technologies.

13. Build backlog: first 20 engineering tickets
This is how I would translate the architecture into an actionable development backlog.
ID	Engineering task	Priority
INF-01	Create pnpm/Turborepo monorepo	P0
INF-02	Create Docker Compose environment	P0
AUTH-01	Implement district OIDC authentication	P0
AUTH-02	Implement identity mapping	P0
MOO-01	Inspect existing Moodle web services	P0
MOO-02	Create Moodle API adapter	P0
MOO-03	Create DistrictBridge plugin	P0
MOO-04	Implement course retrieval	P0
MOO-05	Implement grade synchronization	P0
UI-01	Build student application shell	P0
UI-02	Build student dashboard	P0
UI-03	Build course catalog	P0
GAME-01	Define common Game SDK	P0
GAME-02	Build budgeting game interface	P0
GAME-03	Build financial calculation engine	P0
GAME-04	Implement simulation persistence	P0
GAME-05	Implement assessment rubric	P0
GAME-06	Implement Moodle result submission	P0
CONTENT-01	Create provider adapter interface	P1
ANALYTICS-01	Create teacher progress dashboard	P1

I would organize these into four GitHub milestones:
1. M1 - Foundation and Moodle Integration
2. M2 - Student Experience
3. M3 - Financial Simulation MVP
4. M4 - District Pilot

14. Architectural decisions I would lock in
These are the decisions I would put into an Architecture Decision Record (ADR) before coding.
Decision	Selected approach	Reason
Frontend	Next.js	Full control of student experience
Backend	NestJS modular monolith	Structured integration and business logic
Integration	Moodle REST + custom local plugin	Controlled Moodle interface
Authentication	Existing district IdP	Avoid another identity authority
Game architecture	Independent React modules	Reusable simulations
Game rendering	Phaser when required	Avoid unnecessary game-engine complexity
Database	PostgreSQL	Durable simulation state
Background jobs	BullMQ	Reliable grade synchronization
Content integration	Provider adapters	Avoid provider lock-in
Assessment	Moodle gradebook + game scoring	Preserve academic records
Learning analytics	Add xAPI LRS later	Avoid unnecessary MVP complexity
Deployment	Docker	Simple district operations

One additional decision: Use LTI 1.3 when a simulation needs to operate as a portable, independently launched learning tool. Do not force every game through LTI if the student portal already owns the session and can securely orchestrate it.

Moodle supports LTI 1.3 and LTI Advantage, including grade services and deep linking, but the exact platform/tool configuration needs to be tested against the existing Moodle version. 

MoodleDocs+1


15. What the finished MVP should look like
Student Financial Learning Portal








blink.new


My Learning
Student experience

My Courses

Moodle and external learning content

Budget Lab

Interactive budgeting games

Financial Skills

Competency and progress tracking

Achievements

Challenges and milestones



Behind the interface
- Moodle owns academic progress.
- NestJS coordinates services.
- PostgreSQL stores game sessions.
- React runs interactive simulations.
- District identity controls access.
- Grade synchronization connects learning outcomes to Moodle.


16. Immediate next step: establish the implementation baseline
There is one missing technical input that I would not guess: the exact version and configuration of the existing Moodle installation.

Before writing the DistrictBridge plugin, I would inspect the environment.
Moodle implementation baseline
1. Existing Moodle version

Moodle 4.1–4.4

Moodle 4.5

Moodle 5.x

Not sure


2. District identity provider

Microsoft Entra ID

Google Workspace

Active Directory / LDAP

Other

Not sure


3. Moodle hosting

District-managed server

MoodleCloud

Third-party managed hosting

Not sure


4. Initial student population

Under 500

500–2,000

2,000–10,000

Over 10,000


5. Moodle development access

Site administrator and plugin installation access

Developer / server access

API access only

Must request changes from hosting vendor

Generate implementation specification
My proposed first engineering deliverable: A working vertical slice consisting of district login → Next.js student dashboard → actual Moodle course retrieval → one interactive Budget Builder → verified score synchronization to the Moodle gradebook.

That single workflow proves the architecture end-to-end before the team invests in additional games, analytics, or a teacher authoring platform.