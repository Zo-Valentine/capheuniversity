import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { ScoreEngine } from "@/engine/ScoreEngine";
import { BudgetEngine } from "@/engine/BudgetEngine";

/**
 * Scene 1 — The First Paycheck
 * Ayden receives their first paycheck and learns gross vs. net income.
 * CDE Topic: PF-03 / PF-07 · Jump$tart: Earning Income 12-1b
 */
export class PaycheckScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;
  budget!: BudgetEngine;

  constructor() {
    super({ key: "PaycheckScene" });
  }

  init(data: { score?: ScoreEngine; budget?: BudgetEngine }): void {
    this.score  = data.score  ?? new ScoreEngine();
    this.budget = data.budget ?? this.buildInitialBudget();
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    this.drawBackground();
    this.drawPaystub();
    // Launch persistent menu button overlay for all game scenes
    if (!this.scene.isActive("MenuButtonScene")) {
      this.scene.launch("MenuButtonScene");
    }

    // Open with intro dialogue
    this.dialogue.play({
      id: "paycheck-intro",
      lines: [
        { characterId: "zoey",   state: "explaining", text: "Congratulations, Ayden! You've completed your first two weeks at work. Let's look at your paycheck together." },
        { characterId: "ayden",  state: "surprised",  text: "Wait — why is my take-home pay so much lower than my hourly rate? I expected way more." },
        { characterId: "zoey",   state: "explaining", text: "Great question. What you see on the stub is gross pay — that's before deductions. What you actually receive is net pay. The difference is taxes and mandatory deductions." },
      ],
      onComplete: () => this.showPaystubDetail(),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillGradientStyle(COLORS.dark, COLORS.dark, 0x0f2a3c, 0x0f2a3c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "SCENE 1  ·  THE FIRST PAYCHECK", {
      fontFamily: FONTS.ui,
      fontSize: "12px",
      color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Understanding Gross Pay vs. Net Pay", {
      fontFamily: FONTS.ui,
      fontSize: "17px",
      color: "#F5EFE0",
      fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawPaystub(): void {
    const scenario = this.cache.json.get("scenario-paycheck");
    const ps = scenario?.paystub;
    if (!ps) return;

    const x = 60, y = 90, w = 400, h = 310;
    const bg = this.add.graphics();
    bg.fillStyle(0xffffff, 1);
    bg.fillRoundedRect(x, y, w, h, 8);
    bg.lineStyle(2, COLORS.teal, 1);
    bg.strokeRoundedRect(x, y, w, h, 8);

    // Header
    bg.fillStyle(COLORS.teal, 1);
    bg.fillRoundedRect(x, y, w, 36, { tl: 8, tr: 8, bl: 0, br: 0 });

    this.add.text(x + w / 2, y + 18, "EARNINGS STATEMENT", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#ffffff", fontStyle: "bold",
    }).setOrigin(0.5);

    // Pay period / employer
    this.add.text(x + 16, y + 48, `${ps.employer}  ·  Pay Period: ${ps.pay_period}`, {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
    });

    // Line items
    const rows: Array<[string, string, boolean]> = [
      ["Gross Pay", BudgetEngine.formatCents(ps.gross_pay_cents), false],
      ["Federal Income Tax",  BudgetEngine.formatCents(ps.federal_tax_cents),  true],
      ["CA State Income Tax", BudgetEngine.formatCents(ps.ca_state_tax_cents), true],
      ["Social Security",     BudgetEngine.formatCents(ps.social_security_cents), true],
      ["Medicare",            BudgetEngine.formatCents(ps.medicare_cents),     true],
      ["CA SDI",              BudgetEngine.formatCents(ps.ca_sdi_cents),       true],
    ];

    rows.forEach(([label, amount, isDeduction], i) => {
      const ry = y + 70 + i * 24;
      this.add.text(x + 16, ry, label, {
        fontFamily: FONTS.ui, fontSize: "12px",
        color: isDeduction ? "#6B8291" : "#0D1F2D",
      });
      this.add.text(x + w - 16, ry, isDeduction ? `− ${amount}` : amount, {
        fontFamily: FONTS.ui, fontSize: "12px",
        color: isDeduction ? "#dc3545" : "#0D1F2D",
        fontStyle: isDeduction ? "normal" : "bold",
      }).setOrigin(1, 0);
    });

    // Rule + Net Pay
    const ruleY = y + 70 + rows.length * 24 + 4;
    const ruleLine = this.add.graphics();
    ruleLine.lineStyle(1, COLORS.teal, 0.5);
    ruleLine.lineBetween(x + 16, ruleY, x + w - 16, ruleY);

    this.add.text(x + 16, ruleY + 8, "NET PAY", {
      fontFamily: FONTS.ui, fontSize: "13px", color: COLORS.teal.toString(16),
      fontStyle: "bold",
    }).setTintFill(COLORS.teal);
    this.add.text(x + w - 16, ruleY + 8, BudgetEngine.formatCents(ps.net_pay_cents), {
      fontFamily: FONTS.ui, fontSize: "14px", fontStyle: "bold",
    }).setOrigin(1, 0).setTintFill(COLORS.teal);

    // CA SDI callout
    this.add.text(x + w + 16, y + 150,
      "CA SDI\n(State Disability\nInsurance) is\nrequired for all\nCA employees.", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        lineSpacing: 2,
      });
  }

  private showPaystubDetail(): void {
    this.dialogue.play({
      id: "paycheck-detail",
      lines: [
        { characterId: "zoey",   state: "explaining", text: "Notice five deduction lines: Federal tax, California state tax, Social Security, Medicare, and California SDI — that's State Disability Insurance, required for all CA employees." },
        { characterId: "ayden",  state: "thinking",   text: "So if I earn more, do I keep the same percentage, or does it change?" },
        { characterId: "zoey",   state: "explaining", text: "Good instinct — federal and state income taxes are progressive, meaning the rate goes up with your income. Social Security and Medicare are flat percentages. CA SDI is a small flat rate." },
        { characterId: "ayden",  state: "happy",      text: "So understanding my net pay is what I actually need to budget with — not the hourly rate on my offer letter." },
        { characterId: "zoey",   state: "celebrating", text: "Exactly right. That's the key concept of this scene. Let's head to the bank to open your first account." },
      ],
      onComplete: () => {
        this.score.award("concept", 2, "Correctly identified net pay vs. gross pay");
        this.score.award("reasoning", 1, "Asked about progressive tax rates unprompted");
        this.time.delayedCall(300, () => this.showTakeawayCard());
      },
    });
  }

  private showTakeawayCard(): void {
    const cx = GAME_WIDTH / 2;
    const cy = GAME_HEIGHT / 2;
    const cw = 480;
    const ch = 260;

    // Dim overlay
    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.6);
    overlay.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    overlay.setDepth(80);

    // Card
    const card = this.add.graphics();
    card.fillStyle(0x162535, 1);
    card.fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);
    card.lineStyle(2, COLORS.teal, 1);
    card.strokeRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);
    card.setDepth(81);

    // Green check badge top-left
    const badge = this.add.graphics();
    badge.fillStyle(0x28a745, 1);
    badge.fillRoundedRect(cx - cw / 2 + 20, cy - ch / 2 - 14, 160, 28, 6);
    badge.setDepth(82);
    this.add.text(cx - cw / 2 + 100, cy - ch / 2 + 0, "✓  SCENE 1 COMPLETE", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#fff", fontStyle: "bold",
    }).setOrigin(0.5).setDepth(83);

    // Takeaway heading
    this.add.text(cx, cy - ch / 2 + 36, "Key Takeaway", {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#E8A020", fontStyle: "bold",
    }).setOrigin(0.5).setDepth(82);

    this.add.text(cx, cy - ch / 2 + 60,
      "Net pay — not gross — is what you actually budget with.", {
        fontFamily: FONTS.ui, fontSize: "15px", color: "#F5EFE0", fontStyle: "bold",
        wordWrap: { width: cw - 60 }, align: "center",
      }).setOrigin(0.5).setDepth(82);

    // Deduction pills
    const pills = [
      "Federal Tax", "CA State Tax", "Social Security", "Medicare", "CA SDI",
    ];
    const pillW  = 86;
    const pillGap = 6;
    const totalW  = pills.length * pillW + (pills.length - 1) * pillGap;
    const pillX0  = cx - totalW / 2;
    pills.forEach((label, i) => {
      const px = pillX0 + i * (pillW + pillGap);
      const pg = this.add.graphics();
      pg.fillStyle(0x0D1F2D, 1);
      pg.fillRoundedRect(px, cy + 10, pillW, 22, 4);
      pg.lineStyle(1, COLORS.teal, 0.4);
      pg.strokeRoundedRect(px, cy + 10, pillW, 22, 4);
      pg.setDepth(82);
      this.add.text(px + pillW / 2, cy + 21, label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      }).setOrigin(0.5).setDepth(83);
    });

    // Continue button
    const btn = this.add.text(cx, cy + ch / 2 - 20, "Continue to Scene 2  →", {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#0D1F2D", fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 22, right: 22, top: 10, bottom: 10 },
    }).setOrigin(0.5, 1).setDepth(82).setInteractive({ useHandCursor: true });

    btn.on("pointerover", () => btn.setAlpha(0.85));
    btn.on("pointerout",  () => btn.setAlpha(1));
    btn.on("pointerdown", () => this.goToNextScene());
  }

  private goToNextScene(): void {
    this.scene.start("BankingScene", { score: this.score, budget: this.budget });
  }

  private buildInitialBudget(): BudgetEngine {
    return new BudgetEngine({
      netIncomeCents: 240000,  // $2,400/mo — matches scenario JSON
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
}
