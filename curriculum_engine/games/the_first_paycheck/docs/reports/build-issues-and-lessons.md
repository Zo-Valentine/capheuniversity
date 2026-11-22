# Build Issues & Architect Lessons — The First Paycheck
**Project:** Caphè University · `curriculum_engine/games/the_first_paycheck`  
**Date recorded:** 2026-11-09  
**Stack:** Phaser 3.80.1 · TypeScript 5.4.5 · Vite 5.4.6 · Node 20+

This report captures every significant issue encountered during the initial build of this game, its root cause, and what an architect must know before rebuilding or extending the system.

---

## CRITICAL — `onComplete` Never Fires (All Scene Transitions Broken)

**Symptom:** After the last dialogue line in any sequence, nothing happens. The scene freezes on whatever background was drawn. No transition, no takeaway card, no score pop — silence.

**Root cause:** `DialogueSystem.showLine()` called `dismiss()` before `onComplete`:

```typescript
// BROKEN — dismiss() nulls currentSequence first
this.dismiss();
this.currentSequence?.onComplete?.();  // currentSequence is null here — never runs
```

`dismiss()` sets `this.currentSequence = null`. The optional chain `?.` then short-circuits to `undefined`. `onComplete` is never called.

**Fix:**
```typescript
// CORRECT — save the callback reference before dismiss
const onComplete = this.currentSequence.onComplete;
this.dismiss();
onComplete?.();
```

**Impact:** This affected every scene in the game. No scene could transition to the next. Every `onComplete` callback — score awards, takeaway cards, auto-advances — was silently dropped. This is the highest-priority bug to guard against in any future `DialogueSystem` refactor.

**File:** `src/characters/DialogueSystem.ts` — `showLine()` method

---

## HIGH — `load.svg()` Silently Produces Empty Textures

**Symptom:** Character sprite loads return HTTP 200, Phaser reports no errors, but no sprite appears on screen.

**Root cause:** Phaser's `load.svg()` rasterizes SVG to canvas via `drawImage()`. SVGs that use `fill="url(#gradientId)"` can silently produce a blank texture in some browser/WebGL configurations because the gradient reference resolves to `none` during canvas rasterization.

**Fix:** Use `load.image()` instead. The browser's native `<img>` renderer handles SVG gradient references correctly. Phaser 3 accepts SVG files in `load.image()`.

```typescript
// BROKEN
this.load.svg("ayden-idle", "assets/characters/ayden/source/ayden-idle.svg");

// CORRECT
this.load.image("ayden-idle", "assets/characters/ayden/source/ayden-idle.svg");
```

**Rule for rebuilds:** Always use `load.image()` for SVG files that contain `radialGradient`, `linearGradient`, or any `fill="url(#...)"` reference. Reserve `load.svg()` only for flat-color SVGs with no gradient references.

**File:** `src/scenes/PreloadScene.ts`

---

## HIGH — `index.html` Must Live at Project Root, Not `public/`

**Symptom:** Vite dev server shows "page not found" or serves a blank page. No game canvas appears.

**Root cause:** Vite with `root: "."` looks for `index.html` at the project root. Files in `publicDir` ("public/") are served as static assets, not as the app entry point. Placing `index.html` inside `public/` means Vite never finds its entry point.

**Fix:** Move `index.html` to the project root (same level as `package.json`, `vite.config.ts`).

```
project-root/
  index.html          ← HERE (not inside public/)
  vite.config.ts
  package.json
  public/
    assets/
    data/
```

**Rule for rebuilds:** `index.html` is always at the Vite `root`, not `publicDir`. Static game assets (SVGs, JSON scenarios, audio) go under `public/`.

---

## MEDIUM — Phaser Multi-Scene Overlay Interaction Model

**Symptom:** A persistent HUD scene (e.g., `MenuButtonScene`) either doesn't render or its buttons don't respond to clicks.

**Context:** Phaser supports launching multiple scenes simultaneously. `scene.launch("MenuButtonScene")` starts it in parallel while the calling scene keeps running. This is used for the "⌂ Courses" button overlay.

**Rules for overlay scenes:**

1. **Launch, don't start.** `scene.start()` replaces the current scene. `scene.launch()` runs alongside it.
2. **Depth controls layering.** The overlay scene's objects need `setDepth(500+)` to render above all game scene objects (characters at depth 50, dialogue at depth 100, takeaway cards at depth 80–83).
3. **Input isolation.** Phaser processes pointer events against all active scenes. An overlay button at depth 500 receives input before lower-depth objects in other scenes — but only if the overlay scene's input plugin is active (`scene.input` must not be disabled).
4. **Stopping scenes.** When returning to the lobby from the overlay button, explicitly stop each game scene with `this.scene.stop(key)` before starting the lobby scene. Failing to stop scenes causes them to continue running in the background (sounds, timers, physics still active).
5. **Auto-cleanup.** The overlay scene watches for game scenes going inactive via `Phaser.Scenes.Events.UPDATE` and stops itself automatically. This prevents zombie overlay scenes.

**File:** `src/scenes/MenuButtonScene.ts`

---

## MEDIUM — Character Sprite Click Interference with Dialogue "Next" Button

**Symptom:** The "▶ Next" button appears visually but doesn't respond to clicks, or requires precise clicking.

**Root cause:** The Zoey sprite is centered at x=850. The original "▶ Next" button was placed at x=860 — directly underneath the Zoey sprite's body. Even though the button is at higher depth (depth 100 via container vs. depth 50 for sprites), the rendered SVG sprite's physical bounding box was overlapping the button's click area.

**Fix:** Move the "▶ Next" button to x=780 (panelX + panelW − 180), keeping it inside the dialogue panel but clear of all character sprites. Also changed it from plain text to a solid gold pill for better visibility and click target size.

**Rule for rebuilds:** When placing interactive elements, check against all CHARACTER_X positions:
- Ayden: x=600 (sprite spans ~470–730)
- Zoey: x=850 (sprite spans ~720–980)
- Zari: x=850 (same as Zoey — they don't appear together currently)

Keep buttons in the x=40–700 range to avoid all character sprite columns.

**File:** `src/characters/DialogueSystem.ts` — `showLine()` method

---

## LOW — Vite Port Conflicts on Restart

**Symptom:** `npm run dev` reports "Port 3000 is in use, trying another one..." and binds to 3001 instead.

**Root cause:** Vite's dev server config sets `port: 3000` but `open: true`. On macOS, some processes (browser tabs, other Node servers) hold port 3000. Vite auto-increments ports when blocked.

**Fix / Workflow:** Always check the terminal output for the actual bound port before opening the browser. Do not assume port 3000 is active. If a stale process holds the port:

```bash
lsof -i :3000 | grep LISTEN   # find the PID
kill <PID>                     # release the port
npm run dev                    # restart cleanly
```

Alternatively, set a less-common port in `vite.config.ts`:

```typescript
server: {
  port: 4200,
  open: true,
},
```

---

## LOW — SVG Texture Loading Verification (No Browser Console Access)

**Symptom:** Cannot verify whether an SVG texture loaded correctly without browser DevTools.

**Diagnostic method used:**
1. `curl -I http://localhost:3001/assets/characters/ayden/source/ayden-idle.svg` — verify HTTP 200
2. Add a `textures.exists(key)` guard in `DialogueSystem.updateCharacterSprite()` — if false, sprite is skipped silently rather than throwing
3. Use `load.image()` (not `load.svg()`) as the reliable loader for gradient SVGs

**Rule:** Always gate sprite creation on `this.scene.textures.exists(key)`. Never assume a texture loaded because the network request succeeded — the rasterization step can still fail silently.

---

## LOW — SVG Body Proportions (Character Art)

**Symptom:** Ayden's character appeared with an oversized shirt/torso relative to head and arms.

**Root cause:** The body path was drawn with shoulders at x=118–282 (164px wide on 400px viewBox = 41% of canvas width). Standard male figure proportion is roughly 25% of canvas width for the torso at this scale.

**Fix applied:** Narrowed to x=150–250 (100px = 25% of canvas). Applied to all 8 poses in a single batch. Shoulder ellipse caps adjusted to match: `rx=14 ry=14` (from `rx=22 ry=18`).

**Rule for future character art:** Keep torso path within x=150–250 on a 400px viewBox for proportionate SVG characters. Character SVG viewBox is always `0 0 400 600`.

---

## Depth Layer Reference

| Object | Depth | Notes |
|---|---|---|
| Scene backgrounds | 0 (default) | drawBackground() — no setDepth |
| Paystub / cards | 0 (default) | Drawn in create() before dialogue |
| Character sprites | 50 | Set in DialogueSystem.initIdleSprites() |
| Dialogue panel container | 100 | Set in DialogueSystem.showLine() |
| Takeaway card overlay | 80–83 | Dim overlay=80, card=81, content=82–83 |
| MenuButtonScene button | 500 | Must clear all game-scene objects |

---

## File Map (Quick Reference)

```
src/
  main.ts                        — Phaser.Game config, scene registry
  config/game.config.ts          — GAME_WIDTH, GAME_HEIGHT, COLORS, FONTS, gameConfig
  characters/
    DialogueSystem.ts            — All dialogue rendering + character sprites
  scenes/
    PreloadScene.ts              — Asset loading, entry routing
    CourseSelectScene.ts         — Course lobby (4 cards)
    MenuButtonScene.ts           — Persistent overlay (⌂ Courses button)
    PaycheckScene.ts             — Scene 1: Gross/Net Pay
    BankingScene.ts              — Scene 2: Choose a Bank
    BudgetScene.ts               — Scene 3: Build a Budget
    UnexpectedScene.ts           — Scene 4: Unexpected Expense
    ReviewScene.ts               — Scene 5: Monthly Review
  engine/
    ScoreEngine.ts               — Point tracking across dimensions
    BudgetEngine.ts              — Budget allocation + calculation
    DecisionEngine.ts            — Scenario decision loading + resolution

public/
  assets/characters/
    ayden/source/                — 8 SVG poses (idle → celebrating)
    zoey/source/                 — 8 SVG poses (idle → celebrating)
  data/scenarios/
    paycheck-001.json
    banking-001.json
    budget-001.json
    unexpected-001.json

docs/
  game-flow-snapshot.md          — Full scene flow reference
  reports/
    build-issues-and-lessons.md  — This file
```
