import Phaser from "phaser";
import { FONTS, GAME_WIDTH } from "@/config/game.config";

// All scenes where the ⌂ menu button should float — Course 1 + Course 2
const GAME_SCENE_KEYS = [
  // Course 1
  "PaycheckScene",
  "BankingScene",
  "BudgetScene",
  "UnexpectedScene",
  "ReviewScene",
  // Course 2
  "CreditScoreScene",
  "CreditCardScene",
  "DebtTypesScene",
  "DebtPayoffScene",
  "CreditReviewScene",
];

/**
 * Persistent overlay that runs in parallel with all game scenes.
 * Renders a small "⌂ Courses" button in the top-right corner.
 * When clicked it stops all running game scenes and returns to the lobby.
 */
export class MenuButtonScene extends Phaser.Scene {
  constructor() {
    super({ key: "MenuButtonScene" });
  }

  create(): void {
    const btn = this.add.text(GAME_WIDTH - 10, 8, "⌂  Courses", {
      fontFamily: FONTS.ui,
      fontSize: "12px",
      color:      "#E8A020",
      backgroundColor: "#0a1620",
      padding: { left: 10, right: 10, top: 5, bottom: 5 },
    }).setOrigin(1, 0).setDepth(500).setInteractive({ useHandCursor: true });

    btn.on("pointerover", () => {
      btn.setColor("#F5EFE0");
      btn.setBackgroundColor("#1A5C6B");
    });
    btn.on("pointerout", () => {
      btn.setColor("#E8A020");
      btn.setBackgroundColor("#0a1620");
    });
    btn.on("pointerdown", () => this.returnToLobby());

    // Auto-stop when no game scene is running anymore
    this.events.on(Phaser.Scenes.Events.UPDATE, this.checkScenes, this);
  }

  private checkScenes(): void {
    const anyActive = GAME_SCENE_KEYS.some(k => this.scene.isActive(k));
    if (!anyActive) {
      this.events.off(Phaser.Scenes.Events.UPDATE, this.checkScenes, this);
      this.scene.stop();
    }
  }

  private returnToLobby(): void {
    GAME_SCENE_KEYS.forEach(k => {
      if (this.scene.isActive(k)) this.scene.stop(k);
    });
    this.scene.stop();
    this.scene.start("CourseSelectScene");
  }
}
