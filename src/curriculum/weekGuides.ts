import type { WeekGuide } from '../types';

/**
 * Editorial guides for all 17 weeks of the workbook schedule.
 * Session blocks for every week sum EXACTLY to workbookData.weeks[i].estimatedPomodoros.
 * Every assigned lecture (S1–S26) has a source-grounded offline prep or follow-up prompt.
 */
export const WEEK_GUIDES: WeekGuide[] = [
  {
    weekNumber: 1,
    decisionQuestion:
      'Am I estimating intrinsic value, pricing relative to peers, or valuing contingent optionality—and what evidence does each approach actually demand?',
    studyOrder: [
      'Watch Spring 2025 Sessions 1, 2, and 3 first (big picture, Bermuda Triangle of valuation, and cash-flow consistency).',
      'Read Ch 1 (Close, starts p. 1) and Ch 2 (Close, starts p. 13).',
      'Complete the three-arguments classification drill and cash-flow/discount-rate consistency check.',
      'Select your course company in the Model tab, log your starting thesis, and note its latest 10-K and 10-Q.',
    ],
    deliverable:
      'Classify any valuation pitch cleanly as intrinsic value, pricing, or optionality, and initialize your running company model with a dated thesis and filing list.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Classify three valuation arguments on one business (Intrinsic vs. Pricing vs. Optionality).',
      recommendedExerciseId: 'ch1-three-arguments',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 1–3 (Spring 2025)', blocks: 5, kind: 'lecture', detail: 'Class themes, Bermuda Triangle of valuation, intrinsic/pricing/options overview & cash-flow consistency.' },
      { title: 'Close Read: Ch 1 & Ch 2', blocks: 4, kind: 'reading', detail: 'Focus on valuation biases, philosophical pillars, and matching cash flows to discount rates.' },
      { title: 'App Exercises: Ch 1 & Ch 2 Drills', blocks: 3, kind: 'practice', detail: 'Three-arguments case, bias diagnosis, and cash-flow consistency transfer.' },
      { title: 'Model Milestone: Pick Company & Filings', blocks: 2, kind: 'model', detail: 'Choose your running company (or test Northstar sample), record starting thesis & latest 10-K/10-Q.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S1',
        kind: 'prep',
        prompt: 'Before watching Session 1: write down one valuation preconception you currently hold (e.g., "good management justifies a higher multiple") and ask whether it belongs in cash flows, growth, or risk.',
        keyTakeaway: 'Every valuation model embeds analyst bias; naming your priors early keeps bias from hiding inside discount rates or terminal multiples.',
        sourceBasis: 'NYU Stern Spring 2025 Session 1 outline: valuation priors and preconceptions.',
      },
      {
        lectureId: 'S2',
        kind: 'followup',
        prompt: 'After Session 2: explain how the "Bermuda Triangle of Valuation" (bias, uncertainty, complexity) causes complex models to feel safer while hiding simple errors.',
        keyTakeaway: 'Adding 40 spreadsheet tabs does not reduce fundamental business uncertainty; parsimony exposes the few inputs that actually drive value.',
        sourceBasis: 'NYU Stern Spring 2025 Session 2 outline: Bermuda Triangle; intrinsic, relative & real options.',
      },
      {
        lectureId: 'S3',
        kind: 'followup',
        prompt: 'After Session 3: state the cash-flow consistency rule connecting equity vs. firm cash flows, nominal vs. real terms, and currency.',
        keyTakeaway: 'Equity cash flows must be discounted at cost of equity and firm cash flows at WACC—in the exact same currency and inflation basis.',
        sourceBasis: 'NYU Stern Spring 2025 Session 3 outline: cash flow consistency.',
      },
    ],
  },
  {
    weekNumber: 2,
    decisionQuestion:
      'What financial-statement items define true debt, cash, leases, and share count—and which risks actually belong in a discount rate versus inside expected cash flows?',
    studyOrder: [
      'Skim Ch 3 (starts p. 29; flagged for revisit later; optionally watch Tools #1 on reading a 10-K).',
      'Watch Spring 2025 Session 4 (DCF big picture; what risk matters and what does not).',
      'Close Read Ch 4 (starts p. 61) on diversification, marginal investor, and risk-return models.',
      'Lay out 3–5 years of historical statements for your company in Model, flagging debt, cash, leases, and shares.',
    ],
    deliverable:
      'Trace working-capital changes across all three statements, separate diversifiable from market risk, and populate 3–5 historical years of core balance-sheet and income items.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Separate diversifiable company-specific risk from systematic market risk.',
      recommendedExerciseId: 'ch4-diversifiable-vs-market',
    },
    fullStudySessions: [
      { title: 'Skim Ch 3 + Optional Tools #1', blocks: 2, kind: 'reading', detail: 'Accounting refresher: working capital mechanics, debt, leases, and share-count footnotes.' },
      { title: 'Watch Session 4 (Risk & DCF Big Picture)', blocks: 2, kind: 'lecture', detail: 'Distinguish what risk belongs in the discount rate vs. expected cash flows.' },
      { title: 'Close Read: Ch 4 (Basics of Risk)', blocks: 4, kind: 'reading', detail: 'CAPM, APM, multi-factor models, marginal investor logic, and why beta measures marginal portfolio risk.' },
      { title: 'App Exercises: Ch 3 WC Trace & Ch 4 Risk Cases', blocks: 3, kind: 'practice', detail: 'Three-statement working-capital trace, risk classification, and CAPM transfer.' },
      { title: 'Model Milestone: 3–5 Yr Historicals & Claims', blocks: 2, kind: 'model', detail: 'Record historical revenue, EBIT, D&A, CapEx, WC, debt, cash, leases, and diluted shares.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S4',
        kind: 'prep',
        prompt: 'Before Session 4: if a single-drug biotech faces a 50% FDA binary rejection risk, should you add +8% to its discount rate or model the 50% failure probability in expected cash flows?',
        keyTakeaway: 'Diversifiable company-specific binary risks belong in expected cash flows or scenarios—not arbitrarily stuffed into beta/WACC.',
        sourceBasis: 'NYU Stern Spring 2025 Session 4 outline: DCF big picture; risk, what matters and what does not.',
      },
    ],
  },
  {
    weekNumber: 3,
    decisionQuestion:
      'Which risk-free rate matches my forecast currency, how do I measure a company’s true country-risk exposure, and how do I defend a dated equity risk premium?',
    studyOrder: [
      'Review Session 4 (risk-free rate segment) and watch Sessions 5 and 6 (ERP, country risk, implied ERP).',
      'Close Read Ch 7 (starts p. 157).',
      'Check Damodaran’s Datasets page for current implied ERP and country default spreads.',
      'Set your company’s Risk-Free Rate, Mature Market ERP, and Country Risk Premium (with dated sources) in Model.',
    ],
    deliverable:
      'Select a currency-consistent default-free risk-free rate, compute revenue-weighted country risk exposure, and record a dated, defensible ERP in your model.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Pick a default-adjusted risk-free rate and compare two firms incorporated in the same country with different revenue mixes.',
      recommendedExerciseId: 'ch7-rf-currency-country',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 4 (review), 5 & 6', blocks: 5, kind: 'lecture', detail: 'Risk-free rates across currencies, historical vs. implied ERP, and revenue-weighted country risk.' },
      { title: 'Close Read: Ch 7 (Riskless Rates & Risk Premiums)', blocks: 4, kind: 'reading', detail: 'Default spread stripping, mature ERP, sovereign spreads, and company lambda.' },
      { title: 'App Exercises: Ch 7 Currency, CRP & ERP Cases', blocks: 3, kind: 'practice', detail: 'Default-adjusted Rf, same-country dual-exposure comparison, and implied ERP derivation.' },
      { title: 'Model Milestone: Discount Rate Part 1', blocks: 2, kind: 'model', detail: 'Lock Rf, implied ERP, and country risk premium with dates and sources.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S5',
        kind: 'followup',
        prompt: 'After Session 5: when valuing a Brazilian operating business in Brazilian Reais (BRL), why can you NOT use the raw 10-year Brazilian government bond yield as your risk-free rate?',
        keyTakeaway: 'Because sovereign bonds of non-Aaa governments embed sovereign default risk; you must subtract the local-currency default spread to isolate the true BRL risk-free rate.',
        sourceBasis: 'NYU Stern Spring 2025 Session 5 outline: closure on risk free rates; ERP and country risk premiums.',
      },
      {
        lectureId: 'S6',
        kind: 'followup',
        prompt: 'After Session 6: why does revenue geography (and production footprint) matter far more than country of incorporation when estimating company country-risk exposure?',
        keyTakeaway: 'An exporter incorporated in an emerging market that sells globally in USD carries very different country risk than a purely domestic utility incorporated in the exact same city.',
        sourceBasis: 'NYU Stern Spring 2025 Session 6 outline: implied ERP; company exposure to country risk.',
      },
    ],
  },
  {
    weekNumber: 4,
    decisionQuestion:
      'How do I build a bottom-up levered beta, estimate marginal borrowing cost, and combine them into a market-weighted WACC without textbook errors?',
    studyOrder: [
      'Watch Spring 2025 Sessions 7 and 8 (first half on cost of debt and WACC).',
      'Close Read Ch 8 (starts p. 189 — ~52 pages est., longest chapter in the spine).',
      'Work through the peer unlever/relever beta drill and diagnose book-weight and pre-tax cost-of-debt errors.',
      'Complete Discount Rate Part 2 (bottom-up beta, synthetic cost of debt, and market-weight WACC) in Model.',
    ],
    deliverable:
      'Compute a clean bottom-up beta, synthetic credit-rating cost of debt, and market-value-weighted WACC—and spot book-weight or pre-tax debt errors immediately.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Unlever peer beta, relever to target capital structure, and calculate market-weighted WACC.',
      recommendedExerciseId: 'ch8-bottomup-wacc',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 7 & 8 (Cost of Capital)', blocks: 4, kind: 'lecture', detail: 'Bottom-up betas, synthetic ratings, lease debt, and market-value WACC.' },
      { title: 'Close Read: Ch 8 (~52 pages est.)', blocks: 5, kind: 'reading', detail: 'Regression beta noise, unlevering/relevering, cash adjustment, synthetic ratings, hybrid securities.' },
      { title: 'App Exercises: Ch 8 Beta, Kd & WACC Diagnostics', blocks: 4, kind: 'practice', detail: 'Unlever/relever calculation, book-weight vs. pre-tax Kd diagnosis, and fintech/bank transfer.' },
      { title: 'Model Milestone: Discount Rate Part 2 (WACC)', blocks: 2, kind: 'model', detail: 'Update bottom-up beta, pre-tax Kd, marginal tax rate, and market-value weights in Model.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S7',
        kind: 'prep',
        prompt: 'Before Session 7: list two reasons a 2-year regression beta against the S&P 500 is unreliable for valuing a company that recently changed business mix or leverage.',
        keyTakeaway: 'Single-stock regression betas carry huge standard errors and reflect historical business mix and historical leverage rather than current operating risk and capital structure.',
        sourceBasis: 'NYU Stern Spring 2025 Session 7 outline: measuring relative risk; bottom up betas.',
      },
      {
        lectureId: 'S8',
        kind: 'followup',
        prompt: 'After Session 8: why must you use the current marginal borrowing rate and the marginal (statutory) tax rate—not the historical coupon or effective tax rate—when computing after-tax cost of debt?',
        keyTakeaway: 'Debt capital must be priced at what lenders demand TODAY, and interest expense shields the next dollar of taxable income at the marginal tax rate.',
        sourceBasis: 'NYU Stern Spring 2025 Session 8 outline: cost of debt and cost of capital; first steps on cash flows.',
      },
    ],
  },
  {
    weekNumber: 5,
    decisionQuestion:
      'How do I clean up reported earnings and reconstruct consistent base-year FCFF and FCFE?',
    studyOrder: [
      'Review Session 8 (cash flows start) and watch Session 9 (R&D capitalization, taxes, CapEx, WC, FCFE).',
      'Close Read Ch 9 (starts p. 241) and Ch 10 (starts p. 269).',
      'Solve the R&D EBIT adjustment, LTM diagnosis, and dual FCFF/FCFE bridge exercises.',
      'Save your company’s reconciled base-year cash-flow bridge (including R&D/lease adjustments) in Model.',
    ],
    deliverable:
      'Produce a reconciled base-year earnings cleanup and FCFF/FCFE cash-flow bridge with correct working-capital signs and debt-flow placement.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Reconstruct FCFF and FCFE from reported earnings and explain the WC sign and net borrowing.',
      recommendedExerciseId: 'ch10-fcff-fcfe-bridge',
    },
    fullStudySessions: [
      { title: 'Watch Session 8 (review) & Session 9', blocks: 3, kind: 'lecture', detail: 'Updating earnings, capitalizing R&D, normalizing, tax rates, CapEx, WC, and FCFE.' },
      { title: 'Close Read: Ch 9 & Ch 10', blocks: 6, kind: 'reading', detail: 'Earnings cleanup, leases & R&D capitalization, and exact FCFF/FCFE derivation.' },
      { title: 'App Exercises: Ch 9 & Ch 10 Bridges & Diagnostics', blocks: 4, kind: 'practice', detail: 'R&D EBIT calc, LTM error diagnosis, FCFF/FCFE bridge, and negative-WC transfer.' },
      { title: 'Model Milestone: Base-Year Cash-Flow Bridge', blocks: 2, kind: 'model', detail: 'Lock base EBIT, R&D/lease adjustments, CapEx, D&A, ΔWC, and base FCFF/FCFE.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S9',
        kind: 'followup',
        prompt: 'After Session 9: trace how capitalizing R&D changes (1) Adjusted EBIT, (2) Net CapEx, (3) Base FCFF, and (4) Return on Invested Capital (ROIC).',
        keyTakeaway: 'Adding (Current R&D − R&D Amort) to both EBIT and Net CapEx leaves base FCFF unchanged while making operating margin, invested capital, and ROIC economically accurate.',
        sourceBasis: 'NYU Stern Spring 2025 Session 9 outline: capitalizing R&D, normalizing earnings, cap ex, working capital, FCFE.',
      },
    ],
  },
  {
    weekNumber: 6,
    decisionQuestion:
      'How much reinvestment does my growth forecast force—and can the company realistically earn the return on new capital that growth requires?',
    studyOrder: [
      'Watch Spring 2025 Session 10 and the growth segment of Session 11.',
      'Close Read Ch 11 (starts p. 295 — ~46 pages est.).',
      'Complete the implied reinvestment calculation and efficiency-growth diagnosis drills.',
      'Set historical, analyst-check, and fundamental growth inputs (plus Sales-to-Capital) in Model.',
    ],
    deliverable:
      'Reconcile revenue/earnings growth with reinvestment and ROIC, separate temporary efficiency growth from sustainable growth, and set explicit forecast growth in your model.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Compute the reinvestment rate implied by a 9% growth forecast at 15% ROIC and derive Year 1 FCFF.',
      recommendedExerciseId: 'ch11-implied-reinvestment',
    },
    fullStudySessions: [
      { title: 'Watch Session 10 & Session 11 (growth part)', blocks: 4, kind: 'lecture', detail: 'Historical growth traps, analyst consensus limits, fundamental growth, and efficiency growth.' },
      { title: 'Close Read: Ch 11 (~46 pages est.)', blocks: 5, kind: 'reading', detail: 'EPS vs. EBIT fundamental growth, sales-to-capital ratio, and negative-earnings growth.' },
      { title: 'App Exercises: Ch 11 Reinvestment & Efficiency Cases', blocks: 3, kind: 'practice', detail: 'Implied reinvestment calculation and turnaround efficiency-growth error diagnosis.' },
      { title: 'Model Milestone: Growth & Reinvestment Inputs', blocks: 2, kind: 'model', detail: 'Set Years 1–5 growth, target margin, and sales-to-capital ratio with rationale.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S10',
        kind: 'prep',
        prompt: 'Before Session 10: why can arithmetic average historical growth overstate true compounding, and why does high historical growth tend to fade as a company scales?',
        keyTakeaway: 'Volatility inflates arithmetic averages above geometric CAGR, and scaling makes maintaining high percentage growth exponentially harder in dollar reinvestment terms.',
        sourceBasis: 'NYU Stern Spring 2025 Session 10 outline: historical growth, analyst estimates, fundamental & efficiency growth.',
      },
      {
        lectureId: 'S11',
        kind: 'followup',
        prompt: 'Visit 1 (Growth part): check your company’s target EBIT growth divided by its reinvestment rate—does the implied marginal ROIC pass a competitive reality check?',
        keyTakeaway: 'Session 11 ties growth directly into reinvestment efficiency before bridging to terminal value next week.',
        sourceBasis: 'NYU Stern Spring 2025 Session 11 outline (growth segment).',
      },
    ],
  },
  {
    weekNumber: 7,
    decisionQuestion:
      'How do stable growth, reinvestment, and ROIC lock together in terminal value—and what observable evidence would falsify my company story?',
    studyOrder: [
      'Revisit Session 11 (terminal value part) and watch Sessions 13 (stories & numbers) and 14.',
      'Close Read Ch 12 (starts p. 341); Normal Read Ch 13 (starts p. 363).',
      'Complete the Week 7 Benchmark multi-step exercise ($1,400m / $1,500m / $1,250m) and the story-to-input mapping.',
      'Set stable growth, stable ROIC, and stable WACC in Model, and record your company story + disconfirming evidence.',
    ],
    deliverable:
      'Derive consistent terminal values linking g, reinvestment, and ROIC–WACC spread, and connect every claim in your company narrative to an input and a falsification trigger.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Run the Week 7 Terminal Value benchmark: predict operational change at 4% g and trace through TV.',
      recommendedExerciseId: 'ch12-tv-benchmark',
    },
    fullStudySessions: [
      { title: 'Watch S11 (terminal value part), S13 & S14', blocks: 5, kind: 'lecture', detail: 'Terminal value consistency, tying narrative to inputs, and story breaks/changes/shifts.' },
      { title: 'Close Read Ch 12 + Normal Read Ch 13', blocks: 5, kind: 'reading', detail: 'Mixed mode: deep rigor on Ch 12 terminal math; focused judgment read on Ch 13 narrative framework.' },
      { title: 'App Exercises: Week 7 Benchmark & Narrative Audit', blocks: 4, kind: 'practice', detail: 'Multi-step TV benchmark ($1,750m diagnostic + zero-spread transfer), g>=WACC check, story-to-input.' },
      { title: 'Model Milestone: Terminal Assumptions & Company Story', blocks: 2, kind: 'model', detail: 'Lock stable g, ROIC, WACC and record company story + disconfirming KPI trigger.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S11',
        kind: 'prep',
        prompt: 'Visit 2 (Terminal Value part): before watching, write down what happens to terminal value when you raise perpetual g from 3% to 4% if ROIC equals WACC.',
        keyTakeaway: 'When ROIC = WACC, terminal value stays completely flat (EBIT(1−t)/WACC)—higher growth requires higher reinvestment that earns zero NPV.',
        sourceBasis: 'NYU Stern Spring 2025 Session 11 outline (terminal value segment).',
      },
      {
        lectureId: 'S13',
        kind: 'followup',
        prompt: 'After Session 13: take one adjective from your company pitch (e.g., "sticky", "asset-light", "dominant") and name the exact numeric DCF input it controls.',
        keyTakeaway: 'Narrative disciplines valuation only when every qualitative adjective translates into a specific, testable number.',
        sourceBasis: 'NYU Stern Spring 2025 Session 13 outline: stories and numbers, tying story to inputs.',
      },
      {
        lectureId: 'S14',
        kind: 'followup',
        prompt: 'After Session 14: distinguish a "story break" from a "story shift" for your running company.',
        keyTakeaway: 'Pre-committing to what breaks vs. shifts your narrative prevents rationalizing bad earnings reports later.',
        sourceBasis: 'NYU Stern Spring 2025 Session 14 outline: story breaks, changes and shifts; valuing in a crisis.',
      },
    ],
  },
  {
    weekNumber: 8,
    decisionQuestion:
      'When should I value equity directly via dividends (DDM) versus potential dividends (FCFE)—and why must both use cost of equity?',
    studyOrder: [
      'Revisit Session 11 (customizing DCF models segment).',
      'Close Read Ch 14 (starts p. 387 — ~50 pages est.).',
      'Complete the DDM vs. FCFE model-selection exercise and equity-side DCF calculation.',
      'Build and inspect your company’s Week 8 Equity-Side DCF (FCFE vs. DDM) in Model.',
    ],
    deliverable:
      'Choose cleanly between DDM and FCFE when actual payout diverges from cash-distribution capacity, and produce an equity-side per-share estimate discounted at ke.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Decide between DDM and FCFE for a firm paying low dividends while buying back stock and hoarding cash.',
      recommendedExerciseId: 'ch14-ddm-vs-fcfe',
    },
    fullStudySessions: [
      { title: 'Watch Session 11 (Customizing DCF Models)', blocks: 2, kind: 'lecture', detail: 'Choosing between DDM, FCFE, and FCFF based on payout policy and leverage stability.' },
      { title: 'Close Read: Ch 14 (~50 pages est.)', blocks: 6, kind: 'reading', detail: 'Gordon growth DDM, two-stage/H-model, buyback-augmented payout, and FCFE valuation.' },
      { title: 'App Exercises: Ch 14 Model Selection & FCFE Math', blocks: 4, kind: 'practice', detail: 'DDM vs. FCFE choice, two-stage FCFE valuation, WACC-on-FCFE error diagnosis, and transfer.' },
      { title: 'Model Milestone: Week 8 Equity-Side Valuation', blocks: 2, kind: 'model', detail: 'Review FCFE vs. DDM per-share estimate and verify discount rate = ke.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S11',
        kind: 'followup',
        prompt: 'Visit 3 (Customizing DCF models): if a company pays out only 30% of its FCFE as dividends and uses the rest for buybacks and cash accumulation, what bias does a strict DDM introduce?',
        keyTakeaway: 'A strict DDM undervalues equity whenever management returns cash via buybacks or retains cash above reinvestment needs; FCFE values potential dividends instead.',
        sourceBasis: 'NYU Stern Spring 2025 Session 11 outline (customizing DCF models segment).',
      },
    ],
  },
  {
    weekNumber: 9,
    decisionQuestion:
      'How do I complete a full firm valuation (FCFF/APV) and bridge operating assets cleanly to equity value per share without double-counting cash, debt, cross-holdings, or employee options?',
    studyOrder: [
      'Watch Spring 2025 Sessions 12 (loose ends) and 13 (stock-based compensation segment); optionally watch Tools #10 and #11.',
      'Close Read Ch 15 (starts p. 437) and Ch 16 (starts p. 481).',
      'Complete the firm-valuation APV vs. WACC exercise and the EV-to-equity-per-share double-count diagnostic.',
      'Finalize your reconciled Week 9 FCFF Intrinsic Value per Share in Model and compare it directly with Week 8 FCFE.',
    ],
    deliverable:
      'A fully reconciled, end-of-spine DCF intrinsic value per share with an explicit bridge from operating assets to common equity per share, reconciled against Week 8.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Bridge operating assets to equity value per share and catch a classic cash or option double-count.',
      recommendedExerciseId: 'ch16-equity-bridge-doublecount',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 12 & 13 (SBC) + Optional Tools #10/#11', blocks: 4, kind: 'lecture', detail: 'Cash, cross-holdings, minority interest, debt, and employee options/RSUs.' },
      { title: 'Close Read: Ch 15 & Ch 16', blocks: 6, kind: 'reading', detail: 'Cost of capital vs. APV firm valuation, and every line of the per-share equity bridge.' },
      { title: 'App Exercises: Ch 15 Firm DCF & Ch 16 Bridge Drills', blocks: 4, kind: 'practice', detail: 'WACC vs. APV case, EV-to-equity bridge math, double-count diagnosis, and SBC transfer.' },
      { title: 'Model Milestone: First Full DCF Value per Share', blocks: 2, kind: 'model', detail: 'Audit every bridge line in Model and compare Week 9 FCFF/sh vs. Week 8 FCFE/sh.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S12',
        kind: 'prep',
        prompt: 'Before Session 12: when a company owns a 60% consolidated subsidiary, why must you SUBTRACT the estimated market value of minority interest in the equity bridge?',
        keyTakeaway: 'Consolidated EBIT and FCFF include 100% of the subsidiary’s operating cash flows, so subtracting the 40% minority claim removes the slice that does not belong to parent shareholders.',
        sourceBasis: 'NYU Stern Spring 2025 Session 12 outline: loose ends (cash, cross holdings, other assets, debt).',
      },
      {
        lectureId: 'S13',
        kind: 'followup',
        prompt: 'After Session 13 (SBC segment): why is subtracting the option-pricing value of existing employee options AND modeling future SBC as an operating expense cleaner than relying on the treasury-stock diluted share count?',
        keyTakeaway: 'Treasury-stock dilution ignores time value of options and future grants; subtracting option value from equity handles past grants while treating ongoing SBC as a real cash-equivalent expense handles future grants.',
        sourceBasis: 'NYU Stern Spring 2025 Session 13 outline: stock-based compensation.',
      },
    ],
  },
  {
    weekNumber: 10,
    decisionQuestion:
      'How do I deconstruct an earnings multiple into its fundamental drivers (growth, risk, payout/ROIC) and spot a misleading peer?',
    studyOrder: [
      'Watch Spring 2025 Sessions 17 (Pricing 101) and 18 (Market PE ratios).',
      'Normal Read Ch 17 (starts p. 515) and Ch 18 (starts p. 533).',
      'Complete the consistency-test drill and the misleading-peer P/E / PEG / EV-EBITDA case.',
      'Build your peer group and earnings-multiple cross-check in Model (Week 10/11 tab).',
    ],
    deliverable:
      'Deconstruct P/E and EV/EBITDA into fundamentals, filter out distorted peers, and run an earnings-multiple sanity check on your company.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Spot the misleading peer in a 5-company P/E table and explain which fundamental driver breaks the comparison.',
      recommendedExerciseId: 'ch18-misleading-peer-pe',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 17 & 18', blocks: 4, kind: 'lecture', detail: 'Deconstructing multiples, consistency/uniformity tests, and market P/E dynamics.' },
      { title: 'Normal Read: Ch 17 & Ch 18', blocks: 5, kind: 'reading', detail: 'Four steps of relative valuation, P/E determinants, PEG traps, and EV/EBITDA.' },
      { title: 'App Exercises: Ch 17 & Ch 18 Multiples Drills', blocks: 2, kind: 'practice', detail: 'Numerator/denominator consistency test and misleading-peer P/E diagnosis.' },
      { title: 'Model Milestone: Peer Group & Earnings Multiples', blocks: 2, kind: 'model', detail: 'Curate peer table in Model, flag distorted peers, and review implied P/E value/share.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S17',
        kind: 'prep',
        prompt: 'Before Session 17: why is Price / EBITDA an inconsistent multiple while EV / EBITDA is consistent?',
        keyTakeaway: 'Price (Market Cap) belongs strictly to equity holders whereas EBITDA is pre-debt cash flow belonging to all capital providers; mismatching numerator and denominator makes high-debt firms look artificially "cheap".',
        sourceBasis: 'NYU Stern Spring 2025 Session 17 outline: deconstructing a multiple; consistency and uniformity tests.',
      },
      {
        lectureId: 'S18',
        kind: 'followup',
        prompt: 'After Session 18: when comparing today’s market P/E against a 50-year historical average, which two macro variables must you check before calling the market "expensive"?',
        keyTakeaway: 'Interest rates (risk-free rate) and expected earnings growth / payout (ROE) shift the rational equilibrium P/E dramatically across regimes.',
        sourceBasis: 'NYU Stern Spring 2025 Session 18 outline: market PE ratios.',
      },
    ],
  },
  {
    weekNumber: 11,
    decisionQuestion:
      'How do I apply book, EBITDA, and revenue multiples consistently—and reconcile a gap between my DCF, peer-implied value, and market price?',
    studyOrder: [
      'Watch Spring 2025 Sessions 19 (note: undergrad recording due to MBA projector issue) and 20 (pricing closure & asset-based valuation).',
      'Normal Read Ch 19 (starts p. 581) and Ch 20 (starts p. 613).',
      'Complete the P/B–ROE companion variable drill and the EV/Sales margin-mismatch exercise.',
      'Review the Week 11 dated per-share comparison (DCF vs. Peers vs. Market Price) in Model and write your reconciliation note.',
    ],
    deliverable:
      'Consistent book, EBITDA, and sales multiple cross-checks placed on the exact same dated per-share basis as your DCF and market price, with a clear hypothesis explaining any gap.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Match each multiple (P/B, EV/EBITDA, EV/Sales) to its consistent denominator and primary companion variable.',
      recommendedExerciseId: 'ch20-sales-margin-reconcile',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 19 (UG recording) & 20', blocks: 4, kind: 'lecture', detail: 'EBITDA, P/B, and EV/Sales multiples, controlling for fundamentals, and pricing closure.' },
      { title: 'Normal Read: Ch 19 & Ch 20', blocks: 5, kind: 'reading', detail: 'Companion variables: ROE for P/B, operating margin for EV/Sales, and sector multiples.' },
      { title: 'App Exercises: Ch 19 & Ch 20 Multiples Cases', blocks: 2, kind: 'practice', detail: 'P/B vs. ROE mismatch case and DCF-vs-Peers-vs-Price reconciliation.' },
      { title: 'Model Milestone: Week 11 Dated Per-Share Reconciliation', blocks: 2, kind: 'model', detail: 'Compare DCF, peer-implied values, and market price on one dated per-share basis.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S19',
        kind: 'prep',
        prompt: 'Note: Session 19 uses the Spring 2025 undergraduate recording (MBA projector problem). Before watching: name the single most important "companion variable" for P/B and for EV/Sales.',
        keyTakeaway: 'Return on Equity (ROE) is the primary companion variable for P/B; Pre-Tax Operating Margin is the primary companion variable for EV/Sales.',
        sourceBasis: 'NYU Stern Spring 2025 Session 19 outline (UG recording note preserved from workbook).',
      },
      {
        lectureId: 'S20',
        kind: 'followup',
        prompt: 'After Session 20: when your DCF says $68/share, peer multiples say $65/share, and the market trades at $58/share, what are the two distinct questions you must answer before buying?',
        keyTakeaway: 'First, what operational assumption does the market price imply? Second, what catalyst—or patience horizon—will close the gap between price and value?',
        sourceBasis: 'NYU Stern Spring 2025 Session 20 outline: closure on pricing; asset based valuation.',
      },
    ],
  },
  {
    weekNumber: 12,
    decisionQuestion:
      'When does a strategic opportunity genuinely qualify as a real option—and what evidence actually tests market efficiency?',
    studyOrder: [
      'Skim Ch 5 (starts p. 91; revisit flag) and Ch 6 (starts p. 113; revisit flag; no direct lecture).',
      'Watch Session 22 (real options test & binomial model) and optionally revisit Sessions 2 & 3 real-options segments.',
      'Complete the real-options exclusivity test and market-efficiency evidence check.',
      'Light model task: note whether your company holds any real optionality to revisit in Week 16 (no new build).',
    ],
    deliverable:
      'Apply the exclusivity/contingency filter to separate real options from sloppy DCF excuses, evaluate market-efficiency claims rigorously, and log any optionality flag.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Apply Damodaran’s real-options test to decide which strategic claims qualify as true options.',
      recommendedExerciseId: 'ch5-real-options-test',
    },
    fullStudySessions: [
      { title: 'Watch Session 22 (+ S2/S3 real options review)', blocks: 4, kind: 'lecture', detail: 'The allure of real options, exclusivity test, binomial pricing basics.' },
      { title: 'Skim Read: Ch 5 & Ch 6 (Flagged for Revisit)', blocks: 3, kind: 'reading', detail: 'Option payoff intuition, Black-Scholes inputs, and forms/tests of market efficiency.' },
      { title: 'App Exercises: Ch 5 Option Test & Ch 6 Efficiency Check', blocks: 2, kind: 'practice', detail: 'Recognition cases and consequential traps for both skim chapters.' },
      { title: 'Model Check: Log Optionality Flag Only', blocks: 1, kind: 'model', detail: 'No new build; record whether patents, reserves, expansion or distress warrant Week 16 revisit.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S22',
        kind: 'prep',
        prompt: 'Before Session 22: why do most "strategic expansion options" cited in M&A decks FAIL the real-options test?',
        keyTakeaway: 'Without exclusivity (a patent, legal license, or durable structural barrier), competitors can replicate the opportunity—destroying option value.',
        sourceBasis: 'NYU Stern Spring 2025 Session 22 outline: allure of real options, the options test, binomial model.',
      },
    ],
  },
  {
    weekNumber: 13,
    decisionQuestion:
      'Which standard DCF input or model structure breaks when valuing a bank, a money-losing mature company, or a young start-up?',
    studyOrder: [
      'Watch Spring 2025 Sessions 15 (life cycle: young, transition, decline) and 16 (distressed & financial service firms).',
      'Skim Ch 21 (starts p. 657), Ch 22 (starts p. 695), and Ch 23 (starts p. 733) — all revisit-flagged.',
      'Work through all three separate recognition cases (bank, money-losing mature firm, young firm).',
      'Light model task: capture a special-case adjustment note ONLY if relevant to your company.',
    ],
    deliverable:
      'Diagnose immediately why FCFF/WACC breaks for banks, why negative earnings require margin-normalization vs. distress triage, and how to value young firms top-down.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Identify which exact DCF step breaks in a commercial bank versus a young unprofitable startup.',
      recommendedExerciseId: 'ch21-bank-model-break',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 15 & 16', blocks: 4, kind: 'lecture', detail: 'Dark side of valuation across the life cycle: young, declining, distressed, and financial firms.' },
      { title: 'Skim Read: Ch 21, Ch 22 & Ch 23', blocks: 4, kind: 'reading', detail: 'Compact skim across all three special cases; flag whichever sector you cover for revisit.' },
      { title: 'App Exercises: 3 Separate Special-Case Drills', blocks: 2, kind: 'practice', detail: 'Dedicated case each for Ch 21 (bank), Ch 22 (money-losing mature), and Ch 23 (young firm).' },
      { title: 'Model Check: Special-Case Note (If Relevant)', blocks: 1, kind: 'model', detail: 'No new build unless your chosen company is financial, young, or unprofitable.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S15',
        kind: 'prep',
        prompt: 'Before Session 15: for a 3-year-old startup losing money today, why must you forecast top-down (TAM → market share → target margin → sales-to-capital) instead of extrapolating current EBIT?',
        keyTakeaway: 'Base-year negative EBIT contains no steady-state signal; young firms must be valued from addressable market size, target steady-state margin, reinvestment need, and survival probability.',
        sourceBasis: 'NYU Stern Spring 2025 Session 15 outline: valuations across the life cycle (young, transition, decline).',
      },
      {
        lectureId: 'S16',
        kind: 'followup',
        prompt: 'After Session 16: why can you NOT define debt, CapEx, or working capital cleanly for a bank—and what model replaces FCFF?',
        keyTakeaway: 'For banks, debt is raw material rather than financing and regulatory capital drives reinvestment; value equity directly via Dividends / FCFE (grounded in regulatory Tier 1 capital) or Excess Return / P/B vs. ROE.',
        sourceBasis: 'NYU Stern Spring 2025 Session 16 outline: declining/distressed firms, financial service firms.',
      },
    ],
  },
  {
    weekNumber: 14,
    decisionQuestion:
      'Why does the same private business carry different values for different buyers—and how do I keep standalone value, control, and synergy separate in an acquisition bid?',
    studyOrder: [
      'Watch Spring 2025 Sessions 20 (private-to-private), 21 (private-to-public/IPO), 24 (acquisition deadly sins), and 25 (synergy).',
      'Skim Ch 24 (starts p. 757) and Ch 25 (starts p. 795) — revisit-flagged.',
      'Complete the multi-buyer private valuation case and the acquisition standalone/control/synergy decomposition.',
      'No model build this week (per workbook schedule).',
    ],
    deliverable:
      'Adjust beta (total vs. market beta) and illiquidity discounts by buyer type, and decompose an M&A offer cleanly into status-quo value, control value, and synergy.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Explain why a diversified public acquirer can rationally pay more for a private firm than an undiversified solo buyer.',
      recommendedExerciseId: 'ch24-private-buyer-beta',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 20 (private), 21, 24 (M&A) & 25 (synergy)', blocks: 5, kind: 'lecture', detail: 'Total beta, illiquidity discounts, seven deadly sins of M&A, and valuing synergy.' },
      { title: 'Skim Read: Ch 24 & Ch 25', blocks: 3, kind: 'reading', detail: 'Private-company buyer perspective and acquisition valuation discipline.' },
      { title: 'App Exercises: Ch 24 & Ch 25 Short Cases', blocks: 2, kind: 'practice', detail: 'Two-buyer private case and standalone vs. control vs. synergy bid decomposition.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S21',
        kind: 'followup',
        prompt: 'After Session 21: why does Total Beta (= Market Beta / R) apply to an undiversified private buyer, whereas regular Market Beta applies when selling the exact same firm to a public acquirer?',
        keyTakeaway: 'An undiversified owner bears stand-alone total variance rather than only market-correlated variance, demanding a higher discount rate and paying a lower price.',
        sourceBasis: 'NYU Stern Spring 2025 Session 21 outline: private to public, private to IPO, VC to IPO.',
      },
      {
        lectureId: 'S24',
        kind: 'prep',
        prompt: 'Before Session 24 (M&A part): why is valuing a target using the ACQUIRER’S lower WACC one of Damodaran’s "seven deadly sins" of acquisitions?',
        keyTakeaway: 'Discount rates reflect the risk of the cash flows being bought, never the risk of the buyer’s existing balance sheet.',
        sourceBasis: 'NYU Stern Spring 2025 Session 24 outline: the seven deadly sins in acquisition valuation.',
      },
    ],
  },
  {
    weekNumber: 15,
    decisionQuestion:
      'How do I value rent-producing real estate with NOI and cap rates—and how do I separate valuation from pricing when an asset has NO contractual cash flows?',
    studyOrder: [
      'Lecture-free week (no matching session in the Spring 2025 MBA course — complete reading-and-practice path built directly here).',
      'Skim Ch 26 (starts p. 837) on income-producing real estate (NOI, cap rates, and DCF consistency).',
      'Skim Ch 27 (starts p. 867) on assets without contractual cash flows (commodities, collectibles, gold, and non-cash-flow crypto assets).',
      'Complete both dedicated offline cases (rent-based property + zero-cash-flow asset). No model build this week.',
    ],
    deliverable:
      'Value an income property from NOI and cap rate without confusing cash-flow assets with collectibles, and state clearly what evidence supports a price estimate when cash flows are absent.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Work a rent-based NOI/cap-rate property check and separate cash-flow valuation from non-cash-flow pricing.',
      recommendedExerciseId: 'ch26-noi-caprate-case',
    },
    fullStudySessions: [
      { title: 'Skim Read: Ch 26 (Valuing Real Estate)', blocks: 2, kind: 'reading', detail: 'NOI, vacancy, capital reserves, cap-rate decomposition (r − g), and financing consistency.' },
      { title: 'Skim Read: Ch 27 (Valuing Other Assets)', blocks: 2, kind: 'reading', detail: 'Cash-flow vs. commodity vs. currency vs. collectible taxonomy.' },
      { title: 'App Exercises: Self-Contained Week 15 Practice Path', blocks: 2, kind: 'practice', detail: 'Rent-based property case (Ch 26) + zero-cash-flow asset evidence case (Ch 27, incl. crypto/gold transfer).' },
    ],
    lecturePrompts: [],
  },
  {
    weekNumber: 16,
    decisionQuestion:
      'How do I distinguish options to delay, expand, or abandon—and why does limited liability turn deeply distressed equity into a call option on the firm’s assets?',
    studyOrder: [
      'Watch Spring 2025 Sessions 23 (patents, reserves, expansion) and 24 (distressed equity as an option); optionally watch Tools #14.',
      'Skim Ch 28 (starts p. 907), Ch 29 (starts p. 935), and Ch 30 (starts p. 959) — all revisit-flagged.',
      'Complete the delay/expand/abandon recognition case and the distressed-equity payoff & option-mapping exercise.',
      'No model build this week (per workbook schedule).',
    ],
    deliverable:
      'Classify delay, expand, and abandon real options cleanly, map debt face value and maturity into a distressed-equity call option, and explain why volatility helps distressed equity while hurting bondholders.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Map a distressed firm’s assets, debt face value, and maturity date into equity’s call-option payoff.',
      recommendedExerciseId: 'ch30-distressed-equity-option',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 23 & 24 (+ Optional Tools #14)', blocks: 4, kind: 'lecture', detail: 'Patents & natural resources as delay options, expansion options, and distressed equity.' },
      { title: 'Skim Read: Ch 28, Ch 29 & Ch 30', blocks: 4, kind: 'reading', detail: 'Compact briefings on real-option applications and limited-liability equity payoffs.' },
      { title: 'App Exercises: Ch 28, 29 & 30 Cases', blocks: 3, kind: 'practice', detail: 'Delay option trap (Ch 28), expand vs. abandon recognition (Ch 29), distressed equity payoff (Ch 30).' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S23',
        kind: 'followup',
        prompt: 'After Session 23: for an undeveloped oil reserve or drug patent, what plays the role of the "cost of delay" (dividend yield) in Black-Scholes?',
        keyTakeaway: 'Each year you wait, you forfeit one year of cash flows (or lose a year of patent exclusivity), acting like a continuous dividend yield (1 / remaining life) that makes waiting costly.',
        sourceBasis: 'NYU Stern Spring 2025 Session 23 outline: Black-Scholes modifications, patents, reserves, option to expand.',
      },
      {
        lectureId: 'S24',
        kind: 'followup',
        prompt: 'After Session 24 (Distressed equity): why can equity in a company whose assets are worth $700m against $900m of 4-year zero-coupon debt STILL trade at a positive stock price?',
        keyTakeaway: 'Because limited liability caps equity’s downside at $0 while giving equity holders a 4-year call option on firm value exceeding $900m; higher asset volatility raises that option value.',
        sourceBasis: 'NYU Stern Spring 2025 Session 24 outline: distressed equity as an option.',
      },
    ],
  },
  {
    weekNumber: 17,
    decisionQuestion:
      'What actions genuinely create intrinsic value versus cosmetic metric bumps—which assumptions move my valuation most—and what is my one-page recommendation?',
    studyOrder: [
      'Watch Spring 2025 Sessions 25 (value enhancement & control) and 26 (the end game & closing thoughts).',
      'Normal Read Ch 31 (starts p. 977), Skim Ch 32 (starts p. 1007; revisit flag), Normal Read Ch 33 (starts p. 1033) and Ch 34 (starts p. 1065).',
      'Complete a dedicated exercise for ALL FOUR chapters (Ch 31, Ch 32 EVA/CFROI skim, Ch 33 scenarios/probabilities, Ch 34 model-choice synthesis).',
      'Pressure-test your company in Model (Week 17 Scenarios & Sensitivity tab) and complete your One-Page Valuation Memo.',
    ],
    deliverable:
      'A stress-tested valuation with Bear/Base/Bull scenarios, ranked top sensitivity drivers, and a crisp one-page buy-side valuation memo.',
    commutePlan: {
      durationLabel: '4-min subway set',
      focusTask: 'Separate genuine DCF value creation from cosmetic EPS/multiple engineering (Ch 31).',
      recommendedExerciseId: 'ch31-value-vs-cosmetic',
    },
    fullStudySessions: [
      { title: 'Watch Sessions 25 (Value Enhancement) & 26 (End Game)', blocks: 3, kind: 'lecture', detail: 'Pathways to value creation, expected value of control, and closing synthesis.' },
      { title: 'Read Ch 31, 33, 34 (Normal) + Ch 32 (Skim)', blocks: 4, kind: 'reading', detail: 'Mixed mode: DCF value drivers, EVA/CFROI compact skim, probabilistic tools, and course synthesis.' },
      { title: 'App Exercises: Dedicated Tasks for Ch 31, 32, 33 & 34', blocks: 3, kind: 'practice', detail: 'One original exercise per chapter, including EVA vs. DCF trap in Ch 32.' },
      { title: 'Model Milestone: Stress Test & One-Page Memo', blocks: 3, kind: 'model', detail: 'Run Bear/Base/Bull scenarios, inspect top sensitivities, and write your final memo conclusion.' },
    ],
    lecturePrompts: [
      {
        lectureId: 'S25',
        kind: 'followup',
        prompt: 'After Session 25: name the four exclusive pathways by which management can increase intrinsic firm value in a DCF.',
        keyTakeaway: 'Every real value-creating action must either (1) raise cash flows from existing assets, (2) raise expected growth with ROIC > WACC, (3) extend the high-growth moat period, or (4) lower WACC without hurting cash flows.',
        sourceBasis: 'NYU Stern Spring 2025 Session 25 outline: pathways to increasing value, value of control.',
      },
      {
        lectureId: 'S26',
        kind: 'followup',
        prompt: 'After Session 26: what is the difference between valuing a business and making an investment decision, and how do you keep conviction without falling in love with your spreadsheet?',
        keyTakeaway: 'Valuation is a living estimate of probability distributions, not a monument; keep updating inputs when operating facts change.',
        sourceBasis: 'NYU Stern Spring 2025 Session 26 outline: project summaries, expected value of control, closing thoughts.',
      },
    ],
  },
];
