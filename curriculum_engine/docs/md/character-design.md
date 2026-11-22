# Caphé University — Character Design System

SVG sprites stored directly in the game project. Each character is a scalable vector illustration loaded by Phaser and displayed in different poses across all 5 scenes. Artwork is separated from behavior — the game engine controls position, state, and dialogue; the SVG/PNG files control appearance.

## 1. Character Roster

### Ayden — Learner Avatar (Primary)
- **Role:** The player's character. The learner makes all decisions through Ayden.
- **Scenario:** Starting a first job, planning independent living in California.
- **Personality:** Curious, relatable, occasionally uncertain.
- **Age appearance:** 18–20
- **Scenes:** All 5 — Paycheck, Banking, Budget, Unexpected Expense, Review
- **Primary states:** `idle` · `surprised` · `thinking` · `happy`
- **Color token:** teal (`#2E8A9E`)

### Zoey — Financial Coach / Guide
- **Role:** Explains concepts and guides Ayden's decisions. Peer-level, not authoritative.
- **Personality:** Approachable, knowledgeable, nonjudgmental.
- **Scenes:** All 5
- **Primary states:** `explaining` · `celebrating` · `concerned` · `happy`
- **Color token:** gold (`#E8A020`)

### Zari — Banking Representative
- **Role:** Works at First Community Bank. Introduces checking accounts, fees, and banking decisions.
- **Personality:** Professional, clear, helpful.
- **Scenes:** Scene 2 (Banking) only
- **Primary states:** `idle` · `explaining` · `happy` · `concerned`
- **Color token:** blue (`#2a6496`)

### Sam — Supporting Character (Future)
- **Role:** Reserved for future scenes (workplace / employer context).
- **Scenes:** Not yet wired — placeholder in `DialogueSystem.ts`
- **Primary states:** `idle` · `talking`
- **Color token:** green (`#3a7d44`)

---

## 2. Asset Architecture

Artwork is separated from behavior:

```
Character artwork        →  SVG source files / layered illustrations
Character poses          →  idle, talking, explaining, reacting
Character controller     →  position, animation, dialogue, events (CharacterActor.ts)
Phaser component         →  loads artwork and connects it to gameplay
Reusable Caphé character →  games · course videos · worksheets · presentations
```

---

## 3. Project Directory Structure

Aligned with the actual project at `curriculum_engine/games/the_first_paycheck/`:

```
public/
└── assets/
    └── characters/
        ├── ayden/                    ← COMPLETE (8/8 poses, live in game)
        │   ├── source/
        │   │   ├── ayden-idle.svg
        │   │   ├── ayden-talking.svg
        │   │   ├── ayden-thinking.svg
        │   │   ├── ayden-happy.svg
        │   │   ├── ayden-concerned.svg
        │   │   ├── ayden-surprised.svg
        │   │   ├── ayden-explaining.svg
        │   │   └── ayden-celebrating.svg
        │   └── export/               ← PNG exports pending (SVGs load directly for now)
        ├── zoey/                     ← source/ and export/ created; SVG art pending
        │   ├── source/
        │   └── export/
        ├── zari/                     ← source/ and export/ created; SVG art pending
        │   ├── source/
        │   └── export/
        └── sam/                      ← placeholder; not yet wired
            ├── source/
            └── export/

src/
└── characters/
    ├── DialogueSystem.ts       ← exists; CharacterId and CharacterState types live here
    ├── character-config.ts     ← defines CharacterConfig + characters registry
    ├── CharacterActor.ts       ← reusable Phaser character component
    └── CharacterFactory.ts     ← (future) instantiates characters by scene
```

The `source/` directory holds editable SVG master artwork. The `export/` directory holds optimized PNG files for Phaser. SVG stays sharp at any resolution; PNG keeps rendering predictable in Phaser's texture cache.

---

## 4. Character Code

### A. Character states (already in DialogueSystem.ts)

```typescript
// src/characters/DialogueSystem.ts
export type CharacterState =
  | "idle"
  | "talking"
  | "thinking"
  | "happy"
  | "concerned"
  | "surprised"
  | "explaining"
  | "celebrating";
```

### B. Character configuration

`src/characters/character-config.ts`

```typescript
import type { CharacterState } from "./DialogueSystem";

export interface CharacterConfig {
  id: string;
  name: string;
  textures: Record<CharacterState, string>;
  scale: number;
}

export const characters: Record<string, CharacterConfig> = {
  ayden: {
    id: "ayden",
    name: "Ayden",
    scale: 1,
    textures: {
      idle:        "ayden-idle",
      talking:     "ayden-talking",
      thinking:    "ayden-thinking",
      happy:       "ayden-happy",
      concerned:   "ayden-concerned",
      surprised:   "ayden-surprised",
      explaining:  "ayden-explaining",
      celebrating: "ayden-celebrating",
    },
  },
  zoey: {
    id: "zoey",
    name: "Zoey",
    scale: 1,
    textures: {
      idle:        "zoey-idle",
      talking:     "zoey-talking",
      thinking:    "zoey-thinking",
      happy:       "zoey-happy",
      concerned:   "zoey-concerned",
      surprised:   "zoey-surprised",
      explaining:  "zoey-explaining",
      celebrating: "zoey-celebrating",
    },
  },
  zari: {
    id: "zari",
    name: "Zari",
    scale: 1,
    textures: {
      idle:        "zari-idle",
      talking:     "zari-talking",
      thinking:    "zari-thinking",
      happy:       "zari-happy",
      concerned:   "zari-concerned",
      surprised:   "zari-surprised",
      explaining:  "zari-explaining",
      celebrating: "zari-celebrating",
    },
  },
};
```

### C. Reusable character actor

`src/characters/CharacterActor.ts`

```typescript
import Phaser from "phaser";
import type { CharacterConfig } from "./character-config";
import type { CharacterState } from "./DialogueSystem";

export class CharacterActor {
  private sprite: Phaser.GameObjects.Image;
  private currentState: CharacterState = "idle";

  constructor(
    private scene: Phaser.Scene,
    private config: CharacterConfig,
    x: number,
    y: number
  ) {
    this.sprite = scene.add.image(x, y, config.textures.idle);
    this.sprite.setOrigin(0.5, 1);
    this.sprite.setScale(config.scale);
  }

  setState(state: CharacterState): void {
    if (this.currentState === state) return;
    this.currentState = state;
    this.sprite.setTexture(this.config.textures[state]);
  }

  setPosition(x: number, y: number): void {
    this.sprite.setPosition(x, y);
  }

  setVisible(visible: boolean): void {
    this.sprite.setVisible(visible);
  }

  destroy(): void {
    this.sprite.destroy();
  }
}
```

### D. Load character artwork in PreloadScene

```typescript
// src/scenes/PreloadScene.ts — current implementation
// Ayden: all 8 poses, loaded from SVG source directly
const aydenStates = [
  "idle", "talking", "thinking", "happy",
  "concerned", "surprised", "explaining", "celebrating",
] as const;
for (const state of aydenStates) {
  this.load.image(
    `ayden-${state}`,
    `assets/characters/ayden/source/ayden-${state}.svg`,
  );
}
// Zoey + Zari: add equivalent blocks once SVG art is complete.
// Switch path to export/${char}-${state}.png once PNG exports are generated.
```

### E. Add characters to PaycheckScene (example)

```typescript
import { CharacterActor } from "@/characters/CharacterActor";
import { characters } from "@/characters/character-config";

// Inside create():
const ayden = new CharacterActor(this, characters.ayden, 240, 520);
const zoey  = new CharacterActor(this, characters.zoey,  660, 520);

ayden.setState("surprised");
zoey.setState("explaining");
```

---

## 5. Character Design Principles

| Design rule           | Recommendation                                             |
| --------------------- | ---------------------------------------------------------- |
| Camera angle          | Consistent three-quarter or front-facing view              |
| Art style             | Clean, modern 2D illustration                              |
| Character proportions | Consistent across the cast                                 |
| Background            | Transparent (PNG export)                                   |
| Canvas                | 400 × 600 px per pose at 2× for retina                     |
| Clothing              | Consistent between poses; changes only for scene context   |
| Expression            | Change face, hands, and posture without changing identity  |
| File format           | SVG master → PNG export for Phaser                         |
| Animation             | 8 initial states; Rive/Spine integration deferred          |
| Licensing             | Caphé-owned original artwork only                          |

**Production rule:** Create a master SVG with reusable layers (head, eyes, mouth, arms, body). Export each state pose from that master — do not create 8 unrelated drawings. This keeps poses consistent and future animation easier.

---

## 6. Recommended Production Stack

| Tool     | Role                                             | Cost / license     |
| -------- | ------------------------------------------------ | ------------------ |
| Inkscape | Create and edit SVG characters                   | Free, open source  |
| Krita    | Draw character concepts and layered artwork      | Free, open source  |
| Phaser   | Display characters and connect to gameplay       | Free, open source  |
| Rive     | Advanced interactive character animation         | Commercial options |
| Spine    | Skeletal 2D character animation                  | Paid               |

Recommended: Krita + Inkscape + Phaser first. Introduce Rive only after the prototype demonstrates a need for more expressive animation.

---

## 7. Build Sequence (R2 Completion)

| Step  | Task                                                  | Output                                      |
| ----- | ----------------------------------------------------- | ------------------------------------------- |
| R2.1  | Character identity system                             | Appearance, palette, proportions for 3 chars|
| R2.2  | Ayden master SVG + 8 poses                            | `public/assets/characters/ayden/`           |
| R2.3  | Zoey master SVG + 8 poses                             | `public/assets/characters/zoey/`            |
| R2.4  | Implement `CharacterActor.ts` + `character-config.ts` | `src/characters/`                           |
| R2.5  | Wire characters into PaycheckScene + BudgetScene      | Characters replace dialogue-only placeholders|
| R2.6  | Zari SVG + 4 poses (Banking scene only)               | `public/assets/characters/zari/`            |
| R2.7  | Reusable asset library docs                           | Same assets usable in course PDFs, slides   |

---

## 8. Current Status

| Item | Status |
|------|--------|
| `DialogueSystem.ts` — CharacterId: `ayden \| zoey \| zari \| taylor \| sam` | ✅ Done |
| All 5 scenes — characterId + dialogue text updated | ✅ Done |
| All 4 scenario JSONs — character names updated | ✅ Done |
| `public/assets/characters/` — directory structure created | ✅ Done |
| `src/characters/character-config.ts` | ✅ Done |
| `src/characters/CharacterActor.ts` | ✅ Done |
| Ayden — 8 SVG poses, loaded + wired into all 5 scenes | ✅ Done |
| `DialogueSystem.ts` — sprite rendering, idle pre-stage, pose switching | ✅ Done |
| Zoey — 8 SVG poses | ⬜ Next |
| Zari — 4 SVG poses (Banking scene) | ⬜ Pending |
| PNG export from SVG sources | ⬜ Pending (SVG loads directly for now) |
