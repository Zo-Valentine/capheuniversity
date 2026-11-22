/**
 * DecisionEngine — loads and processes scenario JSON independently
 * of the visual game layer. Scenarios are structured content; the
 * engine never hard-codes financial values or feedback text.
 */

export interface DecisionOption {
  id: string;
  label: string;
  /** Key metrics shown to the learner (e.g. fee, APR, minimum_balance) */
  attributes: Record<string, string | number>;
  /** Post-selection instructional feedback */
  feedback: string;
  /** Whether this option demonstrates sound financial reasoning */
  isPreferred: boolean;
  /** Effect on budget (cents per month, negative = expense) */
  monthlyCostCents?: number;
}

export interface Decision {
  scenario_id: string;
  title: string;
  concept: string;           // links to curriculum concept node (e.g. "C01")
  cde_topic: string;         // PF topic area (e.g. "PF-01")
  jumpstart_standard: string;
  objective: string;
  context: string;           // narrative setup shown before options
  options: DecisionOption[];
  reflection_question: string;
  hint?: string;             // shown when learner asks for help
}

export interface DecisionResult {
  scenarioId: string;
  selectedOptionId: string;
  isPreferred: boolean;
  feedback: string;
  reflectionAnswered: boolean;
  monthlyCostCents: number;
}

export class DecisionEngine {
  private scenarios: Map<string, Decision> = new Map();

  loadScenario(scenario: Decision): void {
    this.scenarios.set(scenario.scenario_id, scenario);
  }

  loadScenarios(scenarios: Decision[]): void {
    scenarios.forEach(s => this.loadScenario(s));
  }

  getScenario(scenarioId: string): Decision | undefined {
    return this.scenarios.get(scenarioId);
  }

  resolveDecision(
    scenarioId: string,
    selectedOptionId: string,
    reflectionAnswered: boolean
  ): DecisionResult {
    const scenario = this.scenarios.get(scenarioId);
    if (!scenario) throw new Error(`Unknown scenario: ${scenarioId}`);

    const option = scenario.options.find(o => o.id === selectedOptionId);
    if (!option) throw new Error(`Unknown option: ${selectedOptionId}`);

    return {
      scenarioId,
      selectedOptionId,
      isPreferred: option.isPreferred,
      feedback: option.feedback,
      reflectionAnswered,
      monthlyCostCents: option.monthlyCostCents ?? 0,
    };
  }
}
