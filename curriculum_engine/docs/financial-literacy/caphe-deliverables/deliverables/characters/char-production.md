The production direction is set: Caphé Character Studio — a reusable, modern 2D animated character system for Zoey, Ayden, Zari and Keito.

I’m treating this as a shared character library, not four one-off illustrations. The deliverable will be structured around:
1. Four distinct character identities and visual design sheets.
2. A standardized library of reusable poses and facial expressions.
3. An asset manifest so the classroom can load any character and state consistently.
4. A reusable TypeScript character runtime for the headless Caphé UI.
5. Lesson-event integration so characters can explain, encourage, react to answers and guide activities without Caphè LMS controlling their presentation.
One technical distinction: generated visual sheets are reference artwork, not editable vector source files. The production asset specification will separate editable layered SVG artwork from exported animation assets; I won't label a raster image as editable source artwork.
Caphé Character Studio — visual direction
The generated concept boards establish the initial art direction: polished, expressive 2D animation, contemporary clothing, recognizable silhouettes and a shared Caphé visual identity.

The recommended initial character identities are:










Zoey

Curious, confident, encouraging.











Ayden

Analytical, focused, supportive.











Zari

Creative, expressive, resourceful.











Keito

Logical, innovative, thoughtful.


These are proposed character identities, not locked final artwork. The earlier concept boards vary some clothing and details, so the latest four-character direction should become the visual reference before final vector production.
The pose library
I recommend starting with eight full-body poses and six facial expressions per character.
Pose	Classroom purpose
Idle	Default character state
Explaining	Introducing a concept
Pointing	Drawing attention to content
Thinking	Giving learners time to reason
Listening	Receiving a learner response
Celebrating	Correct answer or completed activity
Concerned	Warning or misconception
Encouraging	Hint, retry or supportive feedback

Expressions: neutral, happy, curious, confused, surprised and concerned.

This creates a library of 32 core pose assets and 24 expression references. We can add pose-expression combinations selectively rather than generating every possible combination immediately.
1. Asset and source-artwork architecture
The artwork should be independent of the classroom code. This allows us to replace or improve a character without rewriting the learning interface.
caphe-character-studio/
├── public/
│   └── assets/
│       └── characters/
│           ├── zoey/
│           │   ├── source/
│           │   │   └── zoey-master.svg
│           │   ├── poses/
│           │   ├── expressions/
│           │   └── character.json
│           ├── ayden/
│           ├── zari/
│           └── keito/
├── src/
│   ├── characters/
│   │   ├── types.ts
│   │   ├── registry.ts
│   │   ├── CharacterEngine.ts
│   │   └── useCharacter.ts
│   ├── classroom/
│   │   ├── CharacterStage.tsx
│   │   └── character-stage.css
│   └── integration/
│       └── lessonCharacterEvents.ts
└── package.json


Each master SVG should have named, editable layers for head, hair, facial features, torso, arms, hands, legs, clothing and accessories. The production export process should preserve transparent backgrounds, consistent character proportions, standard canvas dimensions and a documented anchor point.

Important: the generated concept boards are visual references. The editable master SVGs and individual production pose files still need to be authored and exported from Figma or Inkscape. The runtime below is designed to consume those files.
2. Reusable character runtime
The implementation below uses React and TypeScript for the classroom. It does not require Phaser for ordinary lessons. Phaser can be added later for simulations and games.

src/characters/types.ts

export type CharacterId = "zoey" | "ayden" | "zari" | "keito";

export type CharacterPose =
  | "idle"
  | "explaining"
  | "pointing"
  | "thinking"
  | "listening"
  | "celebrating"
  | "concerned"
  | "encouraging";

export type CharacterExpression =
  | "neutral"
  | "happy"
  | "curious"
  | "confused"
  | "surprised"
  | "concerned";

export interface CharacterDefinition {
  id: CharacterId;
  name: string;
  description: string;
  accent: string;
  poses: Record<CharacterPose, string>;
  expressions: Record<CharacterExpression, string>;
  variants?: Partial<Record<string, string>>;
}

export interface CharacterState {
  characterId: CharacterId;
  pose: CharacterPose;
  expression: CharacterExpression;
  dialogue: string;
  isSpeaking: boolean;
}

export type CharacterEvent =
  | { type: "lesson.started" }
  | { type: "hint.requested" }
  | { type: "answer.correct" }
  | { type: "answer.incorrect" }
  | { type: "activity.completed" }
  | { type: "video.paused" }
  | { type: "lesson.completed" };



src/characters/registry.ts

This is the central registry. All lessons reference character IDs rather than importing individual images.

import type {
  CharacterDefinition,
  CharacterId,
  CharacterPose,
  CharacterExpression
} from "./types";

const root = "/assets/characters";

function createCharacter(
  id: CharacterId,
  name: string,
  description: string,
  accent: string
): CharacterDefinition {
  const base = `${root}/${id}`;

  const poses = Object.fromEntries(
    (
      [
        "idle",
        "explaining",
        "pointing",
        "thinking",
        "listening",
        "celebrating",
        "concerned",
        "encouraging"
      ] as CharacterPose[]
    ).map((pose) => [
      pose,
      `${base}/poses/${pose}.webp`
    ])
  ) as Record<CharacterPose, string>;

  const expressions = Object.fromEntries(
    (
      [
        "neutral",
        "happy",
        "curious",
        "confused",
        "surprised",
        "concerned"
      ] as CharacterExpression[]
    ).map((expression) => [
      expression,
      `${base}/expressions/${expression}.webp`
    ])
  ) as Record<CharacterExpression, string>;

  return {
    id,
    name,
    description,
    accent,
    poses,
    expressions,
    variants: {}
  };
}

export const characters: Record<CharacterId, CharacterDefinition> = {
  zoey: createCharacter(
    "zoey",
    "Zoey",
    "Curious, confident and encouraging",
    "#D96F91"
  ),
  ayden: createCharacter(
    "ayden",
    "Ayden",
    "Analytical, focused and supportive",
    "#1C6049"
  ),
  zari: createCharacter(
    "zari",
    "Zari",
    "Creative, expressive and resourceful",
    "#D6A329"
  ),
  keito: createCharacter(
    "keito",
    "Keito",
    "Logical, innovative and thoughtful",
    "#3478B9"
  )
};

export function getCharacter(id: CharacterId) {
  return characters[id];
}



The registry expects these exported files for each character. Missing assets should be caught during the asset validation/build process rather than silently appearing as broken images in the classroom.

src/characters/CharacterEngine.ts

This controls poses, expressions, dialogue and reactions. It is independent of Caphè LMS.

import type {
  CharacterId,
  CharacterPose,
  CharacterExpression,
  CharacterState,
  CharacterEvent
} from "./types";

import { characters } from "./registry";

type Listener = () => void;

const initialState: CharacterState = {
  characterId: "zoey",
  pose: "idle",
  expression: "neutral",
  dialogue: "",
  isSpeaking: false
};

const reactions: Record<
  CharacterEvent["type"],
  {
    pose: CharacterPose;
    expression: CharacterExpression;
    message: string;
  }
> = {
  "lesson.started": {
    pose: "explaining",
    expression: "happy",
    message: "Let's explore this together."
  },
  "hint.requested": {
    pose: "pointing",
    expression: "curious",
    message: "Here's a clue to help you think it through."
  },
  "answer.correct": {
    pose: "celebrating",
    expression: "happy",
    message: "Great work! You've got it."
  },
  "answer.incorrect": {
    pose: "encouraging",
    expression: "happy",
    message: "Good attempt. Let's look at another way."
  },
  "activity.completed": {
    pose: "celebrating",
    expression: "happy",
    message: "You completed the activity!"
  },
  "video.paused": {
    pose: "thinking",
    expression: "curious",
    message: "Take a moment to think about what you learned."
  },
  "lesson.completed": {
    pose: "celebrating",
    expression: "happy",
    message: "Lesson complete. Keep building your skills!"
  }
};

export class CharacterEngine {
  private state: CharacterState = { ...initialState };
  private listeners = new Set<Listener>();
  private dialogueTimer?: ReturnType<typeof setTimeout>;

  getSnapshot = () => this.state;

  subscribe = (listener: Listener) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  private publish() {
    this.listeners.forEach((listener) => listener());
  }

  setCharacter(characterId: CharacterId) {
    if (!characters[characterId]) {
      throw new Error(`Unknown character: ${characterId}`);
    }

    this.update({
      characterId,
      pose: "idle",
      expression: "neutral",
      dialogue: "",
      isSpeaking: false
    });
  }

  play(
    pose: CharacterPose,
    expression: CharacterExpression = "neutral"
  ) {
    this.update({ pose, expression });
  }

  say(message: string, durationMs?: number) {
    this.clearDialogueTimer();

    this.update({
      dialogue: message,
      isSpeaking: true
    });

    if (durationMs && durationMs > 0) {
      this.dialogueTimer = setTimeout(
        () => this.clearDialogue(),
        durationMs
      );
    }
  }

  clearDialogue() {
    this.clearDialogueTimer();

    this.update({
      dialogue: "",
      isSpeaking: false
    });
  }

  reactTo(event: CharacterEvent) {
    const reaction = reactions[event.type];

    this.play(reaction.pose, reaction.expression);
    this.say(reaction.message);
  }

  getAsset() {
    const character = characters[this.state.characterId];
    const variantKey =
      `${this.state.pose}.${this.state.expression}`;

    return (
      character.variants?.[variantKey] ??
      character.poses[this.state.pose]
    );
  }

  dispose() {
    this.clearDialogueTimer();
    this.listeners.clear();
  }

  private update(partial: Partial<CharacterState>) {
    this.state = { ...this.state, ...partial };
    this.publish();
  }

  private clearDialogueTimer() {
    if (this.dialogueTimer) {
      clearTimeout(this.dialogueTimer);
      this.dialogueTimer = undefined;
    }
  }
}



src/characters/useCharacter.ts

import { useEffect, useSyncExternalStore } from "react";
import type { CharacterId } from "./types";
import { CharacterEngine } from "./CharacterEngine";

export function useCharacter(
  engine: CharacterEngine,
  characterId: CharacterId
) {
  const state = useSyncExternalStore(
    engine.subscribe,
    engine.getSnapshot,
    engine.getSnapshot
  );

  useEffect(() => {
    if (state.characterId !== characterId) {
      engine.setCharacter(characterId);
    }
  }, [engine, characterId, state.characterId]);

  return {
    state,
    asset: engine.getAsset(),
    play: engine.play.bind(engine),
    say: engine.say.bind(engine),
    reactTo: engine.reactTo.bind(engine),
    clearDialogue: engine.clearDialogue.bind(engine)
  };
}



src/classroom/CharacterStage.tsx

This is the reusable classroom component. Any lesson can render it with any of the four characters.

import { useMemo } from "react";
import type { CharacterId } from "../characters/types";
import { CharacterEngine } from "../characters/CharacterEngine";
import { useCharacter } from "../characters/useCharacter";
import { getCharacter } from "../characters/registry";
import "./character-stage.css";

interface CharacterStageProps {
  characterId: CharacterId;
  engine?: CharacterEngine;
  compact?: boolean;
  showDialogue?: boolean;
  label?: string;
}

export function CharacterStage({
  characterId,
  engine,
  compact = false,
  showDialogue = true,
  label
}: CharacterStageProps) {
  const localEngine = useMemo(
    () => engine ?? new CharacterEngine(),
    [engine]
  );

  const { state, asset } = useCharacter(
    localEngine,
    characterId
  );

  const character = getCharacter(characterId);

  return (
    <section
      className={`caphe-character-stage ${
        compact ? "is-compact" : ""
      }`}
      aria-label={label ?? `${character.name}, learning companion`}
      style={{
        "--character-accent": character.accent
      } as React.CSSProperties}
    >
      <div className="caphe-character-art">
        <img
          key={asset}
          src={asset}
          alt={`${character.name} is ${state.pose}`}
          className="caphe-character-image"
          draggable={false}
        />
      </div>

      {showDialogue && state.dialogue && (
        <div
          className="caphe-character-dialogue"
          role="status"
          aria-live="polite"
        >
          <strong>{character.name}</strong>
          <p>{state.dialogue}</p>
        </div>
      )}
    </section>
  );
}



src/classroom/character-stage.css

.caphe-character-stage {
  --character-accent: #1c6049;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  width: 100%;
  min-width: 0;
}

.caphe-character-art {
  display: flex;
  align-items: end;
  justify-content: center;
  min-width: 0;
  overflow: hidden;
}

.caphe-character-image {
  display: block;
  width: 100%;
  max-width: 360px;
  max-height: 480px;
  object-fit: contain;
  transform-origin: bottom center;
  animation: caphe-character-enter 280ms ease-out;
}

.caphe-character-dialogue {
  position: relative;
  max-width: 320px;
  padding: 1rem 1.15rem;
  border: 1px solid #e4e7e1;
  border-radius: 18px;
  background: #fffdf8;
  color: #18372d;
  box-shadow: 0 8px 28px rgb(20 40 30 / 8%);
}

.caphe-character-dialogue::before {
  content: "";
  position: absolute;
  left: -8px;
  top: 24px;
  width: 14px;
  height: 14px;
  background: #fffdf8;
  border-left: 1px solid #e4e7e1;
  border-bottom: 1px solid #e4e7e1;
  transform: rotate(45deg);
}

.caphe-character-dialogue strong {
  color: var(--character-accent);
  font-weight: 700;
}

.caphe-character-dialogue p {
  margin: 0.4rem 0 0;
  line-height: 1.55;
}

.caphe-character-stage.is-compact .caphe-character-image {
  max-width: 150px;
  max-height: 210px;
}

@keyframes caphe-character-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@media (prefers-reduced-motion: reduce) {
  .caphe-character-image {
    animation: none;
  }
}

@media (max-width: 640px) {
  .caphe-character-stage {
    flex-direction: column;
  }

  .caphe-character-dialogue {
    max-width: 100%;
  }

  .caphe-character-dialogue::before {
    display: none;
  }
}



src/integration/lessonCharacterEvents.ts

This connects lesson interactions to character behavior.

import type { CharacterEvent } from "../characters/types";
import { CharacterEngine } from "../characters/CharacterEngine";

export function handleLessonCharacterEvent(
  engine: CharacterEngine,
  event: CharacterEvent
) {
  engine.reactTo(event);
}



Example use inside the classroom:

import { useMemo } from "react";
import { CharacterEngine } from "./characters/CharacterEngine";
import { CharacterStage } from "./classroom/CharacterStage";
import { handleLessonCharacterEvent } from "./integration/lessonCharacterEvents";

export function PaycheckLesson() {
  const character = useMemo(
    () => new CharacterEngine(),
    []
  );

  return (
    <main className="lesson">
      <CharacterStage
        characterId="zoey"
        engine={character}
      />

      <h1>Understanding Your First Paycheck</h1>

      <button
        onClick={() =>
          handleLessonCharacterEvent(character, {
            type: "lesson.started"
          })
        }
      >
        Start lesson
      </button>

      <button
        onClick={() =>
          handleLessonCharacterEvent(character, {
            type: "hint.requested"
          })
        }
      >
        Show me a hint
      </button>

      <button
        onClick={() =>
          handleLessonCharacterEvent(character, {
            type: "answer.correct"
          })
        }
      >
        Submit correct answer
      </button>
    </main>
  );
}



The example buttons demonstrate the event interface. In the actual classroom, answer events should be triggered by the validated activity result, not by a learner-controlled button. Caphè LMS remains authoritative for grades and completion.
3. Asset production specification
Each character gets the same asset contract.
Folder	Required files
poses/	Eight standardized pose exports
expressions/	Six facial expression references
source/	Editable layered master SVG
character.json	Identity, asset paths, dimensions and version

Example character manifest:

{
  "id": "zoey",
  "name": "Zoey",
  "version": "1.0.0",
  "style": "caphe-modern-2d",
  "canvas": {
    "width": 1200,
    "height": 1600,
    "background": "transparent"
  },
  "poses": {
    "idle": "poses/idle.webp",
    "explaining": "poses/explaining.webp",
    "pointing": "poses/pointing.webp",
    "thinking": "poses/thinking.webp",
    "listening": "poses/listening.webp",
    "celebrating": "poses/celebrating.webp",
    "concerned": "poses/concerned.webp",
    "encouraging": "poses/encouraging.webp"
  },
  "expressions": {
    "neutral": "expressions/neutral.webp",
    "happy": "expressions/happy.webp",
    "curious": "expressions/curious.webp",
    "confused": "expressions/confused.webp",
    "surprised": "expressions/surprised.webp",
    "concerned": "expressions/concerned.webp"
  }
}



The registry currently expects assets at /assets/characters/.... The production build should validate that every referenced file exists, that dimensions and transparent backgrounds are consistent, and that every character has the required pose set.
4. How we extend this beyond static poses
The first runtime supports pose switching, dialogue and lesson events. We can extend it without changing how lessons request character behavior.
Phase	Capability
1	Pre-generated pose and expression assets
2	Smooth pose transitions and animated dialogue
3	Layered facial animation and mouth movement
4	Character voice and synchronized captions
5	Interactive branching conversations
6	Phaser-powered character simulations

I would use Rive or a custom skeletal animation runtime for the next level of character movement, while keeping the React component as the classroom interface. This avoids forcing every ordinary lesson to run inside a game engine.
5. How this fits the first featured course
Budgeting & Your First Paycheck
Featured course









ainvest.com


1. Understanding your first paycheck
   
   Zoey introduces gross pay, net pay and deductions.
2. Comparing banking options
   
   Ayden explains account features, fees and trade-offs.
3. Building your first budget
   
   Zari guides learners through income and expense allocation.
4. Making financial decisions
   
   Keito helps learners reason through unexpected expenses and alternatives.

This is a proposed instructional assignment of characters; it is not a requirement that each character remain tied to one subject. Any character can be selected by course authors through configuration.
6. Production sequence
1. Lock the character bible: final appearance, clothing, colors, proportions, personality and accessibility considerations.
2. Create four master illustrations: editable layered vector source for each character.
3. Produce pose sheets: eight poses per character, with six expression references.
4. Export the assets: consistent transparent files, naming, dimensions and manifests.
5. Implement the runtime: React component, state machine, event adapter and reduced-motion support.
6. Integrate the classroom: Budgeting & Your First Paycheck, then reuse the same runtime in future courses.
7. Add advanced animation: Rive or skeletal animation once the initial pose system is validated.
Architecture decision: keep the character engine in the Caphé frontend, keep character artwork in a versioned asset library, and keep Caphè LMS focused on learning records. That separation gives Caphé control over the instructional experience without duplicating Caphè LMS's LMS responsibilities.

The code above is a reusable runtime foundation, not yet a deployed production package: it still needs the authored SVG/export assets, project dependency setup, automated asset validation, integration tests and connection to the actual classroom events API