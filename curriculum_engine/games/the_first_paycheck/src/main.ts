import Phaser from "phaser";
import { gameConfig } from "@/config/game.config";
import { PreloadScene }       from "@/scenes/PreloadScene";
import { CourseSelectScene }  from "@/scenes/CourseSelectScene";
import { MenuButtonScene }    from "@/scenes/MenuButtonScene";
// Course 1 — The First Paycheck
import { PaycheckScene }      from "@/scenes/PaycheckScene";
import { BankingScene }       from "@/scenes/BankingScene";
import { BudgetScene }        from "@/scenes/BudgetScene";
import { UnexpectedScene }    from "@/scenes/UnexpectedScene";
import { ReviewScene }        from "@/scenes/ReviewScene";
// Course 2 — Credit & Debt
import { CreditScoreScene }   from "@/scenes/CreditScoreScene";
import { CreditCardScene }    from "@/scenes/CreditCardScene";
import { DebtTypesScene }     from "@/scenes/DebtTypesScene";
import { DebtPayoffScene }    from "@/scenes/DebtPayoffScene";
import { CreditReviewScene }  from "@/scenes/CreditReviewScene";

new Phaser.Game({
  ...gameConfig,
  scene: [
    PreloadScene,
    CourseSelectScene,
    MenuButtonScene,
    // Course 1
    PaycheckScene,
    BankingScene,
    BudgetScene,
    UnexpectedScene,
    ReviewScene,
    // Course 2
    CreditScoreScene,
    CreditCardScene,
    DebtTypesScene,
    DebtPayoffScene,
    CreditReviewScene,
  ],
});
