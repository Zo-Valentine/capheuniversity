import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { DecisionEngine, Decision } from "@/engine/DecisionEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";
import { BudgetEngine } from "@/engine/BudgetEngine";

/**
 * Scene 2 — Choose a Bank
 * Ayden compares two fictional bank accounts and selects one.
 * CDE Topic: PF-01 · Jump$tart: Saving 12-1a, 12-3a
 */
export class BankingScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  private decisions!: DecisionEngine;
  score!: ScoreEngine;
  budget!: BudgetEngine;
  private selectedOption: string | null = null;

  constructor() {
    super({ key: "BankingScene" });
  }

  init(data: { score?: ScoreEngine; budget?: BudgetEngine }): void {
    this.score  = data.score  ?? new ScoreEngine();
    this.budget = data.budget ?? new BudgetEngine({
      netIncomeCents: 240000,
      unexpectedExpenseCents: 0,
      categories: [
        { id: "rent",          label: "Rent",          type: "fixed",         amountCents: 90000,  minCents: 90000,  maxCents: 90000,  required: true  },
        { id: "utilities",     label: "Utilities",     type: "fixed",         amountCents: 14000,  minCents: 14000,  maxCents: 14000,  required: true  },
        { id: "groceries",     label: "Groceries",     type: "variable",      amountCents: 30000,  minCents: 10000,  maxCents: 50000,  required: false },
        { id: "transportation",label: "Transportation", type: "variable",      amountCents: 18000,  minCents: 5000,   maxCents: 30000,  required: false },
        { id: "phone",         label: "Phone",         type: "fixed",         amountCents: 6500,   minCents: 6500,   maxCents: 6500,   required: true  },
        { id: "savings",       label: "Savings",       type: "savings",       amountCents: 25000,  minCents: 0,      maxCents: 100000, required: false },
        { id: "discretionary", label: "Discretionary", type: "discretionary", amountCents: 25000,  minCents: 0,      maxCents: 80000,  required: false },
      ],
    });
  }

  create(): void {
    this.dialogue  = new DialogueSystem(this);
    this.decisions = new DecisionEngine();
    const scenario = this.cache.json.get("scenario-banking") as Decision;
    this.decisions.loadScenario(scenario);

    this.drawBackground();

    this.dialogue.play({
      id: "banking-intro",
      lines: [
        { characterId: "zari",   state: "explaining", text: "Welcome to First Community Bank. I'm Zari. Ayden, to manage your paycheck, you'll need a checking account. Let me show you two options." },
        { characterId: "zoey",   state: "explaining", text: "Take your time comparing. Look at the monthly fee, the minimum balance, and any conditions. The cheapest option isn't always the right fit — but fees add up fast." },
      ],
      onComplete: () => this.showAccountOptions(scenario),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a1e2c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "SCENE 2  ·  CHOOSE A BANK", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Compare Bank Account Options", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private showAccountOptions(scenario: Decision): void {
    const startX = 80;
    const cardY = 90;
    const cardW = 360;
    const cardH = 260;
    const gap   = 40;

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

      // Attribute rows
      const attrs = Object.entries(option.attributes);
      attrs.forEach(([key, val], j) => {
        const ry = cardY + 56 + j * 28;
        const label = key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase());
        this.add.text(x + 16, ry, label + ":", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        });
        this.add.text(x + cardW - 16, ry, String(val), {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
        }).setOrigin(1, 0);
      });

      // Select button
      const btn = this.add.text(x + cardW / 2, cardY + cardH - 24, "Select This Account", {
        fontFamily: FONTS.ui, fontSize: "13px", color: "#E8A020", fontStyle: "bold",
        backgroundColor: "#1A5C6B",
        padding: { left: 14, right: 14, top: 8, bottom: 8 },
      }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

      btn.on("pointerover", () => btn.setAlpha(0.8));
      btn.on("pointerout",  () => btn.setAlpha(1));
      btn.on("pointerdown", () => this.selectAccount(scenario, option.id, card, btn));
    });
  }

  private selectAccount(
    scenario: Decision,
    optionId: string,
    card: Phaser.GameObjects.Graphics,
    btn: Phaser.GameObjects.Text
  ): void {
    if (this.selectedOption) return;  // prevent double selection
    this.selectedOption = optionId;

    const result = this.decisions.resolveDecision(scenario.scenario_id, optionId, false);

    // Visual feedback on card
    card.lineStyle(3, result.isPreferred ? COLORS.success : COLORS.warning, 1);
    card.strokeRoundedRect(
      parseInt(btn.getData("x") ?? "80"), 90, 360, 260, 8
    );
    btn.setText("✓ Selected");

    // Award score
    if (result.isPreferred) {
      this.score.award("concept",   1, "Selected lower-fee bank account");
      this.score.award("reasoning", 1, "Avoided unnecessary monthly fee");
    } else {
      this.score.award("reflection", 1, "Will learn from account fee comparison");
    }

    // Apply monthly cost to budget
    if (result.monthlyCostCents !== 0) {
      this.budget.setAllocation("discretionary",
        Math.max(0, (this.budget.getState().categories.find(c => c.id === "discretionary")?.amountCents ?? 0) + result.monthlyCostCents)
      );
    }

    // Feedback dialogue
    this.time.delayedCall(300, () => {
      this.dialogue.play({
        id: "banking-feedback",
        lines: [
          { characterId: "zari",   state: result.isPreferred ? "happy" : "concerned", text: result.feedback },
          { characterId: "zoey",   state: "explaining", text: scenario.reflection_question },
          { characterId: "ayden",  state: "thinking",   text: result.isPreferred
              ? "No monthly fee means that money stays in my account. Even $12/month is $144/year."
              : "I see now — I should have checked the fee conditions before selecting." },
        ],
        onComplete: () => {
          this.score.award("reflection", 1, "Completed banking reflection");
          this.time.delayedCall(400, () => this.goToNextScene());
        },
      });
    });
  }

  private goToNextScene(): void {
    this.scene.start("BudgetScene", { score: this.score, budget: this.budget });
  }
}
