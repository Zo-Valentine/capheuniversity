import type { Assessment, BudgetLine, Capstone, Course, CourseShell, CourseUnit, LearnerProfile } from './types';

const PRE_ASSESSMENT: Assessment = {
  id: 'pre-assessment-fin-001',
  title: 'What do you already know?',
  description: 'Five quick questions to gauge your starting point. Your answers don\'t affect your grade — this is just a baseline.',
  character: 'zoey',
  questions: [
    {
      id: 'pa-1',
      text: 'What do you think "gross pay" means?',
      options: [
        'Your total earnings before taxes and deductions',
        'The amount deposited into your bank account',
        'Your hourly rate multiplied by hours worked only',
        'Your annual salary divided by 12',
      ],
      correct: 0,
      explanation: 'Gross pay is your total earnings before anything is deducted. Net pay is what actually lands in your account.',
    },
    {
      id: 'pa-2',
      text: 'If your paycheck says "$600 gross" and "$120 is withheld," how much do you receive?',
      options: ['$720', '$600', '$480', '$120'],
      correct: 2,
      explanation: '$600 − $120 = $480. The withheld amount covers federal/state income tax and FICA — it never reaches your bank account.',
    },
    {
      id: 'pa-3',
      text: 'What is a personal budget?',
      options: [
        'A loan limit set by your bank',
        'A plan for how you will earn, spend, and save your income',
        'A type of government benefit for low-income earners',
        'A monthly bank statement summary',
      ],
      correct: 1,
      explanation: 'A budget is simply a plan — you decide in advance how each dollar gets used rather than finding out at the end of the month.',
    },
    {
      id: 'pa-4',
      text: 'Which of these is a "need" rather than a "want"?',
      options: [
        'Streaming subscription',
        'New sneakers (you already own shoes)',
        'Monthly rent payment',
        'Gaming console',
      ],
      correct: 2,
      explanation: 'Needs are essentials: housing, food, utilities, transportation to work. Wants are things that improve life but can be cut without real harm.',
    },
    {
      id: 'pa-5',
      text: 'FICA is a mandatory payroll tax. It funds which two programs?',
      options: [
        'Public schools and local fire departments',
        'Social Security and Medicare',
        'Your employer\'s healthcare plan',
        'State unemployment insurance only',
      ],
      correct: 1,
      explanation: 'FICA (Federal Insurance Contributions Act) funds Social Security (6.2%) and Medicare (1.45%) — both deducted from every W-2 paycheck by law.',
    },
  ],
};

const CAPSTONE_BUDGET_LINES: BudgetLine[] = [
  { id: 'rent',          label: 'Rent / Housing',         category: 'needs',   placeholder: 1200 },
  { id: 'groceries',     label: 'Groceries',               category: 'needs',   placeholder: 300  },
  { id: 'transport',     label: 'Transportation',           category: 'needs',   placeholder: 150  },
  { id: 'utilities',     label: 'Utilities & Phone',        category: 'needs',   placeholder: 100  },
  { id: 'insurance',     label: 'Insurance (health/renters)', category: 'needs', placeholder: 150  },
  { id: 'clothing',      label: 'Clothing',                 category: 'wants',   placeholder: 60   },
  { id: 'entertainment', label: 'Entertainment / Fun',      category: 'wants',   placeholder: 100  },
  { id: 'dining',        label: 'Dining Out / Takeout',     category: 'wants',   placeholder: 120  },
  { id: 'subscriptions', label: 'Subscriptions',            category: 'wants',   placeholder: 40   },
  { id: 'emergency',     label: 'Emergency Fund',           category: 'savings', placeholder: 100  },
  { id: 'retirement',    label: 'Retirement / Savings',     category: 'savings', placeholder: 200  },
  { id: 'debt',          label: 'Debt Payments',            category: 'savings', placeholder: 100  },
];

const CAPSTONE: Capstone = {
  id: 'capstone-fin-001',
  title: 'Your 1-Year Budget Plan',
  description: 'Build a real monthly budget using what you learned. Enter your expected monthly take-home pay and allocate it across the 12 categories below. Your plan will show how close you are to the 50/30/20 target.',
  budgetLines: CAPSTONE_BUDGET_LINES,
};

export const MOCK_COURSE: Course = {
  id: 'caphe-fin-001',
  slug: 'budgeting-first-paycheck',
  code: 'CAPHE-FIN-001',
  title: 'Budgeting & Your First Paycheck',
  subtitle: 'Financial Literacy · Modules 04–06',
  description:
    "Explore how a first paycheck becomes a sustainable financial plan. Using California minimum-wage scenarios, you'll practice expense classification, build a personal budget using the 50/30/20 rule, and experience real trade-offs — from paycheck anatomy to cash flow.",
  preAssessment: PRE_ASSESSMENT,
  capstone: CAPSTONE,
  units: [
    // ── Unit 1 ───────────────────────────────────────────────────────────
    {
      id: 'unit-1',
      number: 1,
      title: 'Understanding Your Paycheck',
      character: 'zoey',
      duration: '35 min',
      intro:
        "Your first paycheck can be surprising — the number at the top (gross pay) is bigger than the amount you actually receive (net pay). Let's break down exactly where your money goes and why, line by line on a real pay stub.",
      questions: [
        {
          id: 'q1-1',
          text: 'What is the difference between gross pay and net pay?',
          options: [
            'Gross pay is after taxes; net pay is before taxes',
            'Gross pay is before deductions; net pay is your take-home amount',
            'They are always the same amount',
            'Net pay includes overtime; gross pay does not',
          ],
          correct: 1,
          explanation:
            'Gross pay is your total earnings before any deductions. Net pay (take-home pay) is what you actually receive after FICA, income tax withholding, and any other deductions are subtracted.',
        },
        {
          id: 'q1-2',
          text: 'FICA taxes on your pay stub fund which two programs?',
          options: [
            'Medicare and Medicaid',
            'Social Security and Medicare',
            'Unemployment Insurance and Social Security',
            'Federal and State income taxes',
          ],
          correct: 1,
          explanation:
            'FICA (Federal Insurance Contributions Act) funds Social Security (6.2% of wages) and Medicare (1.45%). Both are mandatory for every W-2 employee — no exceptions.',
        },
        {
          id: 'q1-3',
          text: 'Ayden earns $17/hr and works 40 hours. His gross pay is $680. After deductions of $102, what is his net pay?',
          options: ['$680', '$578', '$102', '$640'],
          correct: 1,
          explanation:
            'Net pay = Gross pay − Deductions = $680 − $102 = $578. $578 is the amount deposited into his account — not the gross figure on the job offer.',
        },
        {
          id: 'q1-4',
          text: 'Which of these items appears on a pay stub as a mandatory deduction that every W-2 worker sees?',
          options: [
            '401(k) contribution',
            'Health insurance premium',
            'FICA withholding',
            'Gym membership reimbursement',
          ],
          correct: 2,
          explanation:
            'FICA withholding (Social Security + Medicare) is mandatory by federal law. 401(k) and health insurance are voluntary. A gym membership is a benefit, not a deduction.',
        },
        {
          id: 'q1-5',
          text: 'A job pays $15/hr. You work 20 hours. The pay stub shows $300 gross, $18 federal tax, $6 state tax, and $22.95 FICA. What is your net pay?',
          options: ['$300.00', '$275.05', '$253.05', '$282.00'],
          correct: 2,
          explanation:
            '$300 − $18 − $6 − $22.95 = $253.05. Planning a budget around $300 instead of $253.05 would leave you $47 short every pay period.',
        },
      ],
      exitTicket: {
        questions: [
          {
            id: 'et1-1',
            text: 'Gross pay minus all deductions equals ___.',
            options: ['Net pay', 'FICA', 'Overtime', 'Taxable income'],
            correct: 0,
            explanation: 'Net pay (take-home pay) is exactly what remains after every mandatory and voluntary deduction has been subtracted from your gross earnings.',
          },
          {
            id: 'et1-2',
            text: 'FICA withholds two taxes from every paycheck. Which pair is correct?',
            options: [
              'Federal and state income taxes',
              'Social Security and Medicare',
              'Medicare and Medicaid',
              'Sales tax and income tax',
            ],
            correct: 1,
            explanation: 'FICA = Social Security (6.2%) + Medicare (1.45%). These fund retirement and healthcare programs — separate from federal or state income tax withholding.',
          },
        ],
      },
    },
    // ── Unit 2 ───────────────────────────────────────────────────────────
    {
      id: 'unit-2',
      number: 2,
      title: 'Gross vs. Net Pay',
      character: 'ayden',
      duration: '30 min',
      intro:
        "Now that you know the difference, let's go deeper. Understanding each line of your pay stub — federal withholding, state tax, FICA, and voluntary deductions — gives you the power to plan accurately and adjust your withholding strategically.",
      questions: [
        {
          id: 'q2-1',
          text: 'Which of these is a mandatory paycheck deduction you cannot opt out of?',
          options: [
            'Health insurance premium',
            'FICA (Social Security + Medicare)',
            '401(k) contribution',
            'Union dues',
          ],
          correct: 1,
          explanation:
            'FICA taxes are required by federal law. Every W-2 employee pays Social Security (6.2%) and Medicare (1.45%) — no exceptions, regardless of income level.',
        },
        {
          id: 'q2-2',
          text: 'If you want to increase your take-home pay without changing your salary, which action directly raises net pay?',
          options: [
            'Working overtime',
            'Adjusting your W-4 withholding',
            'Switching to bi-weekly pay',
            'Setting up direct deposit',
          ],
          correct: 1,
          explanation:
            "Your W-4 tells your employer how much federal income tax to withhold. Adjusting it changes net pay immediately — FICA stays fixed, only federal income tax withholding changes.",
        },
        {
          id: 'q2-3',
          text: "Zari's pay stub: Gross $2,800 | Federal tax $280 | State tax $98 | FICA $214 | Health ins. $120. What is her net pay?",
          options: ['$2,800', '$2,208', '$2,088', '$2,406'],
          correct: 2,
          explanation:
            '$2,800 − $280 − $98 − $214 − $120 = $2,088. Health insurance here is a voluntary but pre-tax deduction, so it also reduces her taxable income.',
        },
        {
          id: 'q2-4',
          text: 'You earn $1,200/month. The tax rate is 10% on the first $1,000 and 12% on anything above. How much federal tax do you owe?',
          options: [
            '$144 (12% of $1,200)',
            '$124 ($100 + $24)',
            '$120 (10% of $1,200)',
            '$100 (10% of $1,000 only)',
          ],
          correct: 1,
          explanation:
            'Marginal brackets tax only the income within each band. 10% × $1,000 = $100, plus 12% × $200 = $24. Total = $124. A raise into a higher bracket taxes only the new portion — not all of your income.',
        },
        {
          id: 'q2-5',
          text: 'A pre-tax deduction (like a 401k or FSA) reduces your taxable income. What is the main benefit?',
          options: [
            'It eliminates FICA taxes entirely',
            'It lowers the amount of income subject to federal tax withholding',
            'It increases your gross pay',
            'It is deducted after FICA and income taxes are calculated',
          ],
          correct: 1,
          explanation:
            'Pre-tax deductions reduce the income the IRS sees, lowering federal and often state income tax withholding. FICA is calculated on gross wages and is not reduced. The practical effect: a $200/month 401(k) contribution costs less than $200 in take-home pay.',
        },
      ],
      exitTicket: {
        questions: [
          {
            id: 'et2-1',
            text: 'Which IRS form tells your employer how much federal income tax to withhold from each paycheck?',
            options: ['W-2', '1099', 'W-4', 'I-9'],
            correct: 2,
            explanation: 'The W-4 sets your withholding allowances. The W-2 is the year-end earnings summary you use to file taxes. 1099 covers non-employee income. I-9 verifies work eligibility.',
          },
          {
            id: 'et2-2',
            text: 'You contribute $200/month pre-tax to a 401(k). Federal income tax is withheld on ___.',
            options: [
              'Your full gross pay',
              'Gross pay minus the $200 pre-tax contribution',
              'Zero — 401(k) contributions are always tax-free',
              'Only your FICA wages, not income wages',
            ],
            correct: 1,
            explanation: "Pre-tax contributions reduce the income the IRS taxes. A $200 pre-tax 401(k) contribution on a $3,000 gross means you're taxed on $2,800 — lowering your withholding but not eliminating it.",
          },
        ],
      },
    },
    // ── Unit 3 ───────────────────────────────────────────────────────────
    {
      id: 'unit-3',
      number: 3,
      title: 'Build Your Budget',
      character: 'zari',
      duration: '45 min',
      intro:
        "A budget is not a restriction — it is a control system. The 50/30/20 rule gives you a simple starting framework: 50% for needs, 30% for wants, 20% for savings and debt. Let's apply it to a California scenario and stress-test it.",
      questions: [
        {
          id: 'q3-1',
          text: "Zari earns $2,400/month net. Using the 50/30/20 rule, how much should go to needs (rent, food, transport)?",
          options: ['$480', '$720', '$1,200', '$960'],
          correct: 2,
          explanation:
            '50% × $2,400 = $1,200. In Los Angeles, the average 1-BR runs ~$1,800/mo — Zari will likely need a roommate or the envelope method to stay on target.',
        },
        {
          id: 'q3-2',
          text: "Which of these is a 'want' rather than a 'need'?",
          options: [
            'Groceries',
            'Monthly streaming subscriptions',
            'Minimum credit card payment',
            'Health insurance co-pay',
          ],
          correct: 1,
          explanation:
            'Streaming services are discretionary (wants). Groceries, minimum debt payments, and health costs are needs because skipping them causes real, immediate harm.',
        },
        {
          id: 'q3-3',
          text: 'Zari has $200 left after needs and wants. She owes $3,000 on a card at 24% APR. What\'s the best use of the $200?',
          options: [
            'Split 50/50 between savings and the card',
            'Save all $200 first',
            'Pay the card first, build emergency fund after',
            'Invest in stocks for higher returns',
          ],
          correct: 2,
          explanation:
            'A 24% APR card costs far more than any safe savings rate. Eliminating high-interest debt first is almost always the highest-return move available to a new earner.',
        },
        {
          id: 'q3-4',
          text: "A common budgeting mistake is forgetting 'irregular' expenses. Which of these is an example of an irregular expense?",
          options: [
            'Monthly rent',
            'Weekly groceries',
            'Annual car registration and holiday gifts',
            'Daily coffee',
          ],
          correct: 2,
          explanation:
            'Irregular expenses like car registration, annual subscriptions, and holiday gifts show up only a few times per year — but they are predictable. Reserve a monthly fraction (e.g., $25/month for a $300 annual cost) so they never catch you off guard.',
        },
        {
          id: 'q3-5',
          text: 'Net income: $2,400/month. Fixed expenses: $1,400. Savings target: $200. Someone keeps running out of money before the month ends. What is the most useful first step?',
          options: [
            'Earn more money before making a budget',
            'Track every dollar spent for 30 days to find the gap',
            'Stop saving and use the $200 for spending',
            'Take out a personal loan to cover the shortfall',
          ],
          correct: 1,
          explanation:
            '$2,400 − $1,400 − $200 = $800 available (~$184/week). If the money runs out early, the 30-day cash-flow log shows the exact overspend category. Diagnosis before action.',
        },
      ],
      exitTicket: {
        questions: [
          {
            id: 'et3-1',
            text: 'In the 50/30/20 rule, what does the "20" stand for?',
            options: [
              '20% for rent',
              '20% for savings and debt repayment',
              '20% for wants and entertainment',
              '20% for taxes',
            ],
            correct: 1,
            explanation: '50% covers needs, 30% covers wants, and 20% goes to savings and debt payoff. The 20% is the wealth-building bucket — paying yourself first.',
          },
          {
            id: 'et3-2',
            text: 'You budget $800 for needs but spend $950. What is the most useful next step?',
            options: [
              'Stop budgeting — it isn\'t working',
              'Identify exactly which need category overspent by $150',
              'Immediately cut your savings to cover it',
              'Ignore it — small amounts don\'t compound',
            ],
            correct: 1,
            explanation: 'A $150 overspend means one category is off — probably housing, transport, or groceries. Find it, then decide whether to cut, earn more, or reclassify. Diagnosis before action.',
          },
        ],
      },
    },
    // ── Unit 4 ───────────────────────────────────────────────────────────
    {
      id: 'unit-4',
      number: 4,
      title: 'Check Your Understanding',
      character: 'keito',
      duration: '25 min',
      intro:
        'Time to put it all together. This unit reviews key concepts from the full course — paycheck anatomy, deductions, budgeting strategy, and cash-flow thinking — applied in one integrated real-world scenario.',
      questions: [
        {
          id: 'q4-1',
          text: "Keito's first job pays $16.50/hr for 40 hrs/week. He estimates 25% will go to taxes and FICA. Which best describes his weekly net pay?",
          options: [
            'About $660 (full gross pay)',
            'About $495 (after 25% deductions)',
            'About $550 (only FICA withheld)',
            'About $400 (all taxes combined)',
          ],
          correct: 1,
          explanation:
            'Gross = $16.50 × 40 = $660. After 25% deductions ($165), net ≈ $495. That\'s the number to build a budget around — not the gross figure on the job offer.',
        },
        {
          id: 'q4-2',
          text: "Using 50/30/20 on Keito's ~$2,145/month net, which allocation is correct?",
          options: [
            'Needs $1,072 · Wants $643 · Savings $429',
            'Savings gets 50% first, then needs and wants split the rest',
            'Wants and savings share the 50% category together',
            'The rule only applies to annual income above $30,000',
          ],
          correct: 0,
          explanation:
            '50% × $2,145 ≈ $1,072 (needs) · 30% ≈ $643 (wants) · 20% ≈ $429 (savings/debt). These are targets — real life will require adjustments, especially in high-cost areas.',
        },
        {
          id: 'q4-3',
          text: 'Which combination best describes a financially healthy first-paycheck strategy?',
          options: [
            'Spend gross pay, save whatever remains',
            'Know your net pay, track needs vs. wants, pay yourself first',
            'Avoid deductions by working cash-only jobs',
            'Wait until you earn more before starting a budget',
          ],
          correct: 1,
          explanation:
            'Financial health starts with knowing your real take-home, separating needs from wants, and automating savings before discretionary spending. These habits compound over a career.',
        },
        {
          id: 'q4-4',
          text: "The Caphè financial decision workflow starts with 'Define the financial problem.' What comes immediately after?",
          options: [
            'Choose or recommend an action',
            'Identify the information needed',
            'Record the decision and assumptions',
            'Run the simplest useful calculation',
          ],
          correct: 1,
          explanation:
            "The full sequence is: Problem → Information → System → Workflow → Decision → Outcome → Feedback. After defining the problem, identify what information you need — separating facts from assumptions — before calculating.",
        },
        {
          id: 'q4-5',
          text: "Keito earns $2,145/month net. He sets aside $1,072 for needs, $429 for savings, and has $644 left for wants. At month-end he has $80 left. The most financially sound response is:",
          options: [
            'Take out a credit card to cover the difference next month',
            'Track spending for 30 days and find which want category overspent',
            'Reduce savings to $229 to give more room to spend',
            'Assume the budget is broken and stop tracking',
          ],
          correct: 1,
          explanation:
            '$644 budget − $80 remaining = $564 spent on wants vs. a $644 target — slightly over in some category. A 30-day cash-flow log identifies exactly where. Cutting savings removes the long-term safety net; debt makes it worse. Tracking is free.',
        },
      ],
      exitTicket: {
        questions: [
          {
            id: 'et4-1',
            text: 'A healthy first-paycheck strategy begins with knowing your ___ pay, not your ___ pay.',
            options: [
              'Gross / Net',
              'Net / Gross',
              'Monthly / Weekly',
              'Taxable / Pre-tax',
            ],
            correct: 1,
            explanation: 'Net pay is what actually hits your bank account. Building a budget on gross pay always leads to a shortfall — you plan for $660 but only receive $495.',
          },
          {
            id: 'et4-2',
            text: 'In the Caphè financial decision workflow, after you define the financial problem the next step is to identify ___.',
            options: [
              'The best action to take immediately',
              'The information needed to decide',
              'The final outcome you want',
              'The budget category it falls under',
            ],
            correct: 1,
            explanation: 'The sequence: Problem → Information → System → Workflow → Decision → Outcome → Feedback. After framing the problem, gather the facts — separating what you know from what you\'re assuming.',
          },
        ],
      },
    },
  ],
};

// Coming-soon unit shells — shown as locked previews in the course outline
export const SHELL_UNITS: CourseUnit[] = [
  {
    id: 'unit-5',
    number: 5,
    title: 'Building an Emergency Fund',
    character: 'ayden',
    duration: '30 min',
    intro: 'Life is unpredictable. A 3–6 month emergency fund is the single most important financial safety net you can build — and you can start with $25.',
    questions: [],
    locked: true,
  },
  {
    id: 'unit-6',
    number: 6,
    title: 'Credit Scores & Debt Basics',
    character: 'zoey',
    duration: '35 min',
    intro: 'Your credit score affects rent, car loans, and even job applications. Learn how it is calculated, what moves it, and how to build it from zero.',
    questions: [],
    locked: true,
  },
  {
    id: 'unit-7',
    number: 7,
    title: 'Investing Your First Dollar',
    character: 'keito',
    duration: '40 min',
    intro: 'Index funds, compound interest, and employer match — three concepts that can double your net worth over a career. No finance degree required.',
    questions: [],
    locked: true,
  },
];

// Shell courses — shown as locked cards on the dashboard
export const SHELL_COURSES: CourseShell[] = [
  {
    id: 'caphe-fin-5-001',
    code: 'CAPHE-FIN-5-001',
    title: 'Money Foundations',
    subtitle: 'Financial Literacy · Grade 5 · Modules 01–04',
    description: 'An introduction to money for 5th graders — needs vs. wants, earning and saving, spending decisions, and setting a simple savings goal. The building blocks for every money skill that follows.',
    status: 'coming_soon',
  },
  {
    id: 'caphe-fin-002',
    code: 'CAPHE-FIN-002',
    title: 'Banking, Saving & Interest',
    subtitle: 'Financial Literacy · Modules 07–10',
    description: 'Open your first checking and savings account, understand how compound interest works for and against you, set up automatic savings, and learn how banks make money on your deposits.',
    status: 'coming_soon',
  },
];

export const MOCK_LEARNER: LearnerProfile = {
  id: 'learner-demo',
  name: 'Learner',
  enrolledCourses: ['caphe-fin-001'],
  progress: {
    'caphe-fin-001': {
      courseId: 'caphe-fin-001',
      completedUnits: [],
      currentUnitId: 'unit-1',
      percentComplete: 0,
    },
  },
};
