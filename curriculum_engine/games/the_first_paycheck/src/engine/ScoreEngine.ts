/**
 * ScoreEngine — 4-dimension learning evidence tracker.
 *
 * Dimensions (from mvp-design.md §5-D):
 *   1. Concept understanding  — did the learner grasp the financial concept?
 *   2. Decision reasoning     — can the learner explain the trade-off?
 *   3. Financial planning     — can the learner create a workable plan?
 *   4. Reflection             — can the learner recognise and adjust consequences?
 *
 * A learner who makes a poor initial decision but corrects it should still
 * demonstrate learning. Score is 0–3 per dimension.
 */

export type Dimension = "concept" | "reasoning" | "planning" | "reflection";

export interface DimensionScore {
  dimension: Dimension;
  earned: number;   // 0–3
  max: number;      // 3
  evidence: string[];
}

export interface SessionScore {
  dimensions: Record<Dimension, DimensionScore>;
  totalEarned: number;
  totalMax: number;
  percentile: number;  // 0–100
  badges: string[];
}

export class ScoreEngine {
  private scores: Record<Dimension, DimensionScore> = {
    concept:    { dimension: "concept",    earned: 0, max: 3, evidence: [] },
    reasoning:  { dimension: "reasoning",  earned: 0, max: 3, evidence: [] },
    planning:   { dimension: "planning",   earned: 0, max: 3, evidence: [] },
    reflection: { dimension: "reflection", earned: 0, max: 3, evidence: [] },
  };

  award(dimension: Dimension, points: number, evidence: string): void {
    const dim = this.scores[dimension];
    dim.earned = Math.min(dim.max, dim.earned + points);
    dim.evidence.push(evidence);
  }

  deduct(dimension: Dimension, points: number, evidence: string): void {
    const dim = this.scores[dimension];
    dim.earned = Math.max(0, dim.earned - points);
    dim.evidence.push(`[deduct] ${evidence}`);
  }

  getSessionScore(): SessionScore {
    const totalEarned = Object.values(this.scores).reduce((s, d) => s + d.earned, 0);
    const totalMax    = Object.values(this.scores).reduce((s, d) => s + d.max, 0);
    const percentile  = Math.round((totalEarned / totalMax) * 100);
    const badges      = this.computeBadges(percentile);

    return {
      dimensions: { ...this.scores },
      totalEarned,
      totalMax,
      percentile,
      badges,
    };
  }

  private computeBadges(percentile: number): string[] {
    const badges: string[] = [];
    if (percentile >= 80) badges.push("Financial Thinker");
    if (this.scores.planning.earned === 3) badges.push("Budget Builder");
    if (this.scores.reflection.earned >= 2) badges.push("Quick Learner");
    if (this.scores.concept.earned === 3 && this.scores.reasoning.earned === 3)
      badges.push("Money Smart");
    return badges;
  }
}
