import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { DecisionEngine, Decision } from "@/engine/DecisionEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Course 2 · Scene 3 — Good Debt vs Bad Debt
 * Ayden picks from three debt scenarios. Taylor breaks down ROI vs interest cost.
 * CDE Topic: PF-07 · Jump$tart: Credit 12-5e
 */
export class DebtTypesScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  private decisions!: DecisionEngine;
  score!: ScoreEngine;
  private selectedOption: string | null = null;

  constructor() {
    super({ key: "DebtTypesScene" });
  }

  init(data: { score?: ScoreEngine }): void {
    this.score = data.score ?? new ScoreEngine();
  }

  create(): void {
    this.dialogue  = new DialogueSystem(this);
    this.decisions = new DecisionEngine();
    const scenario = this.cache.json.get("scenario-debt-types") as Decision;
    this.decisions.loadScenario(scenario);

    this.drawBackground();

    this.dialogue.play({
      id: "debt-types-intro",
      lines: [
        { characterId: "zoey",   state: "talking",    text: "Ayden, you're going to face moments where debt seems like the only option. The key is knowing which debts build your future — and which ones drain it." },
        { characterId: "taylor", state: "explaining", text: "Good debt finances something that increases your income or net worth over time — like education or a home. Bad debt finances things that depreciate or have zero future value." },
        { characterId: "ayden",  state: "thinking",   text: "So it's not about avoiding all debt — it's about knowing why you're taking it on?" },
        { characterId: "taylor", state: "happy",      text: "Exactly. You have three options in front of you. For each one, ask yourself: will this earn me more than it costs in interest?" },
      ],
      onComplete: () => this.showDebtOptions(scenario),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a1e2c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "COURSE 2  ·  SCENE 3  ·  CREDIT & DEBT", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Good Debt vs Bad Debt", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private showDebtOptions(scenario: Decision): void {
    const startX = 30, cardY = 90, cardW = 280, cardH = 300, gap = 20;

    scenario.options.forEach((option, i) => {
      const x = startX + i * (cardW + gap);
      const isGood = (option as any).is_preferred as boolean;

      const card = this.add.graphics();
      card.fillStyle(0x162535, 1);
      card.fillRoundedRect(x, cardY, cardW, cardH, 8);
      card.lineStyle(2, COLORS.teal, 0.4);
      card.strokeRoundedRect(x, cardY, cardW, cardH, 8);

      const typeBadgeBg = this.add.graphics();
      typeBadgeBg.fillStyle(isGood ? COLORS.success : COLORS.danger, 0.8);
      typeBadgeBg.fillRoundedRect(x + 12, cardY + 10, cardW - 24, 22, 4);
      this.add.text(x + cardW / 2, cardY + 21, option.label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#0D1F2D", fontStyle: "bold",
      }).setOrigin(0.5);

      const attrs = Object.entries(option.attributes);
      attrs.forEach(([key, val], j) => {
        const ry = cardY + 46 + j * 36;
        this.add.text(x + 12, ry, key + ":", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        });
        this.add.text(x + 12, ry + 14, String(val), {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
          wordWrap: { width: cardW - 24 },
        });
      });

      const btn = this.add.text(x + cardW / 2, cardY + cardH - 20, "Choose This", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
        backgroundColor: "#1A5C6B",
        padding: { left: 10, right: 10, top: 7, bottom: 7 },
      }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

      btn.on("pointerover", () => btn.setAlpha(0.8));
      btn.on("pointerout",  () => btn.setAlpha(1));
      btn.on("pointerdown", () => this.selectDebt(scenario, option.id, btn));
    });
  }

  private selectDebt(scenario: Decision, optionId: string, btn: Phaser.GameObjects.Text): void {
    if (this.selectedOption) return;
    this.selectedOption = optionId;

    const result = this.decisions.resolveDecision(scenario.scenario_id, optionId, false);
    btn.setText("✓ Chosen");

    if (result.isPreferred) {
      this.score.award("concept",   2, "Identified good debt: education investment");
      this.score.award("reasoning", 2, "Applied ROI logic to debt decision");
    } else {
      this.score.award("reflection", 1, "Will learn from bad debt selection");
    }

    this.time.delayedCall(300, () => {
      this.dialogue.play({
        id: "debt-types-feedback",
        lines: [
          { characterId: "taylor", state: result.isPreferred ? "happy" : "concerned", text: result.feedback },
          { characterId: "zoey",   state: "explaining", text: scenario.reflection_question },
          { characterId: "ayden",  state: result.isPreferred ? "happy" : "thinking",  text: result.isPreferred
              ? "So the question is always: does the future value of this exceed what I'll pay in interest over time?"
              : "I see it now — if the debt doesn't create more value than it costs, I'm moving backward." },
        ],
        onComplete: () => {
          this.score.award("reflection", 1, "Completed debt types reflection");
          this.time.delayedCall(400, () => this.goToNextScene());
        },
      });
    });
  }

  private goToNextScene(): void {
    this.scene.start("DebtPayoffScene", { score: this.score });
  }
}
