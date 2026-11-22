import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";
import { DialogueSystem } from "@/characters/DialogueSystem";
import { BudgetEngine } from "@/engine/BudgetEngine";
import { ScoreEngine } from "@/engine/ScoreEngine";

/**
 * Scene 3 — Build a Budget
 * Ayden allocates income to categories and sees the remaining balance live.
 * CDE Topic: PF-02 · Jump$tart: Spending 12-1b, 12-1c, 12-9a
 */
export class BudgetScene extends Phaser.Scene {
  private dialogue!: DialogueSystem;
  score!: ScoreEngine;
  budget!: BudgetEngine;
  private balanceText!: Phaser.GameObjects.Text;
  private savingsText!: Phaser.GameObjects.Text;
  private sliders: Map<string, Phaser.GameObjects.Text> = new Map();
  private confirmed = false;

  constructor() {
    super({ key: "BudgetScene" });
  }

  init(data: { score: ScoreEngine; budget: BudgetEngine }): void {
    this.score  = data.score;
    this.budget = data.budget;
  }

  create(): void {
    this.dialogue = new DialogueSystem(this);
    this.drawBackground();

    this.dialogue.play({
      id: "budget-intro",
      lines: [
        { characterId: "zoey",   state: "explaining", text: "Now that you have an account, let's build your first monthly budget. Your net pay is $2,400. You need to cover fixed costs, then decide how to allocate the rest." },
        { characterId: "ayden",  state: "thinking",   text: "What's the difference between fixed and variable spending again?" },
        { characterId: "zoey",   state: "explaining", text: "Fixed costs are set amounts that don't change — like rent and your phone bill. Variable costs, like groceries and transportation, can be adjusted. Discretionary is flexible spending you choose." },
      ],
      onComplete: () => this.drawBudgetTable(),
    });
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillStyle(COLORS.dark, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    this.add.text(GAME_WIDTH / 2, 32, "SCENE 3  ·  BUILD A BUDGET", {
      fontFamily: FONTS.ui, fontSize: "12px", color: "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 56, "Allocate Your Monthly Income", {
      fontFamily: FONTS.ui, fontSize: "17px", color: "#F5EFE0", fontStyle: "bold",
    }).setOrigin(0.5);
  }

  private drawBudgetTable(): void {
    const tableX = 60, tableY = 90;
    const rowH = 36;
    const categories = this.budget.getState().categories;

    // Header
    const hdr = this.add.graphics();
    hdr.fillStyle(COLORS.teal, 1);
    hdr.fillRoundedRect(tableX, tableY, 560, 30, { tl: 6, tr: 6, bl: 0, br: 0 });
    ["Category", "Type", "Amount", ""].forEach((h, i) => {
      this.add.text(tableX + [16, 170, 320, 440][i], tableY + 15, h, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#fff", fontStyle: "bold",
      }).setOrigin(0, 0.5);
    });

    // Rows
    categories.forEach((cat, i) => {
      const ry = tableY + 30 + i * rowH;
      const rowBg = this.add.graphics();
      rowBg.fillStyle(i % 2 === 0 ? 0x162535 : 0x0f1e2b, 1);
      rowBg.fillRect(tableX, ry, 560, rowH);

      this.add.text(tableX + 16, ry + rowH / 2, cat.label, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#F5EFE0",
      }).setOrigin(0, 0.5);

      const typeColors: Record<string, string> = {
        fixed: "#6B8291", variable: "#2E8A9E", discretionary: "#E8A020", savings: "#28a745",
      };
      this.add.text(tableX + 170, ry + rowH / 2, cat.type, {
        fontFamily: FONTS.ui, fontSize: "12px", color: typeColors[cat.type] ?? "#fff",
      }).setOrigin(0, 0.5);

      // Amount display
      const amtTxt = this.add.text(tableX + 320, ry + rowH / 2,
        BudgetEngine.formatCents(cat.amountCents), {
          fontFamily: FONTS.ui, fontSize: "13px", color: "#F5EFE0", fontStyle: "bold",
        }).setOrigin(0, 0.5);
      this.sliders.set(cat.id, amtTxt);

      // +/- controls for adjustable categories
      if (!cat.required) {
        const minus = this.add.text(tableX + 450, ry + rowH / 2, "−", {
          fontFamily: FONTS.ui, fontSize: "18px", color: "#E8A020",
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });
        const plus = this.add.text(tableX + 500, ry + rowH / 2, "+", {
          fontFamily: FONTS.ui, fontSize: "18px", color: "#E8A020",
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        const step = cat.type === "savings" ? 5000 : 2500;
        minus.on("pointerdown", () => {
          this.budget.setAllocation(cat.id, cat.amountCents - step);
          this.refreshRow(cat.id);
        });
        plus.on("pointerdown", () => {
          this.budget.setAllocation(cat.id, cat.amountCents + step);
          this.refreshRow(cat.id);
        });
      } else {
        this.add.text(tableX + 475, ry + rowH / 2, "fixed", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
        }).setOrigin(0.5);
      }
    });

    this.drawSummaryPanel(tableX, tableY + 30 + categories.length * rowH + 10);
    this.drawConfirmButton(tableX + 560 / 2, tableY + 30 + categories.length * rowH + 100);
  }

  private drawSummaryPanel(x: number, y: number): void {
    const result = this.budget.calculate();
    const sumBg = this.add.graphics();
    sumBg.fillStyle(0x1A5C6B, 0.3);
    sumBg.fillRoundedRect(x, y, 560, 54, 6);

    const remaining = this.add.text(x + 16, y + 14,
      `Remaining: ${BudgetEngine.formatCents(result.remainingCents)}`, {
        fontFamily: FONTS.ui, fontSize: "14px",
        color: result.isValid ? "#28a745" : "#dc3545",
        fontStyle: "bold",
      });
    this.balanceText = remaining;

    this.savingsText = this.add.text(x + 310, y + 14,
      `Savings rate: ${(result.savingsRate * 100).toFixed(0)}%`, {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
      });
  }

  private refreshRow(categoryId: string): void {
    const cat = this.budget.getState().categories.find(c => c.id === categoryId);
    if (!cat) return;
    const txt = this.sliders.get(categoryId);
    if (txt) txt.setText(BudgetEngine.formatCents(cat.amountCents));
    const result = this.budget.calculate();
    if (this.balanceText) {
      this.balanceText.setText(`Remaining: ${BudgetEngine.formatCents(result.remainingCents)}`);
      this.balanceText.setColor(result.isValid ? "#28a745" : "#dc3545");
    }
    if (this.savingsText) {
      this.savingsText.setText(`Savings rate: ${(result.savingsRate * 100).toFixed(0)}%`);
    }
  }

  private drawConfirmButton(x: number, y: number): void {
    const btn = this.add.text(x, y, "Confirm My Budget  →", {
      fontFamily: FONTS.ui, fontSize: "14px", color: "#0D1F2D", fontStyle: "bold",
      backgroundColor: "#E8A020",
      padding: { left: 20, right: 20, top: 10, bottom: 10 },
    }).setOrigin(0.5).setInteractive({ useHandCursor: true });

    btn.on("pointerdown", () => {
      if (this.confirmed) return;
      const result = this.budget.calculate();
      if (!result.isValid) {
        this.dialogue.play({
          id: "budget-overspent",
          lines: [
            { characterId: "zoey", state: "concerned", text: `Your allocations exceed your income by ${BudgetEngine.formatCents(-result.remainingCents)}. You need to reduce some variable or discretionary spending first.` },
          ],
        });
        return;
      }
      this.confirmed = true;
      this.onBudgetConfirmed(result.savingsRate);
    });
  }

  private onBudgetConfirmed(savingsRate: number): void {
    if (savingsRate >= 0.10) {
      this.score.award("planning", 2, "Budget allocates ≥10% to savings");
    } else if (savingsRate > 0) {
      this.score.award("planning", 1, "Budget includes some savings");
    }
    this.score.award("concept", 1, "Completed monthly budget allocation");

    this.dialogue.play({
      id: "budget-complete",
      lines: [
        { characterId: "zoey",   state: "happy",      text: "You've built your first monthly budget. The remaining balance is your buffer for the unexpected. Next, we'll test it." },
        { characterId: "ayden",  state: "happy",      text: `I saved ${(savingsRate * 100).toFixed(0)}% of my income. Zoey said to aim for at least 10% — I want to make sure I'm on track.` },
      ],
      onComplete: () => this.time.delayedCall(400, () => this.goToNextScene()),
    });
  }

  private goToNextScene(): void {
    this.scene.start("UnexpectedScene", { score: this.score, budget: this.budget });
  }
}
