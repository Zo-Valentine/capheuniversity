import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";

export type CharacterId = "ayden" | "zoey" | "zari" | "taylor" | "sam";
export type CharacterState = "idle" | "talking" | "thinking" | "happy" | "concerned" | "surprised" | "explaining" | "celebrating";

export interface DialogueLine {
  characterId: CharacterId;
  text: string;
  state: CharacterState;
  /** If provided, show a hint button that reveals this text */
  hint?: string;
}

export interface DialogueSequence {
  id: string;
  lines: DialogueLine[];
  onComplete?: () => void;
}

const CHARACTER_NAMES: Record<CharacterId, string> = {
  ayden:   "Ayden",
  zoey:    "Zoey",
  zari:    "Zari",
  taylor:  "Taylor",
  sam:     "Sam",
};

const CHARACTER_COLORS: Record<CharacterId, number> = {
  ayden:   COLORS.teal,
  zoey:    COLORS.gold,
  zari:    0x2a6496,
  taylor:  0x5a3e85,
  sam:     0x3a7d44,
};

// Fixed x positions for character sprites (anchored bottom-center, y = GAME_HEIGHT)
const CHARACTER_X: Record<CharacterId, number> = {
  ayden:  600,
  zoey:   850,
  zari:   850,
  taylor: 750,
  sam:    750,
};
const CHARACTER_SPRITE_SCALE = 0.65;

/**
 * DialogueSystem renders dialogue panels in a Phaser scene.
 * When a texture named `${characterId}-${state}` exists in the texture cache
 * (loaded by PreloadScene), the character sprite is shown and updated per line.
 * Falls back to text-only if the texture is absent (safe during incremental art build).
 */
export class DialogueSystem {
  private scene: Phaser.Scene;
  private container: Phaser.GameObjects.Container | null = null;
  private currentSequence: DialogueSequence | null = null;
  private currentLineIndex = 0;
  private isTyping = false;
  private typewriterTimer: Phaser.Time.TimerEvent | null = null;
  private characterSprites: Map<CharacterId, Phaser.GameObjects.Image> = new Map();

  constructor(scene: Phaser.Scene) {
    this.scene = scene;
  }

  play(sequence: DialogueSequence): void {
    this.currentSequence = sequence;
    this.currentLineIndex = 0;
    this.initIdleSprites(sequence);
    this.showLine(0);
  }

  /** Stage idle sprites so characters are visible before they speak.
   *  Ayden (player character) is always staged if the texture exists.
   *  Other characters are staged only when they appear in this sequence. */
  private initIdleSprites(sequence: DialogueSequence): void {
    const toStage = new Set<CharacterId>(["ayden"]);
    for (const line of sequence.lines) toStage.add(line.characterId);

    for (const characterId of toStage) {
      if (this.characterSprites.has(characterId)) continue;
      const idleKey = `${characterId}-idle`;
      if (!this.scene.textures.exists(idleKey)) continue;

      const x = CHARACTER_X[characterId];
      const sprite = this.scene.add.image(x, GAME_HEIGHT, idleKey);
      sprite.setOrigin(0.5, 1);
      sprite.setScale(CHARACTER_SPRITE_SCALE);
      sprite.setDepth(50);
      sprite.setAlpha(0.35);
      this.characterSprites.set(characterId, sprite);
    }
  }

  private showLine(index: number): void {
    if (!this.currentSequence) return;
    const line = this.currentSequence.lines[index];
    if (!line) {
      const onComplete = this.currentSequence.onComplete;
      this.dismiss();
      onComplete?.();
      return;
    }

    this.destroyPanel();
    this.updateCharacterSprite(line.characterId, line.state);
    this.container = this.scene.add.container(0, 0);
    this.container.setDepth(100);

    const panelY = GAME_HEIGHT - 160;
    const panelW = GAME_WIDTH - 80;
    const panelH = 140;
    const panelX = 40;

    // Panel background
    const bg = this.scene.add.graphics();
    bg.fillStyle(COLORS.dark, 0.92);
    bg.fillRoundedRect(panelX, panelY, panelW, panelH, 10);
    bg.lineStyle(2, CHARACTER_COLORS[line.characterId] ?? COLORS.teal, 1);
    bg.strokeRoundedRect(panelX, panelY, panelW, panelH, 10);
    this.container.add(bg);

    // Character name badge
    const nameBg = this.scene.add.graphics();
    nameBg.fillStyle(CHARACTER_COLORS[line.characterId] ?? COLORS.teal, 1);
    nameBg.fillRoundedRect(panelX + 16, panelY - 14, 100, 24, 6);
    this.container.add(nameBg);

    const nameText = this.scene.add.text(panelX + 66, panelY - 2, CHARACTER_NAMES[line.characterId], {
      fontFamily: FONTS.ui,
      fontSize: "12px",
      color: "#ffffff",
      fontStyle: "bold",
    }).setOrigin(0.5, 1);
    this.container.add(nameText);

    // State indicator dot
    const stateColor = this.getStateColor(line.state);
    const dot = this.scene.add.graphics();
    dot.fillStyle(stateColor, 1);
    dot.fillCircle(panelX + 130, panelY - 2, 5);
    this.container.add(dot);

    // Dialogue text (typewriter effect)
    const bodyText = this.scene.add.text(panelX + 20, panelY + 20, "", {
      fontFamily: FONTS.body,
      fontSize: "15px",
      color: "#F5EFE0",
      wordWrap: { width: panelW - 100 },
      lineSpacing: 4,
    });
    this.container.add(bodyText);

    // "Next" button — kept left of Zoey sprite (x≈720) to avoid overlap
    const nextBtn = this.scene.add.text(panelX + panelW - 180, panelY + panelH - 16, "▶  Next", {
      fontFamily: FONTS.ui,
      fontSize: "13px",
      color: "#0D1F2D",
      fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 14, right: 14, top: 7, bottom: 7 },
    }).setOrigin(1, 1).setInteractive({ useHandCursor: true });
    nextBtn.on("pointerover", () => nextBtn.setAlpha(0.75));
    nextBtn.on("pointerout",  () => nextBtn.setAlpha(1));
    nextBtn.on("pointerdown", () => {
      if (this.isTyping) {
        this.skipTypewriter(bodyText, line.text);
      } else {
        this.advanceLine();
      }
    });
    this.container.add(nextBtn);

    this.startTypewriter(bodyText, line.text);
  }

  private startTypewriter(textObj: Phaser.GameObjects.Text, fullText: string): void {
    this.isTyping = true;
    let i = 0;
    this.typewriterTimer = this.scene.time.addEvent({
      delay: 22,
      repeat: fullText.length - 1,
      callback: () => {
        textObj.setText(fullText.substring(0, ++i));
        if (i >= fullText.length) this.isTyping = false;
      },
    });
  }

  private skipTypewriter(textObj: Phaser.GameObjects.Text, fullText: string): void {
    this.typewriterTimer?.destroy();
    textObj.setText(fullText);
    this.isTyping = false;
  }

  private advanceLine(): void {
    if (!this.currentSequence) return;
    this.currentLineIndex++;
    this.showLine(this.currentLineIndex);
  }

  dismiss(): void {
    this.destroyPanel();
    this.currentSequence = null;
    // Sprites intentionally kept alive so characters remain visible between
    // consecutive play() calls within the same scene. Call cleanup() on scene shutdown.
  }

  /** Destroy all sprites. Call from the scene's shutdown/destroy lifecycle. */
  cleanup(): void {
    this.destroyPanel();
    this.destroyCharacterSprites();
    this.currentSequence = null;
  }

  private destroyPanel(): void {
    this.typewriterTimer?.destroy();
    this.container?.destroy(true);
    this.container = null;
  }

  private updateCharacterSprite(characterId: CharacterId, state: CharacterState): void {
    const textureKey = `${characterId}-${state}`;
    if (!this.scene.textures.exists(textureKey)) return;

    const x = CHARACTER_X[characterId];
    let sprite = this.characterSprites.get(characterId);

    if (!sprite) {
      sprite = this.scene.add.image(x, GAME_HEIGHT, textureKey);
      sprite.setOrigin(0.5, 1);
      sprite.setScale(CHARACTER_SPRITE_SCALE);
      sprite.setDepth(50);
      this.characterSprites.set(characterId, sprite);
    } else {
      sprite.setTexture(textureKey);
    }

    // Active speaker full brightness; others dimmed
    for (const [id, spr] of this.characterSprites) {
      spr.setAlpha(id === characterId ? 1.0 : 0.35);
    }
  }

  private destroyCharacterSprites(): void {
    for (const sprite of this.characterSprites.values()) {
      sprite.destroy();
    }
    this.characterSprites.clear();
  }

  private getStateColor(state: CharacterState): number {
    const map: Record<CharacterState, number> = {
      idle:        0x6B8291,
      talking:     COLORS.tealLt,
      thinking:    0xaaaaaa,
      happy:       COLORS.success,
      concerned:   COLORS.warning,
      surprised:   COLORS.gold,
      explaining:  COLORS.teal,
      celebrating: COLORS.gold,
    };
    return map[state] ?? COLORS.muted;
  }
}
