import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super({ key: "PreloadScene" });
  }

  preload(): void {
    // Load scenario data files
    this.load.json("scenario-paycheck",    "data/scenarios/paycheck-001.json");
    this.load.json("scenario-banking",     "data/scenarios/banking-001.json");
    this.load.json("scenario-budget",      "data/scenarios/budget-001.json");
    this.load.json("scenario-unexpected",  "data/scenarios/unexpected-001.json");

    // Character poses — loaded via image loader (handles SVG gradients reliably in all browsers)
    const characterStates = [
      "idle", "talking", "thinking", "happy",
      "concerned", "surprised", "explaining", "celebrating",
    ] as const;
    // Ayden + Zoey: full 8-pose sets (Course 1 and beyond)
    for (const state of characterStates) {
      this.load.image(`ayden-${state}`, `assets/characters/ayden/source/ayden-${state}.svg`);
      this.load.image(`zoey-${state}`,  `assets/characters/zoey/source/zoey-${state}.svg`);
    }
    // Zari: bank teller (BankingScene — 4 poses)
    for (const state of ["idle", "explaining", "happy", "concerned"] as const) {
      this.load.image(`zari-${state}`, `assets/characters/zari/source/zari-${state}.svg`);
    }
    // Taylor: credit counselor (Course 2 — 4 poses)
    for (const state of ["idle", "explaining", "happy", "concerned"] as const) {
      this.load.image(`taylor-${state}`, `assets/characters/taylor/source/taylor-${state}.svg`);
    }
    // Sam: peer character (Course 3+ — 4 poses)
    for (const state of ["idle", "explaining", "happy", "concerned"] as const) {
      this.load.image(`sam-${state}`, `assets/characters/sam/source/sam-${state}.svg`);
    }

    // Course 2 scenario data
    this.load.json("scenario-credit-score",   "data/scenarios/credit-score-001.json");
    this.load.json("scenario-credit-card",    "data/scenarios/credit-card-001.json");
    this.load.json("scenario-debt-types",     "data/scenarios/debt-types-001.json");
    this.load.json("scenario-debt-payoff",    "data/scenarios/debt-payoff-001.json");

    // Loading bar
    const bar = this.add.graphics();
    this.load.on("progress", (value: number) => {
      bar.clear();
      bar.fillStyle(COLORS.teal, 1);
      bar.fillRect(GAME_WIDTH / 2 - 160, GAME_HEIGHT / 2 + 10, 320 * value, 10);
    });

    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT / 2 - 20, "Loading...", {
      fontFamily: FONTS.ui,
      fontSize: "14px",
      color: "#6B8291",
    }).setOrigin(0.5);
  }

  create(): void {
    this.scene.start("CourseSelectScene");
  }
}
