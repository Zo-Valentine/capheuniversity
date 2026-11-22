# Caphé University — Financial Literacy Game Design Document



Prototype direction selected

Phaser · 2D · Character-led



# The First Paycheck

Game Design Document · Version 0.1 · Product: Caphé University

## 1. Product concept

The First Paycheck is a browser-based, 2D financial life simulation in which high school learners guide a young adult through their first month of independent financial decision-making.

The learner interacts with characters, receives income, chooses financial products, manages expenses, responds to unexpected events, and evaluates the consequences of their decisions.

The game is not designed as a trivia quiz with cartoon graphics. It is a structured simulation in which learners practice financial decisions in a safe environment.

[Gen Z’s Hidden Alpha in First-Apartment Budgeting: How Capping Rent Fuels Financial Independence and Rainy Day Savings](https://images.openai.com/static-rsc-4/xx2YEvoOmVW8eN--1jVu6MW55L9zm3xcxeaS5MmfTkl70rFluQimoYH3sq0iMTLLuZcvLMYq7jmn3OcuMn9AWS1J2jypUPPLgT18SDclCma4-PDBzSCDKL5gsfEPyTvvdz5c545Sv_O9LRD-yciDXqa8iIeTUaPh2ySUOhVUer8?purpose=inline)

[RESEARCH GAMES — M. R. Trower](https://images.openai.com/static-rsc-4/kG4HiXoCKWpTRmmBplkyxjaQ9Dtr2i7-f7Qlzja4OqOdb2fcDQchlt9kZMDoreemzbFuZu5u4PFRQXhzvRfsDyb-VXJ_sK7_2MXv7WE8_aMxRNLpgaT6lWJgdcQM70Q23o00il_Fjw6SEYHO2AyvVgpP2GLs2fRIaZS6zQEbo9w?purpose=inline)

[Teen's First Paycheck Becomes a Real-World Budgeting Test with Fixed Commute Costs](https://images.openai.com/static-rsc-4/5Ohbdptf_ru1KbyidOFgtly87YFze2C1IIncsMQlStRZsI5wJL6y6cj4pkgxOsfIgyj0nO5PdOu6V_HzlOF40CGBUeM4fV8Mxihzrq9JVeePSKRQi-CL8sMkDa6n0cfaPwL5hsjzp93q1D5BiCWjt5ePk8C_788yfw-oss_Ty8s?purpose=inline)

10

### Product definition

| Attribute            | Specification                             |
| -------------------- | ----------------------------------------- |
| Product              | The First Paycheck                        |
| Platform             | Browser                                   |
| Game engine          | Phaser 3                                  |
| Programming language | JavaScript or TypeScript                  |
| Visual format        | 2D illustrated characters                 |
| Genre                | Life simulation / narrative decision game |
| Audience             | High school learners                      |
| Session duration     | 15–25 minutes for initial prototype       |
| Deployment           | Moodle-embedded or launched activity      |
| Data integration     | Caphé API                                 |
| Learning model       | Scenario-based experiential learning      |

### Core design principle

Every game interaction must have an instructional purpose.

For example, a learner should not simply click a button labeled "Save $100." They should encounter a situation where saving $100 means making a trade-off between an immediate want and a future need.

The game should teach the consequences of decisions, not merely reward a preferred answer.

## 2. Learning objectives and curriculum alignment

The initial game should map to the California personal finance course's statutory topic areas. The first prototype will focus on a subset rather than trying to cover all 13 topics in one game.

Initial learning scope

| Curriculum area      | Learning objective                                            | Game evidence                                      |
| -------------------- | ------------------------------------------------------------- | -------------------------------------------------- |
| Banking              | Compare checking and savings account features and fees        | Learner selects an account based on scenario needs |
| Budgeting            | Construct a budget for independent living                     | Learner allocates income across expenses           |
| Employment           | Distinguish gross pay from net pay                            | Learner interprets a paycheck                      |
| Credit               | Explain interest and borrowing costs                          | Learner compares two borrowing options             |
| Insurance            | Explain the purpose of insurance and risk transfer            | Learner evaluates a simulated coverage choice      |
| Consumer protection  | Recognize common fraud and scam warning signs                 | Learner identifies suspicious requests             |
| Financial well-being | Explain the relationship between financial choices and stress | Learner reflects on trade-offs and uncertainty     |

The first playable release should concentrate on employment, banking, and budgeting. Credit and the other topics can be introduced in later scenarios.

### Measurable learning outcomes

By the end of the initial game, learners should be able to:

1. Identify gross income, deductions, and net income on a sample paycheck.
2. Categorize expenses as fixed, variable, and discretionary.
3. Create a monthly budget that does not exceed available income.
4. Explain why an emergency reserve can reduce financial vulnerability.
5. Compare basic account fees and features.
6. Explain at least one consequence of a financial decision.

Assessment rule: A learner's score should reflect demonstrated understanding and decision quality, not simply how much money remains at the end of the simulation.

## 3. Character system

Characters should be reusable intellectual property owned or appropriately licensed by Caphé. Their dialogue, animations, personality, and educational roles should be configurable independently from the game engine.

### Main characters

[Set of young African American man character in different poses on white background. A happy dark-skinned guy](https://images.openai.com/static-rsc-4/rIDS19hV5grFL4V5w2jONNrjZ5Hy-P0UE7gQqBDwURA7MKj5sFRiZvbnjsL-CHcuxW8MHRtmwt4ywUYFxbz7lF8NcZnyMsuj9MPTxUYDaVaexadDczieqxcJMCD1sn_OWYgmFssyiHHJAiThJjrU4Qg6jkaZVGXbgl87WOSeUE697JMSufP7z1KzqvR7G9Cb?purpose=inline)

Jordan — The learner's avatar

Primary character

- Age: 18–20 in the story.
- Starting a first job and planning independent living.
- Learner makes decisions through Jordan.
- Expressions: confident, confused, concerned, relieved, proud.

[Happy young woman pointing and showing smth with hand. Smiling secretary or businesswoman explaining and presenting.](https://images.openai.com/static-rsc-4/d3H-53J6m84bmqxnfxJJ9y0H2ei4OJQ8_GYKiobKIZ_EeXj32nXErrGcJTEgM0VuY6cJXDUzRBreZe_uVzocFr0obzjaMTmsF0-RqZ_HfZwteeMWWlCGOjPbRdFDuTrkNRnF3aXij-6pUUhyx3ZvyDNPbGfdDGTrYxponpEiFP4cnOzJpVFnXMj3JG54Jjkk?purpose=inline)

Alex — Financial coach

Learning guide

- Explains concepts when learners need help.
- Provides feedback after important decisions.
- Uses questions rather than simply giving answers.
- Can be called on for hints.

[Bank Teller Person Cliparts, Stock Vector and Royalty Free Bank Teller Person Illustrations](https://images.openai.com/static-rsc-4/reHeBCljLBAp7PzcXusc9R8mAt4IaNJhWFLDKDyRbhlZBMjq60689ENMsQ2l79_zRhhdNcZMXDc2Th2RkI4-skUK6pzmZYjD8OsnWF7-Ji1y10Pd05QtP0LQzT-FeAHQCDp86CimmeGe7EGs5vVzb4oE8bhmQZHK5EBC4xLaNvo?purpose=inline)

Morgan — Bank representative

- Explains checking and savings accounts.
- Presents account fees and features.
- Gives learners a comparison activity.

[Property Manager Stock Vector Illustration and Royalty Free Property Manager Clipart](https://images.openai.com/static-rsc-4/lF3YNr9CKNXmoZ1naHfeHFnd5skp-Sgky1TMubo1M5GyJs4iXJIa-WMFTdTMyNsfr21AuFhTWU05QqvwNyV0vRPxj16X3ENM-POH4aGAwd7ZO_ebjI90NvoTXNYf-EXSrOVsIAZrre3kc_Y8mGM5eVjBgxSf47c2ej5d9DM96DE?purpose=inline)

Taylor — Property manager

- Presents rent, deposits, utilities, and lease costs.
- Helps learners understand housing expenses.

[Smiling Teenage Boy Wearing Sweatshirt and Ripped Jeans, Schoolboy, Student, Classmate or Friend Positive Character Cartoon Style Vector Illustration](https://images.openai.com/static-rsc-4/aT5_tX7AiHV6iR1cm4djoEB_jAo5LG5I5n8io-iKwtr1cnTwMroQAPMi2r7EtUHnHyChBB_BHyskB1qdLU8DY7OMuogzWFvhXoz3r0uVe0RVllABgSYkrEpBPOjiPRLkB8_BePtRoacSGEPRgAwDu04BiKlfKy3fG639mrUKUtwCOq99bvbmBZ33h1HWLa4U?purpose=inline)

Sam — Friend

- Introduces social spending decisions.
- Presents realistic peer-pressure scenarios.
- Creates opportunities to practice financial boundaries.

### Character behavior architecture

Each character should have a small, consistent animation library:

| Animation   | Trigger                              |
| ----------- | ------------------------------------ |
| Idle        | Character waiting                    |
| Talking     | Dialogue is active                   |
| Thinking    | Learner is reviewing a decision      |
| Happy       | Positive feedback                    |
| Concerned   | Financial risk or unexpected expense |
| Surprised   | Unexpected event                     |
| Explaining  | Character introduces a concept       |
| Celebrating | Scenario completion                  |

The same character assets can be reused in future games, course videos, printable worksheets, and educator presentations.

Production recommendation: Create characters as vector or layered illustrations first. Export animation-ready assets as SVG, PNG sprite sheets, or a Rive animation, depending on the implementation. Do not commission a complete animation library before testing the first scenario.

## 4. Game world and experience design

The first environment is a simplified town with four interactive locations.

[Map Quiz: Places in Town (directions) (language - places in town - directions)](https://images.openai.com/static-rsc-4/PFAu0oxeRhYDytruKE__3RHhItO5TE0BHnB47zl4tO1MI0de-L-ZILuiKJ_FxgsED6bqzzaniRNGWlVfz-EzNFkweIJ-MNK4H0yBlwjJ2Y0w4dIGQreeTTY60dR6yNVAcrFd8eU4337iX68OtUoZoUlmE7Z4gb078plVy781yIE?purpose=inline)

[AI for students: McKinsey for Kids | McKinsey](https://images.openai.com/static-rsc-4/Dud4slgZxgFSMdPkSdcBDRHZ1H8S4QuC4B6nhUUYyMFO5mUXdeR_gsL04Pb8h2yuhWkTlIe192ISFhzs6najBSJm_yPMU28q-4tickHw9XMyuvitWH0WJU-gmPDAlKlBX8fBuyXobC_vGNKhh0aQqPuhFAJh_9FF0sz9LkawrVI?purpose=inline)

[Bank office interior with large window](https://images.openai.com/static-rsc-4/bX_H1UkqTJULWYGPk_stHgTNxK1D00nStluPHA5cvHG0FHjVFY8g3qx6xpZs3SbAB4ljLLqKJogcVBb-ny5WnX9_ItawAoTKGzmTNhbHC32JK7QfBhr5NWbPYwJtNTJj0YB2XpfOuAdgPiL1WWv1qfPheFmDpUXZLk_uXuYzI75xEUzeyHv4AJ8hGF7RpV9X?purpose=inline)

7

| Location      | Purpose               | Game interaction          |
| ------------- | --------------------- | ------------------------- |
| Workplace     | Earn income           | Review paycheck           |
| Bank          | Manage money          | Compare accounts          |
| Apartment     | Manage living costs   | Pay rent and utilities    |
| Grocery store | Manage daily spending | Make purchasing decisions |

The initial prototype does not need a fully navigable town. Use a simple location-selection screen with clickable locations. This reduces production cost and makes the game easier to understand.

### Learner journey

Scene 1 — First paycheck

Jordan receives a paycheck and learns the difference between gross and net income.

Scene 2 — Choose a bank

Compare two sample account options and their fees.

Scene 3 — Build a budget

Allocate income to housing, food, transportation, savings, and discretionary spending.

Scene 4 — Unexpected expense

Respond to a simulated expense and reconsider the budget.

Scene 5 — Monthly review

Review decisions, financial outcomes, and learning feedback.

## 5. Game mechanics

### A. Core game loop

The repeatable loop is:

`Situation → Information → Decision → Consequence → Feedback → Reflection`

Each scenario follows the same interaction pattern. That makes it possible to develop one game framework and add more financial literacy scenarios without rewriting the entire application.

### B. Budget engine

The budget is the primary interactive mechanic.

For the prototype, use fictional values:

| Income / expense      | Sample amount |
| --------------------- | ------------- |
| Monthly take-home pay | $2,400        |
| Rent                  | $900          |
| Utilities             | $140          |
| Groceries             | $300          |
| Transportation        | $180          |
| Phone                 | $65           |
| Savings target        | $250          |
| Discretionary budget  | $250          |
| Remaining buffer      | $315          |

Illustrative game values, not recommended real-world budgets or cost-of-living guidance.

The learner can adjust spending allocations and immediately see how the available balance changes.

The underlying calculation is:

\\[ \text{Remaining balance} = \text{Net income} - \text{Total allocations} \\]

Game rules:

- The budget cannot silently allocate more money than is available.
- Fixed obligations are distinguished from flexible spending.
- The learner can revise their choices.
- Unexpected expenses trigger a new decision.
- The game explains the trade-offs behind the result.

### C. Decision engine

Each decision should be stored as structured content, rather than hardcoded into the visual interface.

Example:

```
{
  "scenario_id": "banking_001",
  "title": "Choose your first bank account",
  "objective": "Compare account fees and features",
  "options": [
    {
      "id": "account_a",
      "label": "Account A",
      "monthly_fee": 0,
      "minimum_balance": 0,
      "feedback": "This account has no monthly maintenance fee."
    },
    {
      "id": "account_b",
      "label": "Account B",
      "monthly_fee": 12,
      "minimum_balance": 0,
      "feedback": "This account charges a monthly fee. Consider whether its additional features justify the cost."
    }
  ],
  "reflection_question": "Which account better fits the needs described in the scenario?"
}
```

This makes scenarios editable by Caphé's curriculum team without requiring game-engine changes.

### D. Scoring and feedback

I recommend four independent dimensions:

| Dimension             | What it measures                                   |
| --------------------- | -------------------------------------------------- |
| Concept understanding | Does the learner understand the financial concept? |
| Decision reasoning    | Can the learner explain the trade-off?             |
| Financial planning    | Can the learner create a workable plan?            |
| Reflection            | Can the learner recognize consequences and adjust? |

Avoid a single simplistic "financial success" score. A learner who makes a poor initial decision but recognizes and corrects it should still demonstrate learning.

### E. Reward mechanics

Use:

- Milestone badges.
- Scenario completion.
- Character reactions.
- Progress maps.
- Unlockable scenarios.
- Personal reflection summaries.

Avoid:

- Gambling-style mechanics.
- Randomized monetary rewards.
- Leaderboards based on simulated wealth.
- Punishment for learners who need more attempts.
- Real financial product endorsements.

The objective is financial capability, not competition over who accumulates the most simulated money.

## 6. Technical architecture

The architecture should keep three systems separate:

1. Instructional content: What the learner is supposed to learn.
2. Game engine: How the learner interacts with the scenario.
3. Learning record: What the learner did and what they demonstrated.

That separation is important because Caphé will eventually have multiple games and multiple courses.

### Recommended architecture

## Caphé game delivery architecture

Moodle — Course delivery

Course enrollment · Lesson sequence · Game launch · Completion

React — Caphé learning interface

Course navigation · Learner dashboard · Game launch experience

Phaser 2D game application

Scene manager

Locations and transitions

Character system

Dialogue and animation

Decision engine

Choices and consequences

Budget engine

Income and allocations

Scenario configuration and asset files are loaded independently of the game logic.

FastAPI — Integration service

Authentication · Game sessions · Event validation · Results

PostgreSQL

Sessions, progress, attempts, outcomes

Object storage

Illustrations, audio, animation, scenarios

n8n — Operational automation

Notifications · Reporting jobs · Review workflows

### Component responsibilities

| Component      | Responsibility                                     |
| -------------- | -------------------------------------------------- |
| Phaser         | Rendering, interactions, game state                |
| React          | Course interface and launch experience             |
| FastAPI        | Secure API and game session management             |
| PostgreSQL     | Persistent learner progress and assessment records |
| Object storage | Game assets and scenario packages                  |
| Moodle         | Course enrollment, lesson delivery, completion     |
| n8n            | Operational automation, not game-state authority   |

### Integration approach

For the initial prototype, I recommend a standalone Phaser game hosted as a browser application and launched from Moodle.

For the eventual integration:

- Use Moodle's supported LTI integration if a suitable LTI launch workflow is configured.
- Alternatively, use an authenticated launch endpoint and a Caphé API session.
- Use Moodle Web Services for approved course and completion operations.
- Keep learner identity and session permissions on the server.
- Never trust scores or financial outcomes sent directly from the browser without server-side validation.

For reporting, distinguish between:

- Activity completion.
- Number of attempts.
- Decisions made.
- Concept mastery evidence.
- Reflection responses.

A learner completing a game is not automatically evidence that they mastered its subject.

## 7. Game application data model

A modular data structure will make future game development substantially easier.

### Core entities

| Entity               | Purpose                                  |
| -------------------- | ---------------------------------------- |
| `game`               | Defines a game product                   |
| `game_version`       | Tracks released versions                 |
| `scenario`           | Defines an instructional scenario        |
| `scene`              | Defines an environment or location       |
| `character`          | Stores character metadata                |
| `dialogue`           | Stores character conversations           |
| `decision`           | Stores learner decision points           |
| `decision_option`    | Stores available choices                 |
| `learning_objective` | Links the game to curriculum             |
| `game_session`       | Records an individual play session       |
| `game_event`         | Records significant learner interactions |
| `assessment_result`  | Records assessed performance             |

### Example relationship model

\#chatgpt-mermaid-\_r_of\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(237, 237, 237);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_of\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_of\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_of\_ .error-icon{fill:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_of\_ .error-text{fill:rgb(237, 237, 237);stroke:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_of\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_of\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_of\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_of\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_of\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_of\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_of\_ .marker{fill:rgb(175, 175, 175);stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_of\_ .marker.cross{stroke:rgb(175, 175, 175);}#chatgpt-mermaid-\_r_of\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_of\_ p{margin:0;}#chatgpt-mermaid-\_r_of\_ .entityBox{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_of\_ .relationshipLabelBox{fill:rgb(48, 48, 48);opacity:0.7;background-color:rgb(48, 48, 48);}#chatgpt-mermaid-\_r_of\_ .relationshipLabelBox rect{opacity:0.5;}#chatgpt-mermaid-\_r_of\_ .labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_of\_ .edgeLabel{background-color:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_of\_ .edgeLabel .label rect{fill:rgb(0, 0, 0);}#chatgpt-mermaid-\_r_of\_ .edgeLabel .label text{fill:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_of\_ .edgeLabel .label{fill:rgb(31, 78, 148);font-size:14px;}#chatgpt-mermaid-\_r_of\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(237, 237, 237);}#chatgpt-mermaid-\_r_of\_ .edge-pattern-dashed{stroke-dasharray:8,8;}#chatgpt-mermaid-\_r_of\_ .node rect,#chatgpt-mermaid-\_r_of\_ .node circle,#chatgpt-mermaid-\_r_of\_ .node ellipse,#chatgpt-mermaid-\_r_of\_ .node polygon{fill:rgb(9, 23, 44);stroke:rgb(31, 78, 148);stroke-width:1px;}#chatgpt-mermaid-\_r_of\_ .relationshipLine{stroke:rgb(175, 175, 175);stroke-width:1px;fill:none;}#chatgpt-mermaid-\_r_of\_ .marker{fill:none!important;stroke:rgb(175, 175, 175)!important;stroke-width:1;}#chatgpt-mermaid-\_r_of\_ [data-look=neo].labelBkg{background-color:rgba(48, 48, 48, 0.5);}#chatgpt-mermaid-\_r_of\_ .node .neo-node{stroke:rgb(31, 78, 148);}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_of\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_of\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_of\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node .neo-line path{stroke:rgb(31, 78, 148);filter:none;}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_of\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_of\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_of\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_of\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_of\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}GAMEGAME_VERSIONSCENARIOSCENEDIALOGUEDECISIONDECISION_OPTIONLEARNING_OBJECTIVEGAME_SESSIONGAME_EVENTASSESSMENT_RESULTcontainsincludescontainspresentscontainsoffersteacheslaunchesrecordsproduces

### Example game event

```
{
  "event_type": "budget_allocation_changed",
  "game_id": "first_paycheck",
  "scenario_id": "monthly_budget",
  "session_id": "demo-session-001",
  "event_data": {
    "category": "savings",
    "previous_amount": 100,
    "new_amount": 250
  },
  "event_timestamp": "2026-11-06T13:00:00Z"
}
```

Use pseudonymous learner identifiers in the game analytics layer. Keep personally identifiable information in the appropriate institutional identity system, not inside character dialogue, scenario payloads, or analytics events.

For younger learners, also design around institutional privacy requirements, age-appropriate data collection, accessible controls, keyboard navigation, captions, and reduced-motion options.

## 8. Development roadmap

I would build this as six incremental releases.

| Release                        | Work                                                                   | Deliverable                   |
| ------------------------------ | ---------------------------------------------------------------------- | ----------------------------- |
| 1. Instructional specification | Objectives, lesson alignment, scenario and assessment design           | Approved game design document |
| 2. Visual prototype            | Character illustrations, dialogue panels, location screens             | Clickable visual prototype    |
| 3. Playable MVP                | Phaser scenes, budget mechanics, decisions, feedback                   | First complete game           |
| 4. Learning integration        | FastAPI, session persistence, Moodle launch                            | Integrated course activity    |
| 5. Validation                  | Educator review, learner testing, accessibility, assessment validation | Pilot-ready release           |
| 6. Reusable framework          | Scenario editor, reusable character library, additional games          | Caphé Game Studio foundation  |

### MVP acceptance criteria

The first release is ready for pilot consideration when:

- Learner can start and complete a game session.
- Character dialogue and reactions work.
- The paycheck scenario calculates net income correctly.
- The learner can compare two bank accounts.
- The learner can allocate income to budget categories.
- The budget engine prevents invalid allocations.
- An unexpected expense changes the financial scenario.
- The game provides instructional feedback.
- A final learning summary is produced.
- Session progress can be persisted.
- The activity works on desktop and tablet.
- An educator can review the learning evidence.

## 9. Open-source production stack

Here is the actual stack I would use to minimize licensing costs and retain control over the product.

| Function                     | Recommended tool            | Licensing approach                       |
| ---------------------------- | --------------------------- | ---------------------------------------- |
| Game engine                  | Phaser                      | MIT open source                          |
| Development                  | VS Code                     | Free, proprietary                        |
| Character artwork            | Krita                       | GPL open source                          |
| Animation                    | Phaser animations initially | Included in engine                       |
| Advanced character animation | Rive or Spine               | Commercial options                       |
| API                          | FastAPI                     | MIT open source                          |
| Database                     | PostgreSQL                  | PostgreSQL license                       |
| Workflow automation          | n8n                         | Fair-code; review license for deployment |
| Hosting                      | Self-hosted infrastructure  | Infrastructure costs                     |
| Course delivery              | Moodle                      | GPL open source                          |
| Version control              | Git                         | GPL open source                          |
| Automated tests              | Playwright                  | Apache 2.0                               |

One cost-control decision: use Phaser's built-in sprite and animation capabilities first. Add Rive only if the prototype demonstrates that interactive vector characters provide enough value to justify another production dependency.

## 10. The bigger opportunity: Caphé Game Studio

The First Paycheck should become the first product built on a reusable game framework.

Rather than developing every game independently, Caphé can eventually operate a library of reusable game components:

## Caphé Game Studio

Proposed future product architecture

[Exaggerated Animation Characters: Classic Cartoons Reimagined with Fluid Movements | AI Art Generator | Easy-Peasy.AI](https://images.openai.com/static-rsc-4/iIwzPkCuhfHwTHm1gFPBhfJqVzZY7MmEzDaukbe527Xmja8xI7T-IfgjBAO59Uz9JS1aBKXiPvKEOx2vJF_YWUTMvcPca6LW9sS1tXqIelRbCj3TkEyqG79YzF1wi7CuFVVTx91w5PIlQdyBAdgxlFziSS5ju2unhr44Q79db_Q?purpose=inline)

Character library

Characters, expressions, dialogue, animations

[almédia - Scènes d'Argent](https://images.openai.com/static-rsc-4/I3bSXwD3lbV-5AOxhwb_IRYLp1K89i7iR2jaMNFElWZNMKQNGLAPvQTyg3LS7oQxlnZ5-lrlm0qpi6O-Dp1PR6MActtQqCnbinmR33IkEQYM93uDIklw9Y7jG9GFRgsgpnyb5S_3PHGWVmRTjlqJFsvhenY1fHZ3FUn4LzjTMac?purpose=inline)

Scenario library

Choices, events, consequences, branching paths

[FinSense | Devpost](https://images.openai.com/static-rsc-4/kKS3Zj31MGFSYI_M94ZPsgcrq8gpeiCqMtqDCNo9oFuawqyhoaTRg1FNAmfYfJtH21NXGmuCEAVrzGfFiq-dW4tFkK8K1OffgjhbAPfYOWY6mBRakpqStsJu-gX8UrNLZmV4E-Y5_T5DT5UqVCZkIba2Z_kbbyEX0PGqwU6iPOA?purpose=inline)

Mechanics library

Budgeting, scoring, simulations, inventory

[AssessX - AI-Powered Assessment Platform](https://images.openai.com/static-rsc-4/6c97mY0d73D8w31LDQsJsWJhp9kzYvX4KNUo9b6sav-Fg_hMzrO5LZENW4xmWy5oDs1-vpYGpMbH0Dq1iAV6TSkgOYA_TKGt3bmDeyzLsaI-4SkmXwHyeM0DOeCIaWv4E5P88tEHJowktnD8meJjGzs4dD8fR_Lj4-FhLduIPZU?purpose=inline)

Assessment library

Learning objectives, feedback, evidence, reporting

Future game catalog

- The First Paycheck — budgeting and banking.
- Credit Quest — credit and borrowing.
- Scam Detective — fraud and consumer protection.
- Future Builder — investing and long-term planning.
- Career Choices — employment and financial decisions.

This gives Caphé a second product layer beyond its curriculum intelligence and LMS infrastructure: reusable interactive learning experiences that can be licensed, sponsored, and distributed through institutional partners.

## 11. Immediate build specification

I recommend locking the first playable prototype to this scope:

Prototype specification

# The First Paycheck — MVP 0.1

| Element            | Decision                                      |
| ------------------ | --------------------------------------------- |
| Engine             | Phaser                                        |
| Language           | TypeScript                                    |
| View               | 2D, landscape                                 |
| Main character     | Jordan                                        |
| Mentor             | Alex                                          |
| Locations          | Workplace, bank, apartment                    |
| Play duration      | 15–20 minutes                                 |
| Scenarios          | Paycheck, banking, budget, unexpected expense |
| Persistence        | Local prototype first; API later              |
| Deployment         | Browser                                       |
| Course integration | Moodle in a later release                     |

First development milestone

A playable opening sequence: Jordan receives a paycheck, meets Alex, visits the bank, and makes the first financial decisions.

The next implementation artifact should be a Phaser project scaffold, including the game scene structure, TypeScript configuration, character/dialogue components, reusable decision engine, budget calculation module, sample scenario JSON, and a first playable scene.

That is the point where the design document becomes a working software product.