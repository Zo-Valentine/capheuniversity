import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Course 2 · Scene 5 — Credit & Debt Review
 * Summary of Ayden's credit decisions, score projection, and learning takeaways.
 * CDE Topic: PF-07 · Jump$tart: Credit 12-5 (all)
 */
export class CreditReviewScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;

  constructor() {
    super({ key: "CreditReviewScene" });
  }

  init(data: { score: ScoreEngine }): void {
    this.score = data.score;
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    this.drawBackground();

    const session = this.score.getSessionScore();
    this.drawScorePanel(session);
    this.drawCreditTakeaways();

    this.dialogue.play({
      id: "credit-review-opening",
      lines: [
        { characterId: "zoey",   state: "celebrating", text: "You've finished Course 2 — Credit & Debt. You now know more about credit than most adults do." },
        { characterId: "ayden",  state: "happy",        text: "The biggest thing I learned is that debt itself isn't bad. It's what you use it FOR that matters. And once you have credit, payment history is everything." },
        { characterId: "taylor", state: "happy",        text: "That's exactly it. Keep that secured card, pay it off monthly for 12 months, and you'll have a score that opens doors for you." },
        { characterId: "zoey",   state: "explaining",   text: "In Course 3 we'll tackle taxes. You've already seen deductions on your paystub — next we'll understand exactly where that money goes." },
      ],
      onComplete: () => this.drawRestartOption(),
    });

    this.saveSessionLocally(session);
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillGradientStyle(0x0a1e2c, 0x0a1e2c, COLORS.dark, COLORS.dark, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 28, "COURSE 2  ·  SCENE 5  ·  CREDIT REVIEW", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 50, "Credit & Debt: Learning Summary", {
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
      `Overall: ${session.totalEarned} / ${session.totalMax} pts (${session.percentile}%)`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
      }).setTintFill(COLORS.teal);
  }

  private drawCreditTakeaways(): void {
    const x = 480, y = 80, w = 440, h = 200;
    const bg = this.add.graphics();
    bg.fillStyle(0x162535, 1);
    bg.fillRoundedRect(x, y, w, h, 8);
    bg.lineStyle(2, COLORS.teal, 0.6);
    bg.strokeRoundedRect(x, y, w, h, 8);

    this.add.text(x + 16, y + 16, "Credit & Debt Principles", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    const takeaways = [
      "Pay history (35%) is your most important score factor",
      "Keep credit utilization below 30% at all times",
      "Good debt builds income or net worth — bad debt doesn't",
      "Avalanche saves money; snowball builds momentum",
      "One secured card, paid in full, builds a real score",
    ];

    takeaways.forEach((t, i) => {
      const ry = y + 44 + i * 32;
      const dot = this.add.graphics();
      dot.fillStyle(COLORS.teal, 1);
      dot.fillCircle(x + 20, ry + 8, 4);
      this.add.text(x + 36, ry, t, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
        wordWrap: { width: w - 52 },
      });
    });
  }

  private drawRestartOption(): void {
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 50,
      "Illustrative values only — not financial advice · Caphè University educational simulation", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      }).setOrigin(0.5);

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
      this.scene.start("CreditScoreScene");
    });

    lobby.on("pointerover", () => lobby.setAlpha(0.85));
    lobby.on("pointerout",  () => lobby.setAlpha(1));
    lobby.on("pointerdown", () => {
      if (this.scene.isActive("MenuButtonScene")) this.scene.stop("MenuButtonScene");
      this.scene.start("CourseSelectScene");
    });
  }

  private saveSessionLocally(session: ReturnType<ScoreEngine["getSessionScore"]>): void {
    try {
      const record = {
        game_id: "credit_and_debt",
        version: "0.1.0",
        completed_at: new Date().toISOString(),
        score: session,
      };
      localStorage.setItem("caphe_last_session_c2", JSON.stringify(record));
    } catch {
      // localStorage unavailable in some contexts
    }
  }
}
