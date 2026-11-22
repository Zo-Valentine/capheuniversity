import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Course 2 · Scene 1 — Understanding Your Credit Score
 * Taylor explains the 5 FICO factors. Ayden sees a score-factor breakdown visual.
 * CDE Topic: PF-07 · Jump$tart: Credit 12-5a, 12-5b
 */

interface CreditFactor {
  weight: number;
  description: string;
}

interface CreditScoreScenario {
  scenario_id: string;
  credit_factors: Record<string, CreditFactor>;
  score_ranges: Array<{ range: string; label: string; color: string }>;
  reflection_question: string;
}

export class CreditScoreScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;

  constructor() {
    super({ key: "CreditScoreScene" });
  }

  init(data: { score?: ScoreEngine }): void {
    this.score = data.score ?? new ScoreEngine();
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    const scenario = this.cache.json.get("scenario-credit-score") as CreditScoreScenario;

    if (!this.scene.isActive("MenuButtonScene")) {
      this.scene.launch("MenuButtonScene");
    }

    this.drawBackground();
    this.drawScoreFactors(scenario);

    this.dialogue.play({
      id: "credit-intro",
      lines: [
        { characterId: "zoey",   state: "talking",    text: "Ayden, you got your first paycheck — now let's talk about something that follows you for life. Your credit score." },
        { characterId: "ayden",  state: "thinking",   text: "I've heard of it but I'm not sure exactly what it is or how it's calculated." },
        { characterId: "taylor", state: "explaining", text: "I'm Taylor, a credit counselor. Your FICO score ranges from 300 to 850. It tells lenders how risky it is to loan you money." },
        { characterId: "taylor", state: "explaining", text: "It's built from five factors. The most important by far — 35% of your score — is payment history. Pay on time, every time." },
        { characterId: "zoey",   state: "explaining", text: "Second biggest factor: how much of your credit limit you're using. Keep that number under 30%. If you have a $1,000 limit, stay under $300." },
        { characterId: "ayden",  state: "happy",      text: "So I can start building a score right now, even before I have much credit?" },
        { characterId: "taylor", state: "happy",      text: "Exactly. Open one card, use it for small purchases, pay the full balance every month. In 12 months you'll have a real score to work with." },
      ],
      onComplete: () => {
        this.score.award("concept",   2, "Learned credit score factors");
        this.score.award("reasoning", 1, "Connected payment habits to score building");
        this.time.delayedCall(300, () => this.showReflection(scenario));
      },
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a1e2c, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "COURSE 2  ·  SCENE 1  ·  CREDIT & DEBT", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Understanding Your Credit Score", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawScoreFactors(scenario: CreditScoreScenario): void {
    const x = 60, y = 86, w = 420, barMaxW = 180;
    const bg = this.add.graphics();
    bg.fillStyle(0x162535, 1);
    bg.fillRoundedRect(x, y, w, 240, 8);
    bg.lineStyle(1, COLORS.teal, 0.3);
    bg.strokeRoundedRect(x, y, w, 240, 8);

    this.add.text(x + 16, y + 14, "FICO Score Factors", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    const factors = Object.entries(scenario.credit_factors);
    factors.forEach(([key, factor], i) => {
      const ry = y + 44 + i * 38;
      const label = key.replace(/_/g, " ").replace(/\b\w/g, l => l.toUpperCase());
      const barW = (factor.weight / 100) * barMaxW;

      this.add.text(x + 16, ry, `${label}`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
      });
      this.add.text(x + 16, ry + 14, factor.description, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });

      const barBg = this.add.graphics();
      barBg.fillStyle(0x0D1F2D, 1);
      barBg.fillRoundedRect(x + w - barMaxW - 60, ry + 2, barMaxW, 12, 3);

      const barFg = this.add.graphics();
      const color = factor.weight >= 30 ? COLORS.gold : factor.weight >= 15 ? COLORS.teal : 0x4B6B7B;
      barFg.fillStyle(color, 1);
      barFg.fillRoundedRect(x + w - barMaxW - 60, ry + 2, barW, 12, 3);

      this.add.text(x + w - 44, ry + 2, `${factor.weight}%`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
      }).setOrigin(0, 0);
    });

    // Score ranges
    const rangesX = x + w + 20;
    const rangesBg = this.add.graphics();
    rangesBg.fillStyle(0x162535, 1);
    rangesBg.fillRoundedRect(rangesX, y, 240, 240, 8);
    rangesBg.lineStyle(1, COLORS.teal, 0.3);
    rangesBg.strokeRoundedRect(rangesX, y, 240, 240, 8);

    this.add.text(rangesX + 16, y + 14, "Score Ranges", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    });

    scenario.score_ranges.forEach((range, i) => {
      const ry = y + 44 + i * 38;
      const dot = this.add.graphics();
      dot.fillStyle(parseInt(range.color.replace("#", ""), 16), 1);
      dot.fillCircle(rangesX + 20, ry + 8, 6);
      this.add.text(rangesX + 36, ry, range.label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0", fontStyle: "bold",
      });
      this.add.text(rangesX + 36, ry + 16, range.range, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
    });
  }

  private showReflection(scenario: CreditScoreScenario): void {
    const cx = GAME_WIDTH / 2, cy = GAME_HEIGHT / 2;
    const cw = 480, ch = 160;

    const dim = this.add.graphics().setDepth(80);
    dim.fillStyle(0x000000, 0.55);
    dim.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    const card = this.add.graphics().setDepth(81);
    card.fillStyle(0x162535, 1);
    card.fillRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);
    card.lineStyle(2, COLORS.teal, 0.8);
    card.strokeRoundedRect(cx - cw / 2, cy - ch / 2, cw, ch, 10);

    this.add.text(cx, cy - ch / 2 + 20, "💬  Reflection", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020", fontStyle: "bold",
    }).setOrigin(0.5).setDepth(82);

    this.add.text(cx, cy - 10, scenario.reflection_question, {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#F5EFE0",
      wordWrap: { width: cw - 40 }, align: "center",
    }).setOrigin(0.5).setDepth(82);

    const btn = this.add.text(cx, cy + ch / 2 - 18, "Continue to Scene 2 →", {
      fontFamily: FONTS.ui, fontSize: "13px", color: "#0D1F2D", fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 18, right: 18, top: 8, bottom: 8 },
    }).setOrigin(0.5).setDepth(82).setInteractive({ useHandCursor: true });

    btn.on("pointerover", () => btn.setAlpha(0.85));
    btn.on("pointerout",  () => btn.setAlpha(1));
    btn.on("pointerdown", () => {
      this.score.award("reflection", 1, "Completed credit score reflection");
      this.goToNextScene();
    });
  }

  private goToNextScene(): void {
    this.scene.start("CreditCardScene", { score: this.score });
  }
}
