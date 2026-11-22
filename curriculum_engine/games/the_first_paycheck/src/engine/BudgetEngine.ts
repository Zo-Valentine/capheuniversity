/**
 * BudgetEngine — core financial calculation module
 * All amounts are in cents to avoid floating-point drift.
 */

export interface BudgetCategory {
  id: string;
  label: string;
  type: "fixed" | "variable" | "discretionary" | "savings";
  amountCents: number;
  minCents: number;     // cannot go below this (0 for discretionary)
  maxCents: number;     // upper bound for UI slider
  required: boolean;    // fixed obligations the learner cannot remove
}

export interface BudgetState {
  netIncomeCents: number;
  categories: BudgetCategory[];
  unexpectedExpenseCents: number;  // 0 until scene 4
}

export interface BudgetResult {
  totalAllocatedCents: number;
  remainingCents: number;
  isValid: boolean;              // true if remaining >= 0
  isOverspent: boolean;
  savingsRate: number;           // 0–1
  emergencyBuffer: boolean;      // true if savings >= 1 month fixed costs
}

export class BudgetEngine {
  private state: BudgetState;

  constructor(state: BudgetState) {
    this.state = { ...state, categories: state.categories.map(c => ({ ...c })) };
  }

  getState(): BudgetState {
    return this.state;
  }

  /** Update a single category amount. Returns false if the allocation would
   *  violate the category's min/max bounds. */
  setAllocation(categoryId: string, amountCents: number): boolean {
    const cat = this.state.categories.find(c => c.id === categoryId);
    if (!cat) return false;
    if (cat.required) return false;  // cannot change fixed obligations
    if (amountCents < cat.minCents || amountCents > cat.maxCents) return false;
    cat.amountCents = amountCents;
    return true;
  }

  calculate(): BudgetResult {
    const total = this.state.categories.reduce((sum, c) => sum + c.amountCents, 0)
      + this.state.unexpectedExpenseCents;
    const remaining = this.state.netIncomeCents - total;
    const savingsCat = this.state.categories.find(c => c.type === "savings");
    const savingsAmount = savingsCat?.amountCents ?? 0;
    const fixedCosts = this.state.categories
      .filter(c => c.type === "fixed")
      .reduce((sum, c) => sum + c.amountCents, 0);

    return {
      totalAllocatedCents: total,
      remainingCents: remaining,
      isValid: remaining >= 0,
      isOverspent: remaining < 0,
      savingsRate: savingsAmount / this.state.netIncomeCents,
      emergencyBuffer: savingsAmount >= fixedCosts,
    };
  }

  applyUnexpectedExpense(amountCents: number): void {
    this.state.unexpectedExpenseCents = amountCents;
  }

  /** Format cents as a locale string: 150000 → "$1,500" */
  static formatCents(cents: number): string {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(cents / 100);
  }
}
