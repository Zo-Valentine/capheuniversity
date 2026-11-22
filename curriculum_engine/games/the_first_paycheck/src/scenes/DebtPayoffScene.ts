import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Course 2 · Scene 4 — Debt Payoff Strategies
 * Ayden has two hypothetical debts. Zoey shows avalanche vs snowball.
 * Player picks a strategy; comparison table reveals the tradeoffs.
 * CDE Topic: PF-07 · Jump$tart: Credit 12-5f
 */

interface PayoffScenario {
  scenario_id: string;
  debts: Array<{ id: string; label: string; balance_cents: number; apr_pct: number; min_payment_cents: number }>;
  monthly_extra_payment_cents: number;
  options: Array<{
    id: string;
    label: string;
    description: string;
    target_debt: string;
    is_preferred: boolean;
    total_interest_cents: number;
    months_to_free: number;
    feedback: string;
    hint: string;
  }>;
  reflection_question: string;
}

export class DebtPayoffScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;
  private selectedOption: string | null = null;

  constructor() {
    super({ key: "DebtPayoffScene" });
  }

  init(data: { score?: ScoreEngine }): void {
    this.score = data.score ?? new ScoreEngine();
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    const scenario = this.cache.json.get("scenario-debt-payoff") as PayoffScenario;

    this.drawBackground();
    this.drawDebtSummary(scenario);

    this.dialogue.play({
      id: "debt-payoff-intro",
      lines: [
        { characterId: "zoey",   state: "talking",    text: "Let's say you have two debts: a store credit card at 22.99% and a student loan at 4.5%. You can pay $200 extra per month beyond the minimums. How do you deploy it?" },
        { characterId: "ayden",  state: "thinking",   text: "I'd probably pay off the smallest balance first so I can clear one debt faster." },
        { characterId: "zoey",   state: "explaining", text: "That's the Snowball method — it builds psychological momentum. The Avalanche method does the opposite: attack the highest interest rate first. Mathematically, it saves the most money." },
        { characterId: "taylor", state: "explaining", text: "Both are proven. The right choice depends on whether you're more motivated by saving money or by the confidence boost of eliminating a debt account completely." },
      ],
      onComplete: () => this.showStrategyOptions(scenario),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a1e2c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "COURSE 2  ·  SCENE 4  ·  CREDIT & DEBT", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Debt Payoff Strategy", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawDebtSummary(scenario: PayoffScenario): void {
    const x = 60, y = 86, w = 860, h = 70;
    const bg = this.add.graphics();
    bg.fillStyle(0x162535, 1);
    bg.fillRoundedRect(x, y, w, h, 8);
    bg.lineStyle(1, COLORS.teal, 0.3);
    bg.strokeRoundedRect(x, y, w, h, 8);

    this.add.text(x + 16, y + 14, "Your Current Debts:", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    scenario.debts.forEach((debt, i) => {
      const dx = x + 180 + i * 320;
      const bal = `$${(debt.balance_cents / 100).toLocaleString()}`;
      const apr = `${debt.apr_pct}% APR`;
      const min = `$${(debt.min_payment_cents / 100)} min/mo`;
      this.add.text(dx, y + 10, debt.label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
      });
      this.add.text(dx, y + 28, `${bal}  ·  ${apr}  ·  ${min}`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
    });

    const extra = `+$${(scenario.monthly_extra_payment_cents / 100)} extra/month available`;
    this.add.text(x + w - 16, y + 20, extra, {
      fontFamily: FONTS.ui, fontSize: "12px", color: COLORS.teal.toString(),
    }).setOrigin(1, 0).setTintFill(COLORS.teal);
  }

  private showStrategyOptions(scenario: PayoffScenario): void {
    const startX = 80, cardY = 174, cardW = 390, cardH = 240, gap = 40;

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

      this.add.text(x + 16, cardY + 48, option.description, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#A0B8C8",
        wordWrap: { width: cardW - 32 },
      });

      const totalInterest = `$${(option.total_interest_cents / 100).toLocaleString()}`;
      this.add.text(x + 16, cardY + 110, "Total interest paid:", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
      this.add.text(x + cardW - 16, cardY + 110, totalInterest, {
        fontFamily: FONTS.ui, fontSize: "13px", color: option.is_preferred ? "#28a745" : "#ffc107",
        fontStyle: "bold",
      }).setOrigin(1, 0);

      this.add.text(x + 16, cardY + 136, "Months to debt-free:", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
      this.add.text(x + cardW - 16, cardY + 136, `${option.months_to_free} months`, {
        fontFamily: FONTS.ui, fontSize: "13px", color: "#F5EFE0", fontStyle: "bold",
      }).setOrigin(1, 0);

      this.add.text(x + 16, cardY + 164, option.hint, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#4B8C9B",
        wordWrap: { width: cardW - 32 },
      });

      const btn = this.add.text(x + cardW / 2, cardY + cardH - 18, "Choose This Strategy", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
        backgroundColor: "#1A5C6B",
        padding: { left: 12, right: 12, top: 7, bottom: 7 },
      }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

      btn.on("pointerover", () => btn.setAlpha(0.8));
      btn.on("pointerout",  () => btn.setAlpha(1));
      btn.on("pointerdown", () => this.selectStrategy(scenario, option.id, btn));
    });
  }

  private selectStrategy(scenario: PayoffScenario, optionId: string, btn: Phaser.GameObjects.Text): void {
    if (this.selectedOption) return;
    this.selectedOption = optionId;

    const option = scenario.options.find(o => o.id === optionId)!;
    btn.setText("✓ Selected");

    if (option.is_preferred) {
      this.score.award("concept",   2, "Selected mathematically optimal payoff strategy");
      this.score.award("reasoning", 2, "Applied interest-rate logic to debt payoff");
    } else {
      this.score.award("concept",   1, "Understands motivation-based payoff approach");
      this.score.award("reflection", 1, "Recognized snowball's motivational value");
    }

    this.time.delayedCall(300, () => {
      this.dialogue.play({
        id: "debt-payoff-feedback",
        lines: [
          { characterId: "zoey",   state: option.is_preferred ? "happy" : "explaining", text: option.feedback },
          { characterId: "taylor", state: "explaining", text: scenario.reflection_question },
          { characterId: "ayden",  state: "thinking",   text: "Either way — the most important thing is that I actually start. A plan I follow beats a perfect plan I abandon." },
        ],
        onComplete: () => {
          this.score.award("reflection", 1, "Completed debt payoff reflection");
          this.time.delayedCall(400, () => this.goToNextScene());
        },
      });
    });
  }

  private goToNextScene(): void {
    this.scene.start("CreditReviewScene", { score: this.score });
  }
}
