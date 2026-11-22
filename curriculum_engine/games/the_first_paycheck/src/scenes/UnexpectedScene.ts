import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { DecisionEngine, Decision } from "@/engine/DecisionEngine";
import { BudgetEngine } from "@/engine/BudgetEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Scene 4 — Unexpected Expense
 * Ayden faces an unplanned cost and decides how to respond.
 * CDE Topic: PF-02 (emergency reserves) · Jump$tart: Spending 12-9a
 */
export class UnexpectedScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  private decisions!: DecisionEngine;
  score!: ScoreEngine;
  budget!: BudgetEngine;

  constructor() {
    super({ key: "UnexpectedScene" });
  }

  init(data: { score: ScoreEngine; budget: BudgetEngine }): void {
    this.score  = data.score;
    this.budget = data.budget;
  }

  create(): void {
    this.dialogue  = new DialogueSystem(this);
    this.decisions = new DecisionEngine();
    const scenario = this.cache.json.get("scenario-unexpected") as Decision;
    this.decisions.loadScenario(scenario);

    this.drawBackground();
    this.drawExpenseCard(scenario);

    this.dialogue.play({
      id: "unexpected-intro",
      lines: [
        { characterId: "ayden",   state: "surprised", text: "My car needs a repair — $380 for a tire blowout. That's not in my budget." },
        { characterId: "zoey",    state: "concerned",  text: "This is exactly why we talk about emergency reserves. How you handle this matters. Let's look at your options." },
      ],
      onComplete: () => this.showOptions(scenario),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(COLORS.dark, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "SCENE 4  ·  UNEXPECTED EXPENSE", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "An Unplanned Cost Changes Your Plan", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawExpenseCard(scenario: Decision): void {
    const expenseCents = (scenario.options[0].attributes["expense_amount"] as number) * 100;
    this.budget.applyUnexpectedExpense(expenseCents);
    const result = this.budget.calculate();

    const cx = GAME_WIDTH / 2, cy = 150;
    const alert = this.add.graphics();
    alert.fillStyle(0x2a1a0a, 1);
    alert.fillRoundedRect(cx - 220, cy - 40, 440, 100, 8);
    alert.lineStyle(2, COLORS.warning, 1);
    alert.strokeRoundedRect(cx - 220, cy - 40, 440, 100, 8);

    this.add.text(cx, cy - 10, "⚠  Unexpected Expense", {
      fontFamily: FONTS.ui, fontSize: "14px", color: "#ffc107", fontStyle: "bold",
    }).setOrigin(0.5);
    this.add.text(cx, cy + 20, `${BudgetEngine.formatCents(expenseCents)} needed this month`, {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#F5EFE0",
    }).setOrigin(0.5);
    this.add.text(cx, cy + 42, `Budget is now ${result.isValid ? "tight but workable" : "over by " + BudgetEngine.formatCents(-result.remainingCents)}`, {
      fontFamily: FONTS.ui, fontSize: "12px",
      color: result.isValid ? "#28a745" : "#dc3545",
    }).setOrigin(0.5);
  }

  private showOptions(scenario: Decision): void {
    const startX = 80, optY = 270;
    const optW = 240, optH = 180;

    scenario.options.forEach((option, i) => {
      const x = startX + i * (optW + 24);
      const card = this.add.graphics();
      card.fillStyle(0x162535, 1);
      card.fillRoundedRect(x, optY, optW, optH, 8);
      card.lineStyle(1, COLORS.teal, 0.5);
      card.strokeRoundedRect(x, optY, optW, optH, 8);

      this.add.text(x + optW / 2, optY + 20, option.label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
      }).setOrigin(0.5);

      const desc = String(option.attributes["description"] ?? "");
      this.add.text(x + 14, optY + 40, desc, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        wordWrap: { width: optW - 28 }, lineSpacing: 2,
      });

      const btn = this.add.text(x + optW / 2, optY + optH - 16, "Choose", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#0D1F2D", fontStyle: "bold",
        backgroundColor: "#E8A020",
        padding: { left: 12, right: 12, top: 6, bottom: 6 },
      }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

      btn.on("pointerdown", () => this.resolveChoice(scenario, option.id));
    });
  }

  private resolveChoice(scenario: Decision, optionId: string): void {
    const result = this.decisions.resolveDecision(scenario.scenario_id, optionId, false);

    if (result.isPreferred) {
      this.score.award("planning",   1, "Used savings to handle unexpected expense");
      this.score.award("concept",    1, "Demonstrated emergency reserve awareness");
    } else {
      this.score.award("reflection", 1, "Recognized the cost of their choice");
    }

    this.dialogue.play({
      id: "unexpected-feedback",
      lines: [
        { characterId: "zoey",   state: result.isPreferred ? "happy" : "concerned", text: result.feedback },
        { characterId: "ayden",  state: "thinking", text: scenario.reflection_question },
      ],
      onComplete: () => {
        this.score.award("reflection", 1, "Completed unexpected expense reflection");
        this.time.delayedCall(400, () => this.goToNextScene());
      },
    });
  }

  private goToNextScene(): void {
    this.scene.start("ReviewScene", { score: this.score, budget: this.budget });
  }
}
