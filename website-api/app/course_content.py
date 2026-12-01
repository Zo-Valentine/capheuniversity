"""
CAPHE-FIN-001 · Budgeting & Your First Paycheck
Canonical course content — matches the Moodle course shell (course_id=7)
and the React classroom schema (units, questions, characters).

Source modules:
  Unit 1 & 2 → Moodle Module 04 (Income + Pay) + Module 05 (Taxes)
  Unit 3     → Moodle Module 06 (Budgeting + Cash Flow)
  Unit 4     → Synthesis of Modules 04–06

Questions are authored here (not fetched from Moodle question bank) so
the headless LX serves structured content without a Moodle quiz renderer.
Unit titles match the Animated Character System Poster (production ref).
"""
from __future__ import annotations
from typing import Any, Dict

COURSE: Dict[str, Any] = {
    "id": "caphe-fin-001",
    "slug": "budgeting-first-paycheck",
    "code": "CAPHE-FIN-001",
    "title": "Budgeting & Your First Paycheck",
    "subtitle": "Financial Literacy · Modules 04–06",
    "description": (
        "Explore how a first paycheck becomes a sustainable financial plan. "
        "Using California minimum-wage scenarios, you'll practice expense "
        "classification, build a personal budget using the 50/30/20 rule, "
        "and experience real trade-offs — from paycheck anatomy to cash flow."
    ),
    "units": [
        # ── Unit 1 ─────────────────────────────────────────────────────────
        {
            "id": "unit-1",
            "moodle_cmid": 12,          # Module 04: Income + Pay page
            "number": 1,
            "title": "Understanding Your Paycheck",
            "character": "zoey",
            "duration": "35 min",
            "intro": (
                "Your first paycheck can be surprising — the number at the top "
                "(gross pay) is bigger than the amount you actually receive "
                "(net pay). Let's break down exactly where your money goes and why, "
                "line by line on a real pay stub."
            ),
            "questions": [
                {
                    "id": "q1-1",
                    "text": "What is the difference between gross pay and net pay?",
                    "options": [
                        "Gross pay is after taxes; net pay is before taxes",
                        "Gross pay is before deductions; net pay is your take-home amount",
                        "They are always the same amount",
                        "Net pay includes overtime; gross pay does not",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Gross pay is your total earnings before any deductions. "
                        "Net pay (take-home pay) is what you actually receive after "
                        "FICA, income tax withholding, and any other deductions are subtracted."
                    ),
                },
                {
                    "id": "q1-2",
                    "text": "FICA taxes on your pay stub fund which two programs?",
                    "options": [
                        "Medicare and Medicaid",
                        "Social Security and Medicare",
                        "Unemployment Insurance and Social Security",
                        "Federal and State income taxes",
                    ],
                    "correct": 1,
                    "explanation": (
                        "FICA (Federal Insurance Contributions Act) funds Social Security "
                        "(6.2% of wages) and Medicare (1.45%). "
                        "Both are mandatory for every W-2 employee — no exceptions."
                    ),
                },
                {
                    "id": "q1-3",
                    "text": (
                        "Ayden earns $17/hr and works 40 hours. His gross pay is $680. "
                        "After deductions of $102, what is his net pay?"
                    ),
                    "options": ["$680", "$578", "$102", "$640"],
                    "correct": 1,
                    "explanation": (
                        "Net pay = Gross pay − Deductions = $680 − $102 = $578. "
                        "$578 is the amount deposited into Ayden's account — "
                        "not the gross figure he planned his spending around."
                    ),
                },
                {
                    "id": "q1-4",
                    "text": (
                        "Which of these items appears on a pay stub as a mandatory "
                        "deduction that every W-2 worker sees?"
                    ),
                    "options": [
                        "401(k) contribution",
                        "Health insurance premium",
                        "FICA withholding",
                        "Gym membership reimbursement",
                    ],
                    "correct": 2,
                    "explanation": (
                        "FICA withholding (Social Security + Medicare) is mandatory for "
                        "all W-2 employees by federal law. 401(k) and health insurance "
                        "are voluntary. A gym membership would be a benefit, not a deduction."
                    ),
                },
                {
                    "id": "q1-5",
                    "text": (
                        "A job pays $15/hr. You work 20 hours. The pay stub shows "
                        "$300 gross, $18 federal tax, $6 state tax, and $22.95 FICA. "
                        "What is your net pay?"
                    ),
                    "options": ["$300.00", "$275.05", "$253.05", "$282.00"],
                    "correct": 2,
                    "explanation": (
                        "$300 − $18 − $6 − $22.95 = $253.05. "
                        "This is the Module 04 worked example straight from your pay stub. "
                        "Planning a budget around $300 instead of $253.05 would leave "
                        "you $47 short every pay period."
                    ),
                },
            ],
        },
        # ── Unit 2 ─────────────────────────────────────────────────────────
        {
            "id": "unit-2",
            "moodle_cmid": 13,          # Module 05: Taxes page
            "number": 2,
            "title": "Gross vs. Net Pay",
            "character": "ayden",
            "duration": "30 min",
            "intro": (
                "Now that you know the difference, let's go deeper. "
                "Understanding each line of your pay stub — federal withholding, "
                "state tax, FICA, and voluntary deductions — gives you the power "
                "to plan accurately and adjust your withholding strategically."
            ),
            "questions": [
                {
                    "id": "q2-1",
                    "text": (
                        "Which of these is a mandatory paycheck deduction "
                        "you cannot opt out of?"
                    ),
                    "options": [
                        "Health insurance premium",
                        "FICA (Social Security + Medicare)",
                        "401(k) contribution",
                        "Union dues",
                    ],
                    "correct": 1,
                    "explanation": (
                        "FICA taxes are required by federal law. Every W-2 employee "
                        "pays Social Security (6.2%) and Medicare (1.45%) — "
                        "no exceptions, regardless of income level."
                    ),
                },
                {
                    "id": "q2-2",
                    "text": (
                        "If you want to increase your take-home pay without changing "
                        "your salary, which action directly raises net pay?"
                    ),
                    "options": [
                        "Working overtime",
                        "Adjusting your W-4 withholding",
                        "Switching to bi-weekly pay",
                        "Setting up direct deposit",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Your W-4 tells your employer how much federal income tax to "
                        "withhold. Adjusting it changes net pay immediately — FICA "
                        "stays fixed, only federal income tax withholding changes."
                    ),
                },
                {
                    "id": "q2-3",
                    "text": (
                        "Zari's pay stub shows: Gross $2,800 | Federal tax $280 | "
                        "State tax $98 | FICA $214 | Health ins. $120. "
                        "What is her net pay?"
                    ),
                    "options": ["$2,800", "$2,208", "$2,088", "$2,406"],
                    "correct": 2,
                    "explanation": (
                        "$2,800 − $280 − $98 − $214 − $120 = $2,088. "
                        "Health insurance here is a voluntary but pre-tax deduction, "
                        "so it also reduces her taxable income."
                    ),
                },
                {
                    "id": "q2-4",
                    "text": (
                        "You earn $1,200/month. The tax rate is 10% on the first "
                        "$1,000 and 12% on anything above. How much federal tax "
                        "do you owe — based on marginal brackets?"
                    ),
                    "options": ["$144 (12% of $1,200)", "$124 ($100 + $24)", "$120 (10% of $1,200)", "$100 (10% of $1,000 only)"],
                    "correct": 1,
                    "explanation": (
                        "Marginal brackets tax only the income within each band. "
                        "10% × $1,000 = $100, plus 12% × $200 = $24. Total = $124. "
                        "A raise into a higher bracket taxes only the new portion — "
                        "not all of your income."
                    ),
                },
                {
                    "id": "q2-5",
                    "text": (
                        "A pre-tax deduction (like a 401k or FSA) reduces your "
                        "taxable income. What is the main benefit of this?"
                    ),
                    "options": [
                        "It eliminates FICA taxes entirely",
                        "It lowers the amount of income subject to federal tax withholding",
                        "It increases your gross pay",
                        "It is deducted after FICA and income taxes are calculated",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Pre-tax deductions reduce the income the IRS sees, lowering "
                        "federal (and often state) income tax withholding. FICA is "
                        "calculated on gross wages and is not reduced by most pre-tax "
                        "deductions. The practical effect: a $200/month 401(k) "
                        "contribution costs you less than $200 in take-home pay."
                    ),
                },
            ],
        },
        # ── Unit 3 ─────────────────────────────────────────────────────────
        {
            "id": "unit-3",
            "moodle_cmid": 14,          # Module 06: Budgeting + Cash Flow page
            "number": 3,
            "title": "Build Your Budget",
            "character": "zari",
            "duration": "45 min",
            "intro": (
                "A budget is not a restriction — it is a control system. "
                "The 50/30/20 rule gives you a simple starting framework: "
                "50% for needs, 30% for wants, 20% for savings and debt. "
                "Let's apply it to a California scenario and stress-test it."
            ),
            "questions": [
                {
                    "id": "q3-1",
                    "text": (
                        "Zari earns $2,400/month net. Using the 50/30/20 rule, "
                        "how much should go to needs (rent, food, transport)?"
                    ),
                    "options": ["$480", "$720", "$1,200", "$960"],
                    "correct": 2,
                    "explanation": (
                        "50% × $2,400 = $1,200. In Los Angeles, the average 1-BR "
                        "runs ~$1,800/mo — Zari will likely need a roommate or "
                        "the envelope method to stay on target."
                    ),
                },
                {
                    "id": "q3-2",
                    "text": "Which of these is a 'want' rather than a 'need'?",
                    "options": [
                        "Groceries",
                        "Monthly streaming subscriptions",
                        "Minimum credit card payment",
                        "Health insurance co-pay",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Streaming services are discretionary (wants). "
                        "Groceries, minimum debt payments, and health costs are needs "
                        "because skipping them causes real, immediate harm."
                    ),
                },
                {
                    "id": "q3-3",
                    "text": (
                        "Zari has $200 left after needs and wants. She owes $3,000 "
                        "on a card at 24% APR. What's the best use of the $200?"
                    ),
                    "options": [
                        "Split 50/50 between savings and the card",
                        "Save all $200 first",
                        "Pay the card first, build emergency fund after",
                        "Invest in stocks for higher returns",
                    ],
                    "correct": 2,
                    "explanation": (
                        "A 24% APR card costs far more than any safe savings rate. "
                        "Eliminating high-interest debt first is almost always the "
                        "highest-return move available to a new earner."
                    ),
                },
                {
                    "id": "q3-4",
                    "text": (
                        "A common budgeting mistake is forgetting 'irregular' expenses. "
                        "Which of these is an example of an irregular expense?"
                    ),
                    "options": [
                        "Monthly rent",
                        "Weekly groceries",
                        "Annual car registration and holiday gifts",
                        "Daily coffee",
                    ],
                    "correct": 2,
                    "explanation": (
                        "Irregular expenses like car registration, annual subscriptions, "
                        "and holiday gifts show up only a few times per year — but "
                        "they are predictable. A solid budget reserves a monthly "
                        "fraction (e.g., $300 ÷ 12 = $25/month for a $300 expense) "
                        "so they never catch you off guard."
                    ),
                },
                {
                    "id": "q3-5",
                    "text": (
                        "Net income: $2,400/month. Fixed expenses: $1,400. "
                        "Savings target: $200. Someone keeps running out of money "
                        "before the month ends. What is the most useful first step?"
                    ),
                    "options": [
                        "Earn more money before making a budget",
                        "Track every dollar spent for 30 days to find the gap",
                        "Stop saving and use the $200 for spending",
                        "Take out a personal loan to cover the shortfall",
                    ],
                    "correct": 1,
                    "explanation": (
                        "$2,400 − $1,400 − $200 = $800 available for variable spending "
                        "(about $184/week). If someone is spending $250/week, the "
                        "30-day cash-flow plan surfaces the exact leak before the bank "
                        "account does. Diagnosis precedes any solution."
                    ),
                },
            ],
        },
        # ── Unit 4 ─────────────────────────────────────────────────────────
        {
            "id": "unit-4",
            "moodle_cmid": 14,          # Module 06 capstone — same page as Unit 3
            "number": 4,
            "title": "Check Your Understanding",
            "character": "keito",
            "duration": "25 min",
            "intro": (
                "Time to put it all together. This unit reviews the key concepts "
                "from the full course — paycheck anatomy, deductions, budgeting "
                "strategy, and cash-flow thinking — applied in one integrated "
                "real-world scenario."
            ),
            "questions": [
                {
                    "id": "q4-1",
                    "text": (
                        "Keito's first job pays $16.50/hr for 40 hrs/week. "
                        "He estimates 25% will go to taxes and FICA. "
                        "Which best describes his weekly net pay?"
                    ),
                    "options": [
                        "About $660 (full gross pay)",
                        "About $495 (after 25% deductions)",
                        "About $550 (only FICA withheld)",
                        "About $400 (all taxes combined)",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Gross = $16.50 × 40 = $660. After 25% deductions ($165), "
                        "net ≈ $495. That's the number to build a budget around — "
                        "not the gross figure on the job offer."
                    ),
                },
                {
                    "id": "q4-2",
                    "text": (
                        "Using 50/30/20 on Keito's ~$2,145/month net, "
                        "which allocation is correct?"
                    ),
                    "options": [
                        "Needs $1,072 · Wants $643 · Savings $429",
                        "Savings gets 50% first, then needs and wants split the rest",
                        "Wants and savings share the 50% category together",
                        "The rule only applies to annual income above $30,000",
                    ],
                    "correct": 0,
                    "explanation": (
                        "50% × $2,145 ≈ $1,072 (needs) · 30% ≈ $643 (wants) · "
                        "20% ≈ $429 (savings/debt). These are targets — "
                        "real life will require adjustments, especially in high-cost areas."
                    ),
                },
                {
                    "id": "q4-3",
                    "text": (
                        "Which combination best describes a financially healthy "
                        "first-paycheck strategy?"
                    ),
                    "options": [
                        "Spend gross pay, save whatever remains",
                        "Know your net pay, track needs vs. wants, pay yourself first",
                        "Avoid deductions by working cash-only jobs",
                        "Wait until you earn more before starting a budget",
                    ],
                    "correct": 1,
                    "explanation": (
                        "Financial health starts with knowing your real take-home, "
                        "separating needs from wants, and automating savings before "
                        "discretionary spending. These habits compound over a career."
                    ),
                },
                {
                    "id": "q4-4",
                    "text": (
                        "The Caphè financial decision workflow starts with 'Define "
                        "the financial problem.' What comes immediately after?"
                    ),
                    "options": [
                        "Choose or recommend an action",
                        "Identify the information needed",
                        "Record the decision and assumptions",
                        "Run the simplest useful calculation",
                    ],
                    "correct": 1,
                    "explanation": (
                        "The full sequence is: Problem → Information → System → "
                        "Workflow → Decision → Outcome → Feedback. After defining "
                        "the problem, you must identify what information you actually "
                        "need — separating facts from assumptions — before calculating."
                    ),
                },
                {
                    "id": "q4-5",
                    "text": (
                        "Keito earns $2,145/month net. He sets aside $1,072 for needs, "
                        "$429 for savings, and has $644 left for wants. At month-end "
                        "he has $80 left. The most financially sound response is:"
                    ),
                    "options": [
                        "Take out a credit card to cover the difference next month",
                        "Track spending for 30 days and find which want category overspent",
                        "Reduce savings to $229 to give more room to spend",
                        "Assume the budget is broken and stop tracking",
                    ],
                    "correct": 1,
                    "explanation": (
                        "$644 budget − $80 remaining = $564 spent on wants vs. a $644 "
                        "target — slightly over in some category. A 30-day cash-flow "
                        "log identifies exactly where. Cutting savings removes the "
                        "long-term safety net; debt makes it worse. Tracking is free."
                    ),
                },
            ],
        },
    ],
}
