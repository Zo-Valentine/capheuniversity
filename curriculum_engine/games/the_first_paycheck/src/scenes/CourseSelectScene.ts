import Phaser from "phaser";
import { COLORS, FONTS, GAME_WIDTH, GAME_HEIGHT } from "@/config/game.config";

interface CourseCard {
  id:         string;
  number:     string;
  title:      string;
  subtitle:   string;
  scenes:     number;
  lines:      number;
  topics:     string;
  available:  boolean;
  startScene: string;
}

const COURSES: CourseCard[] = [
  {
    id:         "first_paycheck",
    number:     "01",
    title:      "The First Paycheck",
    subtitle:   "Income, taxes & budgeting",
    scenes:     5,
    lines:      25,
    topics:     "Gross/Net Pay · Banking · Budgeting · Emergency Reserves",
    available:  true,
    startScene: "PaycheckScene",
  },
  {
    id:         "credit_debt",
    number:     "02",
    title:      "Credit & Debt",
    subtitle:   "Credit scores & borrowing",
    scenes:     5,
    lines:      18,
    topics:     "Credit Scores · Interest · Debt Management · Credit Cards",
    available:  true,
    startScene: "CreditScoreScene",
  },
  {
    id:         "taxes_filing",
    number:     "03",
    title:      "Taxes & Filing",
    subtitle:   "W-2, 1099 & returns",
    scenes:     5,
    lines:      0,
    topics:     "W-2 · 1099 · Deductions · Filing a Return",
    available:  false,
    startScene: "",
  },
  {
    id:         "investing",
    number:     "04",
    title:      "Investing 101",
    subtitle:   "Stocks, bonds & retirement",
    scenes:     5,
    lines:      0,
    topics:     "Stocks · Bonds · 401(k) · Compound Interest",
    available:  false,
    startScene: "",
  },
];

export class CourseSelectScene extends Phaser.Scene {
  constructor() {
    super({ key: "CourseSelectScene" });
  }

  create(): void {
    this.drawBackground();
    this.drawHeader();
    this.drawCourseCards();
    this.drawFooter();
  }

  private drawBackground(): void {
    const bg = this.add.graphics();
    bg.fillGradientStyle(COLORS.dark, COLORS.dark, 0x081520, 0x081520, 1);
    bg.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);

    // Subtle teal grid
    const grid = this.add.graphics();
    grid.lineStyle(1, COLORS.teal, 0.06);
    for (let x = 0; x <= GAME_WIDTH; x += 60) grid.lineBetween(x, 0, x, GAME_HEIGHT);
    for (let y = 0; y <= GAME_HEIGHT; y += 60) grid.lineBetween(0, y, GAME_WIDTH, y);
  }

  private drawHeader(): void {
    this.add.text(GAME_WIDTH / 2, 26, "CAPHÈ  UNIVERSITY", {
      fontFamily: FONTS.ui,
      fontSize: "12px",
      color:      "#E8A020",
    }).setOrigin(0.5);

    this.add.text(GAME_WIDTH / 2, 50, "Financial Capability Courses", {
      fontFamily: FONTS.ui,
      fontSize:   "22px",
      color:      "#F5EFE0",
      fontStyle:  "bold",
    }).setOrigin(0.5);

    const div = this.add.graphics();
    div.lineStyle(1, COLORS.teal, 0.35);
    div.lineBetween(80, 72, GAME_WIDTH - 80, 72);
  }

  private drawCourseCards(): void {
    const CARD_W  = 210;
    const CARD_H  = 190;
    const START_X = 30;
    const START_Y = 90;
    const GAP     = 20;

    COURSES.forEach((course, i) => {
      const x = START_X + i * (CARD_W + GAP);
      const y = START_Y;

      // Card background
      const card = this.add.graphics();
      card.fillStyle(course.available ? 0x162535 : 0x0d1922, 1);
      card.fillRoundedRect(x, y, CARD_W, CARD_H, 8);
      card.lineStyle(
        2,
        course.available ? COLORS.teal : 0x1e2f3c,
        course.available ? 0.9 : 0.25,
      );
      card.strokeRoundedRect(x, y, CARD_W, CARD_H, 8);

      // Top-right badge
      if (course.available) {
        const badge = this.add.graphics();
        badge.fillStyle(COLORS.teal, 1);
        badge.fillRoundedRect(x + CARD_W - 70, y + 10, 62, 18, 4);
        this.add.text(x + CARD_W - 39, y + 19, "AVAILABLE", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#fff", fontStyle: "bold",
        }).setOrigin(0.5);
      } else {
        this.add.text(x + CARD_W - 18, y + 15, "🔒", {
          fontFamily: FONTS.ui, fontSize: "12px",
        }).setOrigin(0.5);
      }

      // Course number
      this.add.text(x + 14, y + 14, course.number, {
        fontFamily: FONTS.ui, fontSize: "13px",
        color: course.available ? "#E8A020" : "#1e2f3c",
        fontStyle: "bold",
      });

      // Title
      this.add.text(x + 14, y + 38, course.title, {
        fontFamily: FONTS.ui, fontSize: "13px",
        color: course.available ? "#F5EFE0" : "#293d4a",
        fontStyle: "bold",
        wordWrap: { width: CARD_W - 28 },
      });

      // Subtitle
      this.add.text(x + 14, y + 58, course.subtitle, {
        fontFamily: FONTS.ui, fontSize: "12px",
        color: course.available ? "#2E8A9E" : "#1e2f3c",
      });

      // Topics
      this.add.text(x + 14, y + 76, course.topics, {
        fontFamily: FONTS.ui, fontSize: "12px",
        color: course.available ? "#6B8291" : "#172230",
        wordWrap: { width: CARD_W - 28 },
        lineSpacing: 2,
      });

      // Meta — scene count + lines
      if (course.available) {
        this.add.text(x + 14, y + CARD_H - 44,
          `${course.scenes} scenes  ·  ${course.lines} dialogue beats`, {
            fontFamily: FONTS.ui, fontSize: "12px", color: "#6B8291",
          });
      }

      // CTA
      if (course.available) {
        const btn = this.add.text(x + CARD_W / 2, y + CARD_H - 12, "▶  Play Now", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#0D1F2D", fontStyle: "bold",
          backgroundColor: "#E8A020",
          padding: { left: 16, right: 16, top: 7, bottom: 7 },
        }).setOrigin(0.5, 1).setInteractive({ useHandCursor: true });

        btn.on("pointerover", () => btn.setAlpha(0.85));
        btn.on("pointerout",  () => btn.setAlpha(1));
        btn.on("pointerdown", () => {
          this.scene.start(course.startScene);
        });
      } else {
        this.add.text(x + CARD_W / 2, y + CARD_H - 14, "Coming Soon", {
          fontFamily: FONTS.ui, fontSize: "12px", color: "#1e2f3c", fontStyle: "italic",
        }).setOrigin(0.5, 1);
      }
    });
  }

  private drawFooter(): void {
    this.add.text(GAME_WIDTH / 2, GAME_HEIGHT - 16,
      "Caphè University  ·  Financial Capability Series  ·  Dr. Zo Valentine", {
        fontFamily: FONTS.ui, fontSize: "12px", color: "#1e2f3c",
      }).setOrigin(0.5);
  }
}
