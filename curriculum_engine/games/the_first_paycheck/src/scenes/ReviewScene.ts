import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { BudgetEngine } from "@/engine/BudgetEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Scene 5 — Monthly Review
 * Ayden reviews the month's decisions, scores, and learning takeaways.
 * This is the terminal scene that generates the learning evidence record.
 */
export class ReviewScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;
  budget!: BudgetEngine;

  constructor() {
    super({ key: "ReviewScene" });
  }

  init(data: { score: ScoreEngine; budget: BudgetEngine }): void {
    this.score  = data.score;
    this.budget = data.budget;
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    this.drawBackground();

    const session = this.score.getSessionScore();
    const result  = this.budget.calculate();

    this.drawScorePanel(session);
    this.drawBudgetSummary(result);
    this.drawBadges(session.badges);

    this.dialogue.play({
      id: "review-opening",
      lines: [
        { characterId: "zoey",   state: "celebrating", text: "You've completed your first month, Ayden. Let's review what you learned and how you did." },
        { characterId: "ayden",  state: "happy",        text: "I had no idea how much came out of my paycheck before I even spent a dollar. And that unexpected expense showed me why savings matter." },
        { characterId: "zoey",   state: "explaining",   text: "That's the most important insight. Financial capability isn't about having the most money — it's about making decisions you understand." },
      ],
      onComplete: () => this.drawRestartOption(),
    });

    // Persist session to localStorage (MVP — replace with API call when backend is live)
    this.saveSessionLocally(session, result);
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0a1e2c, 0x0a1e2c, COLORS.dark, COLORS.dark, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 28, "SCENE 5  ·  MONTHLY REVIEW", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 50, "Your First Month: Learning Summary", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawScorePanel(session: ReturnType<ScoreEngine["getSessionScore"]>): void {
    const x = 50, y = 80, w = 400, h = 200;
    const bg = this.add.graphics();
    bg.fillStyle(0x162535, 1);
    bg.fillRoundedRect(x, y, w, h, 8);
    bg.lineStyle(2, COLORS.teal, 0.6);
    bg.strokeRoundedRect(x, y, w, h, 8);

    this.add.text(x + 16, y + 16, "Learning Evidence", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    const dims = Object.values(session.dimensions);
    dims.forEach((dim, i) => {
      const ry = y + 44 + i * 36;
      const label = dim.dimension.charAt(0).toUpperCase() + dim.dimension.slice(1);
      this.add.text(x + 16, ry, label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
      });

      // Score bar
      const barW = 160;
      const barBg = this.add.graphics();
      barBg.fillStyle(0x0D1F2D, 1);
      barBg.fillRoundedRect(x + 130, ry - 2, barW, 16, 4);
      const fill = (dim.earned / dim.max) * barW;
      const fillColor = fill >= barW * 0.67 ? COLORS.success : fill >= barW * 0.33 ? COLORS.warning : COLORS.danger;
      if (fill > 0) {
        const barFg = this.add.graphics();
        barFg.fillStyle(fillColor, 1);
        barFg.fillRoundedRect(x + 130, ry - 2, fill, 16, 4);
      }
      this.add.text(x + 300, ry, `${dim.earned} / ${dim.max}`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
    });

    this.add.text(x + 16, y + h - 28,
      `Overall: ${session.totalEarned} / ${session.totalMax} points  (${session.percentile}%)`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: COLORS.teal.toString(16), fontStyle: "bold",
      }).setTintFill(COLORS.teal);
  }

  private drawBudgetSummary(result: ReturnType<BudgetEngine["calculate"]>): void {
    const x = 480, y = 80, w = 440, h = 200;
    const bg = this.add.graphics();
    bg.fillStyle(0x162535, 1);
    bg.fillRoundedRect(x, y, w, h, 8);
    bg.lineStyle(2, COLORS.teal, 0.6);
    bg.strokeRoundedRect(x, y, w, h, 8);

    this.add.text(x + 16, y + 16, "Budget Summary", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    const rows: Array<[string, string, boolean]> = [
      ["Net Income",         BudgetEngine.formatCents(this.budget.getState().netIncomeCents), false],
      ["Total Allocated",    BudgetEngine.formatCents(result.totalAllocatedCents), false],
      ["Remaining Balance",  BudgetEngine.formatCents(result.remainingCents), result.remainingCents < 0],
      ["Savings Rate",       `${(result.savingsRate * 100).toFixed(0)}%`, false],
    ];
    rows.forEach(([label, val, danger], i) => {
      const ry = y + 46 + i * 34;
      this.add.text(x + 16, ry, label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
      this.add.text(x + w - 16, ry, val, {
        fontFamily: FONTS.ui, fontSize: "13px",
        color: danger ? "#dc3545" : "#F5EFE0",
        fontStyle: "bold",
      }).setOrigin(1, 0);
    });

    const tip = result.savingsRate >= 0.10
      ? "✓ You hit a 10%+ savings rate — well done."
      : "Consider increasing savings next month.";
    this.add.text(x + 16, y + h - 28, tip, {
      fontFamily: FONTS.ui, fontSize: "12px",
      color: result.savingsRate >= 0.10 ? "#28a745" : "#ffc107",
    });
  }

  private drawBadges(badges: string[]): void {
    if (badges.length === 0) return;
    const y = 300;
    this.add.text(50, y, "Badges Earned:", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });
    badges.forEach((badge, i) => {
      this.add.text(50 + i * 180, y + 24, `🏅 ${badge}`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
      });
    });
  }

  private drawRestartOption(): void {
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 50,
      "Illustrative values only — not financial advice · Caphè University educational simulation", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      }).setOrigin(0.5);

    // Two buttons — centered with a gap
    const btnY = GAME_HEIGHT - 24;
    const gap  = 16;

    const restart = this.add.text(GAME_WIDTH / 2 - gap / 2, btnY, "↺  Play Again", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#0D1F2D", fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 14, right: 14, top: 6, bottom: 6 },
    }).setOrigin(1, 1).setInteractive({ useHandCursor: true });

    const lobby = this.add.text(GAME_WIDTH / 2 + gap / 2, btnY, "⌂  Course Menu", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
      backgroundColor: "#1A5C6B",
      padding: { left: 14, right: 14, top: 6, bottom: 6 },
    }).setOrigin(0, 1).setInteractive({ useHandCursor: true });

    restart.on("pointerover", () => restart.setAlpha(0.85));
    restart.on("pointerout",  () => restart.setAlpha(1));
    restart.on("pointerdown", () => {
      if (this.scene.isActive("MenuButtonScene")) this.scene.stop("MenuButtonScene");
      this.scene.start("PaycheckScene");
    });

    lobby.on("pointerover", () => lobby.setAlpha(0.85));
    lobby.on("pointerout",  () => lobby.setAlpha(1));
    lobby.on("pointerdown", () => {
      if (this.scene.isActive("MenuButtonScene")) this.scene.stop("MenuButtonScene");
      this.scene.start("CourseSelectScene");
    });
  }

  private saveSessionLocally(
    session: ReturnType<ScoreEngine["getSessionScore"]>,
    result: ReturnType<BudgetEngine["calculate"]>
  ): void {
    try {
      const record = {
        game_id: "first_paycheck",
        version: "0.1.0",
        completed_at: new Date().toISOString(),
        score: session,
        budget_result: {
          remaining_cents: result.remainingCents,
          savings_rate: result.savingsRate,
          is_valid: result.isValid,
        },
      };
      localStorage.setItem("caphe_last_session", JSON.stringify(record));
    } catch {
      // localStorage unavailable in some contexts — session is still valid
    }
  }
}
