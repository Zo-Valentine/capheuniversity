# The First Paycheck — Game Flow Snapshot
**Version:** 0.1.0  
**Date:** 2026-11-09  
**Stack:** Phaser 3.80.1 · TypeScript 5.4.5 · Vite 5.4.6  
**Canvas:** 960 × 540 px, landscape, FIT + CENTER_BOTH scale mode

---

## Entry Point

```
index.html (project root)
  └── src/main.ts
        └── Phaser.Game({ scene: [...] })
```

The game boots through `PreloadScene`, which loads all assets, then transitions to `CourseSelectScene` (the lobby). From the lobby the player selects a course and enters the first game scene.

---

## Scene Registry (main.ts)

| Order | Key | Purpose |
|---|---|---|
| 0 | `PreloadScene` | Asset loader → routes to lobby |
| 1 | `CourseSelectScene` | Course lobby — 4 cards (1 available) |
| 2 | `MenuButtonScene` | Persistent overlay, "⌂ Courses" top-right |
| 3 | `PaycheckScene` | Scene 1 — Gross vs. Net Pay |
| 4 | `BankingScene` | Scene 2 — Choose a Bank |
| 5 | `BudgetScene` | Scene 3 — Build a Budget |
| 6 | `UnexpectedScene` | Scene 4 — Unexpected Expense |
| 7 | `ReviewScene` | Scene 5 — Monthly Review |

---

## Scene-by-Scene Flow

### PreloadScene
- Loads: 4 scenario JSONs, 8 Ayden SVG poses, 8 Zoey SVG poses (16 textures via `load.image()`)
- On complete: `scene.start("CourseSelectScene")`

### CourseSelectScene
- Static lobby. 4 course cards rendered via `COURSES` array constant.
- Course 01 ("The First Paycheck") is available; 02–04 are locked "Coming Soon".
- "▶ Play Now" button calls `scene.start("PaycheckScene")`.
- No score/budget data passed — PaycheckScene initializes both fresh.

### PaycheckScene (Scene 1)
**Flow:**
1. `create()` → draws background, draws paystub, launches `MenuButtonScene` overlay
2. Plays `paycheck-intro` dialogue (3 lines: Zoey, Ayden, Zoey)
3. `onComplete` → `showPaystubDetail()`
4. Plays `paycheck-detail` dialogue (5 lines: Zoey, Ayden, Zoey, Ayden, Zoey)
5. `onComplete` → awards score, 300ms delay, `showTakeawayCard()`
6. Takeaway card: key concept + 5 deduction pills + "Continue to Scene 2 →" button
7. Button → `goToNextScene()` → `scene.start("BankingScene", { score, budget })`

**Dialogue beats:** 8 total  
**Interactive:** paystub visual (read-only)  
**Score awarded:** concept +2, reasoning +1

### BankingScene (Scene 2)
**Flow:**
1. `create()` → draws background, plays `banking-intro` (2 lines: Zari, Zoey)
2. `onComplete` → `showAccountOptions(scenario)` renders 2 decision cards
3. Player clicks "Select This Account" → `selectAccount()`
4. Score awarded based on preferred/non-preferred choice
5. 300ms delay → `banking-feedback` dialogue (3 lines: Zari, Zoey, Ayden)
6. `onComplete` → 400ms delay → `scene.start("BudgetScene", { score, budget })`

**Dialogue beats:** 5 total  
**Interactive:** 2-option bank account decision card  
**Score awarded:** concept/reasoning +1–2 (preferred) or reflection +1 (non-preferred)

### BudgetScene (Scene 3)
**Flow:**
1. `create()` → draws background, plays `budget-intro` (3 lines: Zoey, Ayden, Zoey)
2. `onComplete` → `drawBudgetTable()` — 7 budget rows with +/− controls
3. Player adjusts allocations and clicks "Confirm My Budget →"
4. If over-budget: `budget-overspent` dialogue (1 line: Zoey), returns to table
5. If valid: `budget-complete` dialogue (2 lines: Zoey, Ayden)
6. `onComplete` → 400ms delay → `scene.start("UnexpectedScene", { score, budget })`

**Dialogue beats:** 5 (normal) / 6 (if over-budget)  
**Interactive:** 7-row budget tool (variable + savings rows adjustable)  
**Score awarded:** planning +2 (≥10% savings), planning +1 (some savings), concept +1

### UnexpectedScene (Scene 4)
**Flow:**
1. `create()` → draws background, draws expense alert card, plays `unexpected-intro` (2 lines: Ayden, Zoey)
2. `onComplete` → `showOptions(scenario)` renders 3-option decision cards
3. Player picks an option → `resolveChoice()` → `unexpected-feedback` (2 lines: Zoey, Ayden)
4. `onComplete` → 400ms delay → `scene.start("ReviewScene", { score, budget })`

**Dialogue beats:** 4 total  
**Interactive:** 3-option expense decision card  
**Score awarded:** planning/concept +2 (preferred) or reflection +1 (non-preferred)

### ReviewScene (Scene 5)
**Flow:**
1. `create()` → draws background, draws score panel, draws budget summary, draws badges
2. Saves session to localStorage as `caphe_last_session`
3. Plays `review-opening` (3 lines: Zoey, Ayden, Zoey)
4. `onComplete` → `drawRestartOption()` renders two buttons

**End buttons:**
- **"↺ Play Again"** (gold) → stops `MenuButtonScene`, starts `PaycheckScene`
- **"⌂ Course Menu"** (teal) → stops `MenuButtonScene`, starts `CourseSelectScene`

**Dialogue beats:** 3 total  
**Interactive:** score display, budget summary, badges, end-game navigation

---

## MenuButtonScene (Persistent Overlay)

- Launched by `PaycheckScene.create()` via `scene.launch("MenuButtonScene")`
- Runs in parallel with all 5 game scenes via Phaser's multi-scene system
- Renders a "⌂ Courses" pill at top-right (depth 500 — above everything)
- On click: stops all game scenes + itself, starts `CourseSelectScene`
- Auto-stops via UPDATE event when no game scene is active

---

## Dialogue System (DialogueSystem.ts)

### Key behavior
- `play(sequence)` starts a sequence; `showLine(index)` renders each line
- Each line shows: character name badge, state color dot, typewriter body text, gold "▶ Next" pill
- First click on "▶ Next" while typing → skips typewriter (shows full text instantly)
- Second click → `advanceLine()` → next line
- When `index >= lines.length`: saves `onComplete`, calls `dismiss()`, then calls `onComplete()`

### Character sprites
- Always staged: Ayden (player character, x=600)
- Staged per sequence: other characters (Zoey x=850, Zari x=850, Taylor x=750, Sam x=750)
- Active speaker: alpha 1.0 — others: alpha 0.35
- Sprites persist between consecutive `play()` calls; destroyed only by `cleanup()`

### Texture loading
- `PreloadScene` loads SVG poses via `this.load.image()` (NOT `load.svg()`)
- `load.svg()` silently fails on complex SVGs with radial gradient `url(#id)` references
- `load.image()` delegates SVG rendering to the browser's native `<img>` renderer

---

## Asset Paths

```
public/
  assets/
    characters/
      ayden/source/   ayden-{idle,talking,thinking,happy,concerned,surprised,explaining,celebrating}.svg
      zoey/source/    zoey-{idle,talking,thinking,happy,concerned,surprised,explaining,celebrating}.svg
  data/
    scenarios/
      paycheck-001.json
      banking-001.json
      budget-001.json
      unexpected-001.json
```

---

## Score Dimensions

| Dimension | Max | Triggers |
|---|---|---|
| concept | varies | Understanding key financial ideas |
| reasoning | varies | Unprompted good-faith questions |
| planning | varies | Budget allocation, savings rate |
| reflection | varies | Completing reflection moments |

Session saved to `localStorage["caphe_last_session"]` as JSON on ReviewScene load.

---

## Courses Roadmap

| ID | Title | Status |
|---|---|---|
| 01 | The First Paycheck | ✅ Complete (MVP 0.1) |
| 02 | Credit & Debt | 🔒 Planned |
| 03 | Taxes & Filing | 🔒 Planned |
| 04 | Investing 101 | 🔒 Planned |

To add a new course: add an entry to `COURSES[]` in `CourseSelectScene.ts`, register the new scene in `main.ts`, and load its assets in `PreloadScene.ts`.
