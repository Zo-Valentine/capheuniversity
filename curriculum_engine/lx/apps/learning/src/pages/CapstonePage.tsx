import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCourse, getCapstone, submitCapstone, MOCK_COURSE } from '@caphe/api-client';
import type { BudgetLine, Course } from '@caphe/api-client';
import styles from './CapstonePage.module.css';

const CATEGORY_COLORS: Record<string, string> = {
  needs:   '#1C6049',
  wants:   '#D6A329',
  savings: '#3478B9',
};

const CATEGORY_LABEL: Record<string, string> = {
  needs:   'Needs (50%)',
  wants:   'Wants (30%)',
  savings: 'Savings & Debt (20%)',
};

export function CapstonePage() {
  const { courseId } = useParams();
  const [course, setCourse] = useState<Course | null>(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  const [income, setIncome] = useState('');
  const [budget, setBudget] = useState<Record<string, string>>({});

  useEffect(() => {
    const slug = courseId === MOCK_COURSE.id ? MOCK_COURSE.slug : courseId ?? '';
    getCourse(slug)
      .then(c => setCourse(c))
      .catch(() => setCourse(null))
      .finally(() => setLoading(false));
  }, [courseId]);

  // Check for prior submission
  useEffect(() => {
    if (!course) return;
    getCapstone(course.id).then(cs => {
      if (cs?.completed) {
        setSubmitted(true);
        setIncome(String(cs.monthly_income ?? ''));
        const prior: Record<string, string> = {};
        for (const [k, v] of Object.entries(cs.budget ?? {})) prior[k] = String(v);
        setBudget(prior);
      }
    }).catch(() => { /* best-effort */ });
  }, [course]);

  if (loading) return (
    <main className={styles.page}>
      <p className={styles.loading}>Loading…</p>
    </main>
  );

  if (!course?.capstone) return (
    <main className={styles.page}>
      <p>Capstone not found. <Link to="/learn">← Back</Link></p>
    </main>
  );

  const capstone = course.capstone;
  const monthlyIncome = parseFloat(income) || 0;
  const totalBudgeted = capstone.budgetLines.reduce((sum, l) => sum + (parseFloat(budget[l.id]) || l.placeholder), 0);

  // Totals by category
  const categoryTotals: Record<string, number> = { needs: 0, wants: 0, savings: 0 };
  capstone.budgetLines.forEach(l => {
    categoryTotals[l.category] += parseFloat(budget[l.id]) || l.placeholder;
  });

  const targets: Record<string, number> = {
    needs:   monthlyIncome * 0.5,
    wants:   monthlyIncome * 0.3,
    savings: monthlyIncome * 0.2,
  };

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!course) return;
    const budgetNumbers: Record<string, number> = {};
    capstone.budgetLines.forEach(l => {
      budgetNumbers[l.id] = parseFloat(budget[l.id]) || l.placeholder;
    });
    submitCapstone(course.id, monthlyIncome, budgetNumbers)
      .then(() => setSubmitted(true))
      .catch(() => { /* best-effort — still mark submitted locally */ setSubmitted(true); });
  }

  if (submitted) {
    const unallocated = monthlyIncome - totalBudgeted;
    return (
      <main className={styles.page}>
        <div className={styles.header}>
          <div className={styles.badge}>Capstone Complete</div>
          <h1 className={styles.title}>{capstone.title}</h1>
          <p className={styles.subtitle}>Here's your monthly budget plan.</p>
        </div>

        <div className={styles.summaryGrid}>
          {(['needs', 'wants', 'savings'] as const).map(cat => {
            const actual = categoryTotals[cat];
            const target = targets[cat];
            const pct = monthlyIncome > 0 ? Math.round((actual / monthlyIncome) * 100) : 0;
            const targetPct = cat === 'needs' ? 50 : cat === 'wants' ? 30 : 20;
            const over = actual > target && monthlyIncome > 0;
            return (
              <div key={cat} className={styles.summaryCard} style={{ borderColor: CATEGORY_COLORS[cat] }}>
                <div className={styles.summaryLabel} style={{ color: CATEGORY_COLORS[cat] }}>{CATEGORY_LABEL[cat]}</div>
                <div className={styles.summaryAmount}>${actual.toFixed(0)}</div>
                <div className={styles.summaryTarget} style={{ color: over ? '#c0392b' : 'var(--caphe-fog)' }}>
                  {over ? '▲' : '✓'} {pct}% of income (target {targetPct}%)
                </div>
              </div>
            );
          })}
        </div>

        {monthlyIncome > 0 && (
          <div className={styles.unallocated}>
            <strong>Unallocated: </strong>
            <span style={{ color: unallocated >= 0 ? CATEGORY_COLORS.savings : '#c0392b' }}>
              ${unallocated.toFixed(2)}
            </span>
            {' '}/ ${monthlyIncome.toFixed(2)} monthly income
          </div>
        )}

        <div className={styles.lineTable}>
          {capstone.budgetLines.map(l => (
            <div key={l.id} className={styles.lineRow}>
              <span className={styles.lineDot} style={{ background: CATEGORY_COLORS[l.category] }} />
              <span className={styles.lineLabel}>{l.label}</span>
              <span className={styles.lineAmount}>${(parseFloat(budget[l.id]) || l.placeholder).toFixed(0)}/mo</span>
            </div>
          ))}
        </div>

        <div className={styles.actions}>
          <button className={styles.btnPrimary} style={{ background: CATEGORY_COLORS.needs }}
            onClick={() => setSubmitted(false)}>Edit budget</button>
          <Link to="/learn/progress" className={styles.btnSecondary}>View progress →</Link>
          <Link to="/learn" className={styles.btnOutline}>Back to dashboard</Link>
        </div>
      </main>
    );
  }

  // ── Entry form ──
  return (
    <main className={styles.page}>
      <div className={styles.header}>
        <div className={styles.badge}>Capstone Project</div>
        <h1 className={styles.title}>{capstone.title}</h1>
        <p className={styles.subtitle}>{capstone.description}</p>
      </div>

      <form className={styles.form} onSubmit={handleSubmit}>
        <div className={styles.incomeRow}>
          <label className={styles.incomeLabel} htmlFor="monthly-income">
            Monthly take-home pay (net)
          </label>
          <div className={styles.incomeInput}>
            <span className={styles.currencySign}>$</span>
            <input
              id="monthly-income"
              type="number"
              min="0"
              step="1"
              className={styles.numberInput}
              placeholder="e.g. 2400"
              value={income}
              onChange={e => setIncome(e.target.value)}
            />
            <span className={styles.inputSuffix}>/month</span>
          </div>
          {monthlyIncome > 0 && (
            <div className={styles.targetHints}>
              <span style={{ color: CATEGORY_COLORS.needs }}>Needs target: ${(monthlyIncome * 0.5).toFixed(0)}</span>
              <span style={{ color: CATEGORY_COLORS.wants }}>Wants target: ${(monthlyIncome * 0.3).toFixed(0)}</span>
              <span style={{ color: CATEGORY_COLORS.savings }}>Savings target: ${(monthlyIncome * 0.2).toFixed(0)}</span>
            </div>
          )}
        </div>

        {(['needs', 'wants', 'savings'] as const).map(cat => (
          <div key={cat} className={styles.section}>
            <div className={styles.sectionHeader} style={{ borderColor: CATEGORY_COLORS[cat] }}>
              <span style={{ color: CATEGORY_COLORS[cat] }}>{CATEGORY_LABEL[cat]}</span>
              {monthlyIncome > 0 && (
                <span className={styles.sectionTarget}>
                  target ${targets[cat].toFixed(0)} · current ${categoryTotals[cat].toFixed(0)}
                </span>
              )}
            </div>
            {capstone.budgetLines.filter(l => l.category === cat).map((l: BudgetLine) => (
              <div key={l.id} className={styles.lineInputRow}>
                <label className={styles.lineInputLabel} htmlFor={`budget-${l.id}`}>
                  {l.label}
                </label>
                <div className={styles.lineInputWrap}>
                  <span className={styles.currencySign}>$</span>
                  <input
                    id={`budget-${l.id}`}
                    type="number"
                    min="0"
                    step="1"
                    className={styles.numberInput}
                    placeholder={String(l.placeholder)}
                    value={budget[l.id] ?? ''}
                    onChange={e => setBudget(prev => ({ ...prev, [l.id]: e.target.value }))}
                  />
                  <span className={styles.inputSuffix}>/mo</span>
                </div>
              </div>
            ))}
          </div>
        ))}

        <div className={styles.submitRow}>
          {monthlyIncome > 0 && (
            <div className={styles.totalLine}>
              Total budgeted: <strong>${totalBudgeted.toFixed(0)}</strong> of <strong>${monthlyIncome.toFixed(0)}</strong>
              {' '}({monthlyIncome > 0 ? Math.round((totalBudgeted / monthlyIncome) * 100) : 0}%)
            </div>
          )}
          <button type="submit" className={styles.btnPrimary} style={{ background: CATEGORY_COLORS.needs }}
            disabled={monthlyIncome <= 0}>
            Submit my budget plan →
          </button>
          <Link to={`/learn/classroom/${course.id}`} className={styles.btnOutline}>← Back to course</Link>
        </div>
      </form>
    </main>
  );
}
