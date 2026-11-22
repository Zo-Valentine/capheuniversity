import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { DecisionEngine, Decision } from "@/engine/DecisionEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Course 2 · Scene 2 — Choose a Credit Card
 * Ayden receives two credit card offers. Taylor explains APR and utilization.
 * Player picks a card; interest calculation demo shown after selection.
 * CDE Topic: PF-07 · Jump$tart: Credit 12-5c, 12-5d
 */
export class CreditCardScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  private decisions!: DecisionEngine;
  score!: ScoreEngine;
  private selectedOption: string | null = null;

  constructor() {
    super({ key: "CreditCardScene" });
  }

  init(data: { score?: ScoreEngine }): void {
    this.score = data.score ?? new ScoreEngine();
  }

  create(): void {
    this.dialogue  = new DialogueSystem(this);
    this.decisions = new DecisionEngine();
    const scenario = this.cache.json.get("scenario-credit-card") as Decision;
    this.decisions.loadScenario(scenario);

    this.drawBackground();

    this.dialogue.play({
      id: "credit-card-intro",
      lines: [
        { characterId: "ayden",  state: "happy",      text: "I got two credit card offers in the mail. I think it's time to start building credit — but which one do I choose?" },
        { characterId: "taylor", state: "explaining", text: "Good question. Two things matter most: the APR — the interest rate if you carry a balance — and the annual fee. Let me show you how to compare them." },
        { characterId: "zoey",   state: "explaining", text: "Whatever card you pick, the golden rule is the same: pay the full balance every month. The APR only hurts you if you carry a balance." },
      ],
      onComplete: () => this.showCardOptions(scenario),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a1e2c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "COURSE 2  ·  SCENE 2  ·  CREDIT & DEBT", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Choose Your First Credit Card", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private showCardOptions(scenario: Decision): void {
    const startX = 80, cardY = 90, cardW = 360, cardH = 280, gap = 40;

    scenario.options.forEach((option, i) => {
      const x = startX + i * (cardW + gap);
      const card = this.add.graphics();
      card.fillStyle(0x162535, 1);
      card.fillRoundedRect(x, cardY, cardW, cardH, 8);
      card.lineStyle(2, COLORS.teal, 0.4);
      card.strokeRoundedRect(x, cardY, cardW, cardH, 8);

      this.add.text(x + cardW / 2, cardY + 24, option.label, {
        fontFamily: FONTS.ui, fontSize: "15px", color: "#F5EFE0", fontStyle: "bold",
      }).setOrigin(0.5);

      const attrs = Object.entries(option.attributes);
      attrs.forEach(([key, val], j) => {
        const ry = cardY + 56 + j * 30;
        this.add.text(x + 16, ry, key + ":", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        });
        this.add.text(x + cardW - 16, ry, String(val), {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
        }).setOrigin(1, 0);
      });

      const hint = (option as any).hint as string;
      if (hint) {
        this.add.text(x + 16, cardY + cardH - 68, hint, {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#4B8C9B",
          wordWrap: { width: cardW - 32 },
        });
      }

      const btn = this.add.text(x + cardW / 2, cardY + cardH - 20, "Apply for This Card", {
        fontFamily: FONTS.ui, fontSize: "13px", color: "#E8A020", fontStyle: "bold",
        backgroundColor: "#1A5C6B",
        padding: { left: 14, right: 14, top: 8, bottom: 8 },
      }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

      btn.on("pointerover", () => btn.setAlpha(0.8));
      btn.on("pointerout",  () => btn.setAlpha(1));
      btn.on("pointerdown", () => this.selectCard(scenario, option.id, card, btn));
    });
  }

  private selectCard(
    scenario: Decision,
    optionId: string,
    _card: Phaser.GameObjects.Graphics,
    btn: Phaser.GameObjects.Text
  ): void {
    if (this.selectedOption) return;
    this.selectedOption = optionId;

    const result = this.decisions.resolveDecision(scenario.scenario_id, optionId, false);

    btn.setText("✓ Applied");

    if (result.isPreferred) {
      this.score.award("concept",   2, "Selected secured card for credit building");
      this.score.award("reasoning", 1, "Prioritized low-risk credit entry point");
    } else {
      this.score.award("reflection", 1, "Will learn from high-APR card selection");
    }

    this.time.delayedCall(300, () => {
      this.dialogue.play({
        id: "credit-card-feedback",
        lines: [
          { characterId: "taylor", state: result.isPreferred ? "happy" : "concerned", text: result.feedback },
          { characterId: "zoey",   state: "explaining", text: scenario.reflection_question },
          { characterId: "ayden",  state: "thinking",   text: result.isPreferred
              ? "So the secured card is my training wheels. Build the history, then upgrade to rewards later."
              : "I didn't think about how compounding interest on a balance would work against me." },
        ],
        onComplete: () => {
          this.score.award("reflection", 1, "Completed credit card reflection");
          this.time.delayedCall(400, () => this.showTakeaway(result.isPreferred));
        },
      });
    });
  }

  private showTakeaway(preferred: boolean): void {
    const cx = GAME_WIDTH / 2, cy = GAME_HEIGHT / 2;
    const cw = 500, ch = 220;

    const dim = this.add.graphics().setDepth(80);
    dim.fillStyle(0x000000, 0.55);
    dim.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const card = this.add.graphics().setDepth(81);
    card.fillStyle(0x162535, 1);
    card.fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);
    card.lineStyle(2, COLORS.teal, 0.8);
    card.strokeRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);

    const badge = this.add.graphics().setDepth(82);
    badge.fillStyle(preferred ? COLORS.success : COLORS.warning, 1);
    badge.fillRoundedRect(cx - 120, cy - ch / 2 - 18, 240, 28, 6);
    this.add.text(cx, cy - ch / 2 - 4, preferred ? "✓ SCENE 2 COMPLETE" : "⚑ SCENE 2 COMPLETE", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#0D1F2D", fontStyle: "bold",
    }).setOrigin(0.5).setDepth(83);

    this.add.text(cx, cy - ch / 2 + 28, "Credit cards work FOR you when you pay in full — against you when you carry a balance.", {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#F5EFE0", fontStyle: "bold",
      wordWrap: { width: cw - 48 }, align: "center",
    }).setOrigin(0.5).setDepth(82);

    const pills = ["Pay in full monthly", "Stay under 30% utilization", "APR only matters if you carry a balance", "Annual fee < interest you'd pay"];
    pills.forEach((p, i) => {
      const px = cx - cw / 2 + 20 + (i % 2) * (cw / 2 - 20);
      const py = cy - 10 + Math.floor(i / 2) * 32;
      const pg = this.add.graphics().setDepth(82);
      pg.fillStyle(0x0D2A3A, 1);
      pg.fillRoundedRect(px - 4, py - 2, cw / 2 - 24, 24, 4);
      this.add.text(px + 4, py + 10, `· ${p}`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: COLORS.teal.toString(),
      }).setOrigin(0, 0.5).setDepth(83).setTintFill(COLORS.teal);
    });

    const btn = this.add.text(cx, cy + ch / 2 - 18, "Continue to Scene 3 →", {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#0D1F2D", fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 18, right: 18, top: 8, bottom: 8 },
    }).setOrigin(0.5).setDepth(83).setInteractive({ useHandCursor: true });

    btn.on("pointerover", () => btn.setAlpha(0.85));
    btn.on("pointerout",  () => btn.setAlpha(1));
    btn.on("pointerdown", () => this.goToNextScene());
  }

  private goToNextScene(): void {
    this.scene.start("DebtTypesScene", { score: this.score });
  }
}
