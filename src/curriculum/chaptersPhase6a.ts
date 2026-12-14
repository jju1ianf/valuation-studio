import type { ChapterContent } from '../types';

/**
 * Phase 6 (Part A): Skim and Flag for Revisit — Weeks 12, 13, 14
 * Chapters 5, 6 (Week 12), 21, 22, 23 (Week 13), 24, 25 (Week 14).
 * Every Skim chapter has: compact briefing, worked recognition case, independent exercise,
 * most consequential trap, revisit reason, and retrieval prompt.
 */
export const CHAPTERS_PHASE_6A: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 5 (Week 12 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 5,
    decisionQuestion:
      'When does a business opportunity genuinely qualify as a real option—and how do option inputs (underlying value, strike, maturity, volatility, cost of delay) behave differently from a DCF?',
    learningObjectives: [
      'Apply Damodaran’s strict real-options test (contingent payoff, exclusivity, and meaningful underlying uncertainty).',
      'Identify why higher volatility INCREASES option value even though it raises discount rates in a standard DCF.',
      'Flag real optionality for Week 16 without double-counting it inside base DCF cash flows.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 5: Option Pricing Theory and Models',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 91 (~22 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 22 (and S2/S3 overview)',
        detail: 'The allure of real options; the options test; option pricing & binomial model.',
        url: 'https://youtu.be/77fpOozQl-s',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Skim Briefing & Real-Options Filter',
        detail: 'Compact briefing, recognition case, and exclusivity trap check.',
      },
    ],
    mostConsequentialTrap:
      'Calling ANY uncertain growth project or "strategic synergy" a real option to justify overpaying when competitors can freely copy it (no exclusivity) or when its expected cash flows are already baked into the base DCF (double-counting).',
    revisitReason:
      'Revisit deeply when valuing biotech patents, undeveloped oil/mining reserves, convertible debt, or deeply distressed equity (Week 16).',
    lessons: [
      {
        id: 'ch5-l1',
        title: 'Compact Briefing: The Real-Options Exclusivity Filter',
        summary:
          'Unlike a DCF—where higher uncertainty hurts value—higher volatility INCREASES an option’s value because downside is truncated at zero.',
        body: [
          'A call option gives the right, not the obligation, to pay a strike price K to claim an underlying asset S before expiration T. Six inputs drive option value: S (underlying asset value), K (exercise/investment cost), T (life), σ (volatility of S), r (risk-free rate), and y (cost of delay / dividend yield).',
          'Before ever adding real-option value to a DCF, pass Damodaran’s three-part filter: (1) **Asymmetric payoff** (you can walk away if NPV < 0), (2) **Exclusivity** (a patent, legal concession, or durable structural barrier stops rivals from taking the upside), and (3) **Non-duplication** (those optional cash flows are NOT already inside your base DCF forecast).',
        ],
        formula: 'Call Payoff at Maturity = max(S − K, 0)',
        keyRule:
          'No exclusivity = no real-option premium. Never add real-option value on top of a DCF that already includes the project’s expected upside.',
      },
    ],
    workedCase: {
      title: 'Filtering Three "Optionality" Claims on a Buy-Side Pitch',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'An analyst reviews three corporate pitches claiming "embedded real-option value": (1) a 12-year FDA-protected drug patent currently uneconomic to commercialize, (2) a coffee chain planning to open stores in Texas where 10 rivals already operate, and (3) an undeveloped lithium concession leased exclusively for 8 years.',
      table: {
        caption: 'Real-Options Filter (Synthetic)',
        headers: ['Opportunity', 'Asymmetric?', 'Exclusive?', 'Qualifies as Real Option?'],
        rows: [
          ['12-yr patented drug molecule', 'Yes (invest only if trials/price justify)', 'Yes (legal patent)', 'YES — delay option'],
          ['Opening coffee shops in Texas', 'Partially', 'NO — open competition', 'NO — model in standard DCF'],
          ['8-yr exclusive lithium lease', 'Yes (mine only if lithium price > cost)', 'Yes (legal concession)', 'YES — natural resource delay option'],
        ],
      },
      steps: [
        {
          label: '1. Apply the exclusivity boundary',
          result: 'Only legal/structural exclusivity (patent, concession) preserves option value.',
          interpretation: 'Calling generic geographic expansion a "real option" is just an excuse to ignore weak DCF economics.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch5-real-options-test',
        chapterNumber: 5,
        weekNumber: 12,
        conceptId: 'options-exclusivity-test',
        conceptLabel: 'Real-options exclusivity test & volatility direction',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Decide Which Opportunity Qualifies as a Real Option',
        intro:
          'A fintech payments firm (synthetic) argues its DCF misses huge "real-option value" because it might launch consumer credit cards in Europe next year, where dozens of banks and neobanks already compete freely. Meanwhile, a biotech peer holds an exclusive 14-year patent on a rare-disease biologic whose Phase 3 trial costs $200m and whose current expected NPV is slightly negative (−$15m).',
        steps: [
          {
            id: 'ch5-s1',
            kind: 'choice',
            prompt:
              'Which business genuinely holds a quantifiable real option—and how does higher underlying asset volatility affect that option’s value?',
            options: [
              { id: 'a', label: 'Only the biotech patent (exclusive + asymmetric); higher volatility INCREASES the option’s value because downside is capped at $0.' },
              { id: 'b', label: 'Both hold real options, and higher volatility lowers both options’ values.' },
              { id: 'c', label: 'Neither holds an option because the biotech patent currently has negative expected NPV (−$15m).' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! The fintech EU card launch lacks exclusivity (anyone can compete), whereas the biotech patent is legally exclusive and can still carry positive option value even when static NPV is slightly negative—and higher volatility widens the upside tail while losses stay capped at walking away.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Two traps: (1) open-market entry lacks exclusivity, and (2) volatility INCREASES option value (asymmetric payoff), unlike standard DCF.',
                misconceptionTag: 'volatility-hurts-options-myth',
              },
              c: {
                verdict: 'misconception',
                feedback: 'An out-of-the-money call option (S < K, negative static NPV) still has positive time value if volatility and remaining patent life give it a chance to finish in the money!',
                misconceptionTag: 'negative-npv-means-zero-option-value',
              },
            },
            workedSolution: {
              explanation:
                'Real options require exclusivity and asymmetric truncation of downside. Even an out-of-the-money patent (static NPV = −$15m) has positive call-option value when exclusivity and time remain.',
              keyTakeaway:
                'Screen every "optionality" pitch for exclusivity first—9 out of 10 fail right there.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'options-exclusivity-test',
      conceptLabel: 'Real-options exclusivity test & volatility direction',
      prompt:
        'Why does higher volatility increase the value of a real option, and what single prerequisite disqualifies most "strategic expansion options"?',
      idealAnswer:
        'Higher volatility widens the upside payoff while downside remains truncated at zero (walk away). Most expansion claims fail the EXCLUSIVITY prerequisite because competitors can replicate the opportunity.',
      misconceptionWatch:
        'Adding real-option value on top of a DCF that already includes the project’s expected cash flows.',
    },
  },

  // =========================================================================
  // CHAPTER 6 (Week 12 — Skim, Revisit, No Direct Lecture)
  // =========================================================================
  {
    chapterNumber: 6,
    decisionQuestion:
      'What exact evidence would actually support a claim of market inefficiency—and why do most "anomalies" vanish after risk adjustment and trading costs?',
    learningObjectives: [
      'Distinguish weak, semi-strong, and strong forms of market efficiency and explain the joint-hypothesis problem.',
      'Identify the real-world frictions (trading costs, market impact, short constraints, risk mismeasurement, data mining) that separate paper alpha from live buy-side alpha.',
      'Recognize why valuation skill still pays even in largely efficient markets (prices fluctuate around value and converge over time).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 6: Market Efficiency: Definition, Tests, and Evidence',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 113 (~44 pages est.). Mode: Skim (revisit later; no matching MBA lecture).',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Skim Briefing & Evidence Test',
        detail: 'Compact market-efficiency briefing, joint-hypothesis check, and backtest trap diagnosis.',
      },
    ],
    mostConsequentialTrap:
      'Mistaking a backtested factor return for "free alpha" without testing whether it survives liquidity/transaction costs, out-of-sample drift, and proper risk adjustment (the joint-hypothesis trap).',
    revisitReason:
      'Revisit whenever building a quantitative screen, evaluating a behavioral anomaly, or defending why your buy-side process can beat an index.',
    lessons: [
      {
        id: 'ch6-l1',
        title: 'Compact Briefing: Market Efficiency & The Joint-Hypothesis Problem',
        summary:
          'You do NOT need markets to be wildly irrational for valuation to work—you only need prices to drift from value occasionally and converge back.',
        body: [
          'Market efficiency does not claim market prices are always equal to intrinsic value; it claims errors are unbiased and unpredictable using a given information set (past prices = weak form; public filings/news = semi-strong form; all information = strong form).',
          'Every empirical test of market inefficiency runs into the **joint-hypothesis problem**: to prove a strategy earned "abnormal excess returns", you must specify a risk model (like CAPM or Fama-French). If a small-cap value screen beats the market by 3%, is the market inefficient—or did your risk model omit distress/illiquidity risk? Add real-world slippage, short-borrow fees, and look-ahead/survivorship bias, and most academic anomalies shrink dramatically.',
        ],
        keyRule:
          'Before claiming an inefficiency, verify four hurdles: (1) no survivorship/look-ahead bias, (2) proper risk model, (3) real liquidity & trading costs, and (4) an economic reason why arbitrageurs have not closed it.',
      },
    ],
    workedCase: {
      title: 'Auditing a "Low P/E Micro-Cap Beats Market by 6%" Backtest',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A quant pitch claims buying the lowest-decile P/E stocks under $150m market cap beat the S&P 500 by +6.0%/year over 15 years in a database of currently listed stocks.',
      table: {
        caption: 'Four-Hurdle Efficiency Audit (Synthetic)',
        headers: ['Hurdle', 'Audit Finding'],
        rows: [
          ['Survivorship bias', 'Database used "currently listed" stocks—omitting bankruptcies that went to $0!'],
          ['Trading costs & impact', 'Micro-caps have 150–300 bps bid-ask spreads; institutional size moves the price.'],
          ['Risk adjustment', 'Benchmarking distressed micro-caps against large-cap S&P 500 ignores size & distress risk.'],
          ['Conclusion', 'Backtest proves data-mining/friction flaws, NOT free market inefficiency.'],
        ],
      },
      steps: [
        {
          label: '1. Separate real edge from backtest mirage',
          result: 'Require point-in-time delisted data, realistic slippage, and risk-matched benchmarks.',
          interpretation: 'Real buy-side inefficiency requires explaining WHO is on the other side of the trade and WHY they cannot arbitrage it away.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch6-efficiency-evidence',
        chapterNumber: 6,
        weekNumber: 12,
        conceptId: 'efficiency-joint-hypothesis',
        conceptLabel: 'Market efficiency evidence & joint-hypothesis trap',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Test What Evidence Supports a Claim of Market Inefficiency',
        intro:
          'A trader claims the market is semi-strong inefficient because a screen buying stocks right after strong earnings surprises beat the market by +2.5% gross over 10 years, using daily closing prices and zero transaction costs.',
        steps: [
          {
            id: 'ch6-s1',
            kind: 'choice',
            prompt:
              'What additional evidence is MOST essential before accepting this as an exploitable market inefficiency?',
            options: [
              { id: 'a', label: 'Proof that positive net alpha persists AFTER realistic execution prices/slippage, risk-model adjustment, and out-of-sample testing (plus why arbitrageurs haven’t erased it).' },
              { id: 'b', label: 'Showing that the strategy had a higher arithmetic return than Treasury bills.' },
              { id: 'c', label: 'Verifying that some individual stocks inside the screen doubled.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Spot on! Post-earnings drift often looks great at closing prices but shrinks sharply once you model post-announcement opening gaps, bid-ask spreads, turnover, and risk adjustment.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Beating T-bills only reflects taking equity risk, not earning abnormal risk-adjusted alpha.',
                misconceptionTag: 'confusing-risk-premium-with-alpha',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Individual winners tell you nothing about average risk-adjusted performance net of losers and costs.',
                misconceptionTag: 'anecdotal-efficiency-test',
              },
            },
            workedSolution: {
              explanation:
                'Testing market efficiency always tests BOTH market rationality AND your risk/cost specification simultaneously (joint-hypothesis problem).',
              keyTakeaway:
                'Gross paper backtests without execution costs, delisted stocks, and risk controls never prove inefficiency.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'efficiency-joint-hypothesis',
      conceptLabel: 'Market efficiency evidence & joint-hypothesis trap',
      prompt:
        'What is the "joint-hypothesis problem" in testing market efficiency?',
      idealAnswer:
        'Any test of market efficiency simultaneously tests whether prices reflect information AND whether your expected-return/risk model is correctly specified—so "excess return" may simply reflect an unmeasured risk factor rather than true inefficiency.',
      misconceptionWatch:
        'Treating gross backtest outperformance over a broad index as proof of free alpha.',
    },
  },

  // =========================================================================
  // CHAPTER 21 (Week 13 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 21,
    decisionQuestion:
      'Why do FCFF, CapEx, Working Capital, and EV/EBITDA break down for banks and insurers—and what equity-side framework replaces them?',
    learningObjectives: [
      'Explain why debt is raw material (not financing) for banks, making Enterprise Value and WACC meaningless.',
      'Identify why regulatory capital requirements (e.g., CET1 / Tier 1 equity) replace Net CapEx + ΔWC as a bank’s true reinvestment constraint.',
      'Value financial service firms via equity-side models (DDM / Regulatory-Capital FCFE, Excess Return model, or P/B paired with ROE).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 21: Valuing Financial Service Firms',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 657 (~38 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 16',
        detail: 'Valuing financial service companies; why FCFF breaks and equity/excess-return models apply.',
        url: 'https://youtu.be/knln8-Ni9OA',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Bank Special-Case Drill',
        detail: 'Compact briefing and bank model-failure diagnosis.',
      },
    ],
    mostConsequentialTrap:
      'Running an FCFF / WACC or EV / EBITDA model on a bank, insurer, or balance-sheet lender where deposits/debt are raw operating inputs and "working capital" cannot be defined.',
    revisitReason:
      'Revisit deeply whenever covering commercial banks, regional lenders, insurance carriers, or balance-sheet fintech lenders (like consumer credit or crypto-collateralized lenders).',
    lessons: [
      {
        id: 'ch21-l1',
        title: 'Compact Briefing: Why Banks Break FCFF—and How to Value Them Cleanly',
        summary:
          'For a commercial bank, deposits and debt are the steel and lumber—not the capital structure.',
        body: [
          'Three pillars of an industrial FCFF model shatter on a bank: (1) **Debt is raw material**, not a financing choice, so Enterprise Value and WACC are undefined; (2) **Reinvestment (CapEx and Non-Cash WC)** cannot be read off a cash-flow statement because loans and deposits ARE the business; (3) **Regulatory capital ratios** (CET1 / Tier 1) dictate how much equity must be retained to grow risk-weighted assets.',
          'Therefore, ALWAYS value financial firms on the **equity side** using Cost of Equity (ke): either (a) Dividend Discount / FCFE where equity reinvestment = required regulatory equity injection to support loan growth, (b) the **Excess Return Model** (`Equity Value = Current Book Equity + PV[(ROE − ke) × Book Equity]`), or (c) **Price-to-Book** anchored against **ROE**.',
        ],
        formula: 'Bank Equity Value = Book Equity_0 + PV of Future Excess Equity Returns [(ROE_t − ke) × BV_{t-1}]',
        keyRule:
          'Never compute EV, WACC, or FCFF for a bank or insurer; use Equity-side DDM / Excess Return / P/B vs. ROE.',
      },
    ],
    workedCase: {
      title: 'Why an Industrial FCFF Template Fails on a Regional Bank',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A regional bank (synthetic) has $1,000m Book Equity, $12,000m customer deposits, $1,500m wholesale debt, earns 13% ROE, has ke = 10%, and grows Book Equity 4%/year (retaining 4%/13% = 30.8% of earnings to keep CET1 steady).',
      table: {
        caption: 'Bank Valuation — Broken FCFF vs. Clean Equity Excess-Return Model (Synthetic)',
        headers: ['Approach', 'Result / Diagnosis'],
        rows: [
          ['Industrial FCFF / EV-EBITDA', 'BROKEN — deposits & loans make WC/Debt/WACC meaningless'],
          ['Excess Return / P/B Identity', 'Justified P/B = (13% − 4%) / (10% − 4%) = 1.50x → Equity Value = $1,500m'],
        ],
      },
      steps: [
        {
          label: '1. Verify Excess Return equivalence',
          formula: 'V_eq = BV_0 + [(ROE − ke) × BV_0] / (ke − g)',
          substitution: '$1,000m + [(0.13 − 0.10) × $1,000m] / (0.10 − 0.04) = $1,000m + $30m / 0.06',
          result: '$1,500m (1.50x Book Equity)',
          interpretation: 'Clean, regulatory-consistent equity valuation without ever touching WACC or CapEx.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch21-bank-model-break',
        chapterNumber: 21,
        weekNumber: 13,
        conceptId: 'specialcase-banks-excess-return',
        conceptLabel: 'Bank model breakdown (FCFF fails) & Excess Return equity model',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Case 1 (Bank): Diagnose What Breaks & Value Equity via Excess Returns',
        intro:
          'You are handed a regional bank (or balance-sheet fintech lender, synthetic) with $2,000m Book Equity, sustainable ROE = 12%, ke = 9.5%, and stable growth g = 3.5% (maintaining constant CET1 ratio).',
        steps: [
          {
            id: 'ch21-s1',
            kind: 'choice',
            prompt:
              'Step 1: Which input/model breaks FIRST if you try to plug this bank into your Northstar FCFF/WACC spreadsheet?',
            options: [
              { id: 'a', label: 'Defining Debt, Working Capital, CapEx, and WACC breaks because debt/deposits are operating raw materials; switch to an equity-side model (DDM/Excess Return/P/B).' },
              { id: 'b', label: 'The risk-free rate breaks because banks cannot use the US 10-year Treasury.' },
              { id: 'c', label: 'Nothing breaks—just treat deposits as non-cash working capital and run WACC.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Debt is raw material and regulatory capital governs reinvestment, so equity-side valuation (ke, ROE, Book Equity) is mandatory.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'The currency risk-free rate (US 10Y Treasury) works fine; what breaks is separating operating vs. financing items in FCFF/WACC.',
                misconceptionTag: 'bank-rf-confusion',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Treating customer deposits as non-cash WC creates massive artificial cash inflows whenever deposit volume grows—completely corrupting FCFF.',
                misconceptionTag: 'fcff-applied-to-bank',
              },
            },
            workedSolution: {
              explanation:
                'Always value banks and balance-sheet lenders directly at the equity level using Cost of Equity and regulatory equity retention.',
              keyTakeaway:
                'Financial firm -> Equity valuation (Excess Return, DDM, or P/B vs. ROE), NEVER FCFF/WACC.',
            },
          },
          {
            id: 'ch21-s2',
            kind: 'numeric',
            prompt:
              'Step 2: Using the Excess Return / P/B model (`V_eq = BV × (ROE − g) / (ke − g)`), calculate the bank’s Intrinsic Equity Value (in $ millions).',
            unit: '$m',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter value in $ millions (e.g., 2833)',
            expectedValue: 2833.3,
            toleranceAbs: 10,
            diagnostics: [
              {
                id: 'forgot-bv-base',
                matchValue: 833.3,
                matchTolerance: 10,
                message: 'Diagnostic ($833.3m): That is only the PV of Excess Returns ($50m / 6%); remember to ADD the $2,000m starting Book Equity!',
                hintToFix: 'Equity Value = $2,000m Book Equity + $833.3m PV(Excess Returns) = $2,833.3m.',
                misconceptionTag: 'excess-return-omitted-book-equity',
              },
            ],
            workedSolution: {
              formula: 'V_equity = BV_0 + [(ROE − ke) × BV_0] / (ke − g) = BV_0 × (ROE − g) / (ke − g)',
              substitution: '$2,000m + [(12% − 9.5%) × $2,000m] / (9.5% − 3.5%) = $2,000m + $50m / 0.06 = $2,000m + $833.3m',
              result: '$2,833.3m (1.42x Book Equity)',
              units: '$m',
              timing: 'Present value today (t = 0)',
              interpretation: 'Earning +250 bps above ke justifies a 1.42x P/B multiple ($833m franchise value above book equity).',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'specialcase-banks-excess-return',
      conceptLabel: 'Bank model breakdown (FCFF fails) & Excess Return equity model',
      prompt:
        'Why does FCFF/WACC break on a commercial bank, and what drives reinvestment in a bank equity model?',
      idealAnswer:
        'Debt/deposits are raw material rather than financing and Net CapEx/WC cannot be isolated cleanly. Reinvestment is driven by retaining equity earnings to satisfy regulatory capital ratios (CET1) as risk-weighted assets grow.',
      misconceptionWatch:
        'Computing EV/EBITDA or WACC on a bank or balance-sheet lender.',
    },
  },

  // =========================================================================
  // CHAPTER 22 (Week 13 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 22,
    decisionQuestion:
      'When a mature operating company is losing money today, how do I diagnose WHY it is losing money—and prevent my DCF from extrapolating temporary losses or ignoring bankruptcy risk?',
    learningObjectives: [
      'Triage money-losing mature firms into cyclical/temporary downturns, operational fixups, versus structural/leverage distress.',
      'Normalize margins and revenues over a full cycle rather than compounding base-year negative EBIT.',
      'Adjust going-concern DCF explicitly for probability of distress / liquidation proceeds when debt burden threatens survival.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 22: Valuing Money-Losing Firms',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 695 (~38 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 15 & 16',
        detail: 'Mature companies in transition, declining and distressed companies.',
        url: 'https://youtu.be/oBLZ-tPH9X0',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Money-Losing Mature Case',
        detail: 'Compact briefing and distress-adjusted valuation triage.',
      },
    ],
    mostConsequentialTrap:
      'Assuming a money-losing mature business automatically survives to reach Year-5 normalized margins without modeling the probability of bankruptcy/distress and the loss of interest tax shields during loss years.',
    revisitReason:
      'Revisit whenever evaluating cyclical industrials at trough margins, deep-value turnarounds, or levered restructurings.',
    lessons: [
      {
        id: 'ch22-l1',
        title: 'Compact Briefing: Triage First, Normalize Margins, Price Survival',
        summary:
          'A standard earnings-growth DCF breaks immediately when Base EBIT < 0—you cannot multiply negative earnings by (1 + g).',
        body: [
          'First diagnose the root cause of negative earnings: (1) **Cyclical/temporary** (commodity/freight trough) → normalize operating margins across a full cycle; (2) **Long-term operating problems** → model a realistic multi-year margin path back toward sustainable (not peak!) margins; (3) **High leverage / distress** → estimate the going-concern value assuming survival AND weight it explicitly against distress-sale value: `Expected Value = V_going-concern × (1 − P_distress) + V_distress × P_distress`.',
          'Also fix two subtle DCF mechanics during loss years: (a) carry forward Net Operating Losses (NOLs) so taxes stay 0% until cumulative profits absorb the NOL shield, and (b) remember interest expense does NOT shield taxes in loss years, so after-tax Kd = pre-tax Kd while EBIT < 0!',
        ],
        formula: 'Expected Value = V_going-concern × (1 − P_distress) + V_distress × P_distress',
        keyRule:
          'Never apply a growth rate to negative EBIT; project Revenue × Evolving Operating Margin, track NOLs, and explicitly weight probability of distress.',
      },
    ],
    workedCase: {
      title: 'Distress-Adjusted Valuation of a Levered Cyclical Manufacturer',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A mature auto-parts supplier (synthetic) loses −$40m EBIT today with $600m debt. If it survives and normalizes to an 8% margin, Going-Concern Equity Value = $320m. Credit spreads imply a 30% cumulative probability of distress, in which equity recovers $0.',
      table: {
        caption: 'Going-Concern vs. Distress-Adjusted Equity Value (Synthetic)',
        headers: ['Scenario', 'Probability', 'Equity Value', 'Weighted Contribution'],
        rows: [
          ['Survives & Normalizes', '70%', '$320m', '$224m'],
          ['Distress / Restructuring', '30%', '$0m', '$0m'],
          ['Expected Equity Value', '100%', '—', '$224m (30% haircut to naive DCF)'],
        ],
      },
      steps: [
        {
          label: '1. Weight survival vs. distress',
          result: '$224m expected equity value (not $320m)',
          interpretation: 'Ignoring the 30% distress risk overvalues equity by 43% even if your turnaround margin forecast is right.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch22-money-losing-mature',
        chapterNumber: 22,
        weekNumber: 13,
        conceptId: 'specialcase-money-losing-distress',
        conceptLabel: 'Money-losing mature firm triage, NOLs & distress probability',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Case 2 (Money-Losing Mature Business): Spot What Breaks & Weight Distress',
        intro:
          'A 40-year-old specialty paper producer (synthetic) lost −$25m EBIT this year amid high debt ($500m). An analyst runs a going-concern turnaround DCF yielding $400m Equity Value assuming immediate 25% interest tax shields in Year 1 and 100% survival, despite bond yields implying a 25% chance of restructuring (equity recovery = $0).',
        steps: [
          {
            id: 'ch22-s1',
            kind: 'choice',
            prompt:
              'Step 1: Which TWO standard DCF mechanics break in the analyst’s turnaround sheet?',
            options: [
              { id: 'a', label: 'Assuming a 25% debt tax shield while EBIT is negative (no taxable income to shield!) AND failing to haircut the $400m going-concern value for the 25% probability of distress.' },
              { id: 'b', label: 'Using Revenue × Margin instead of compounding negative EBIT by (1 + g).' },
              { id: 'c', label: 'Tracking Net Operating Losses (NOLs) to reduce future cash taxes.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Both errors inflate equity value: there is no immediate interest tax shield when EBIT < 0, and ignoring 25% distress risk leaves out a $100m expected loss ($400m × 0.75 = $300m).',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Forecasting Revenue × Evolving Operating Margin is the CORRECT way to handle negative base EBIT!',
                misconceptionTag: 'compounding-negative-earnings',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Tracking NOL carryforwards is essential and valid—it lowers cash taxes when the turnaround returns to profitability.',
                misconceptionTag: 'ignoring-nols',
              },
            },
            workedSolution: {
              explanation:
                'When EBIT is negative, after-tax Kd rises toward pre-tax Kd (until profits return), NOLs defer future taxes, and the going-concern DCF must be multiplied by (1 − P_distress) plus P_distress × Distress Equity Recovery.',
              keyTakeaway:
                'Going-concern DCF assumes survival; for levered money-losing firms, price the probability of non-survival explicitly.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'specialcase-money-losing-distress',
      conceptLabel: 'Money-losing mature firm triage, NOLs & distress probability',
      prompt:
        'Why does after-tax Cost of Debt equal pre-tax Cost of Debt during loss years, and how do you incorporate distress risk into a going-concern DCF?',
      idealAnswer:
        'Interest expense can only shield taxes when you have positive taxable operating income; in loss years the immediate tax benefit is zero. Incorporate distress via Expected Value = V_going-concern(1 − P_distress) + V_distress(P_distress).',
      misconceptionWatch:
        'Trying to compute fundamental growth from negative base EBIT or ignoring distress probability.',
    },
  },

  // =========================================================================
  // CHAPTER 23 (Week 13 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 23,
    decisionQuestion:
      'When valuing a young start-up with tiny revenue, negative margins, and no comparable history, which DCF inputs break—and how do I build a disciplined top-down valuation?',
    learningObjectives: [
      'Replace historical extrapolation with a top-down forecast: Total Addressable Market (TAM) → Target Market Share → Target Operating Margin → Sales-to-Capital reinvestment.',
      'Model dynamic cost of capital (high risk early fading toward mature sector WACC) plus explicit survival/failure probability and future equity dilution.',
      'Spot why applying a static exit multiple to Year-5 revenue hides unit-economics and survival risk.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 23: Valuing Young or Start-Up Firms',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 733 (~24 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 15',
        detail: 'The dark side of valuation: young companies across the life cycle.',
        url: 'https://youtu.be/oBLZ-tPH9X0',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Young-Firm / Fintech Case',
        detail: 'Compact briefing and top-down young-fintech valuation check.',
      },
    ],
    mostConsequentialTrap:
      'Ignoring future capital raises (dilution) and survival probability when valuing a cash-burning young firm—assuming existing shareholders keep 100% of Year-10 upside funded by imaginary free capital.',
    revisitReason:
      'Revisit when evaluating pre-profit IPOs, venture-stage fintech/software platforms, or early-stage protocol businesses.',
    lessons: [
      {
        id: 'ch23-l1',
        title: 'Compact Briefing: Top-Down DCF, Survival Odds & Dilution',
        summary:
          'Historical financials tell you almost nothing about a 2-year-old firm; market size, target steady-state economics, reinvestment, and survival odds drive everything.',
        body: [
          'For a young company, historical growth rates, current operating margins, and regression betas are useless. Damodaran builds young-firm DCFs **top-down**: (1) estimate realistic addressable market & Year-10 revenue, (2) converge operating margin toward mature-peer steady-state margins, (3) fund every dollar of revenue growth via a **Sales-to-Capital ratio** (generating realistic early negative FCFF!), (4) step down WACC as the firm matures, and (5) adjust explicitly for **probability of failure** (`Expected Value = V_operating × (1 − P_fail) + Liquidation × P_fail`) and **dilution** from future funding rounds (or subtract PV of future cash needs).',
        ],
        keyRule:
          'If a young firm has negative FCFF in Years 1–4, those cash burns MUST be funded by cash on hand or dilutive future capital raises—never ignore them!',
      },
    ],
    workedCase: {
      title: 'Top-Down Sanity Check on a Young B2B Fintech Infrastructure Startup',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A 3-year-old B2B treasury/payments fintech (synthetic) has $25m revenue and −$18m EBIT today. Top-down Year-10 steady-state projection yields $600m Going-Concern Value of Operating Assets (+$40m cash, $0 debt), but 35% estimated failure risk (recovery $0) and $50m of early negative FCFF already captured in the DCF.',
      table: {
        caption: 'Young Fintech Failure-Adjusted Value (Synthetic)',
        headers: ['Step', 'Value ($m)', 'Why It Matters'],
        rows: [
          ['Going-Concern Equity Value (incl. negative Yr 1–4 FCFF)', '$640m', 'Early cash burns already reduce PV inside FCFF!'],
          ['Survival Probability (1 − 35% failure)', '65%', 'Captures young-firm mortality outside beta'],
          ['Failure-Adjusted Expected Value', '$416m', '$640m × 0.65 (not $640m)'],
        ],
      },
      steps: [
        {
          label: '1. Confirm how negative early FCFF handles dilution automatically',
          result: '$416m expected value',
          interpretation: 'Discounting negative Year 1–4 FCFF inside the DCF ALREADY deducts the PV of capital needed to survive—so you do NOT double-penalize by ALSO arbitrarily cutting ownership % for fair-value raises, unless future rounds happen at distressed discounts!',
        },
      ],
    },
    exercises: [
      {
        id: 'ch23-young-firm-breaks',
        chapterNumber: 23,
        weekNumber: 13,
        conceptId: 'specialcase-young-firm-topdown',
        conceptLabel: 'Young start-up top-down DCF, survival & sales-to-capital',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Case 3 (Young Firm): Diagnose What Breaks & Adjust for Failure',
        intro:
          'A young fintech/commerce startup (synthetic) has $15m trailing revenue, −$12m EBIT, and 18 months of cash. A pitch values it by taking current 200% revenue growth and applying a 10x Year-5 EV/Sales exit multiple without checking failure risk or reinvestment.',
        steps: [
          {
            id: 'ch23-s1',
            kind: 'choice',
            prompt:
              'Which diagnosis correctly identifies the three things that break in this young-firm valuation?',
            options: [
              { id: 'a', label: 'Base negative EBIT & 200% historical growth cannot be extrapolated; you need top-down TAM/target-margin/sales-to-capital reinvestment PLUS explicit survival/failure probability.' },
              { id: 'b', label: 'Young firms should be valued with a Dividend Discount Model.' },
              { id: 'c', label: 'As long as you use a 25% VC hurdle rate as WACC, you never need to model reinvestment or failure odds.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Top-down TAM + target steady-state margin + sales-to-capital cash burn + explicit survival weighting separates real underwriting from startup storytelling.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Cash-burning young firms pay zero dividends for years, making DDM unusable.',
                misconceptionTag: 'ddm-on-young-firm',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Stuffing survival risk into an arbitrary 25% VC discount rate mixes going-concern risk with mortality risk and obscures what odds of failure you are actually assuming.',
                misconceptionTag: 'vc-hurdle-rate-shortcut',
              },
            },
            workedSolution: {
              explanation:
                'Build young-firm DCFs top-down from addressable market, target operating margin, and sales-to-capital reinvestment, then weight going-concern value by (1 − P_failure).',
              keyTakeaway:
                'Separate going-concern operating economics from probability of survival.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'specialcase-young-firm-topdown',
      conceptLabel: 'Young start-up top-down DCF, survival & sales-to-capital',
      prompt:
        'Why do you avoid stuffing a 40% startup failure probability into a 25%–30% "VC WACC" instead of modeling survival explicitly?',
      idealAnswer:
        'A high discount rate compounds exponentially against distant Year-10 cash flows while barely reflecting immediate Year-1–2 cash-out mortality—and hides the exact failure probability you are assuming.',
      misconceptionWatch:
        'Ignoring early negative FCFF cash needs or extrapolating 100%+ early revenue growth beyond realistic market share.',
    },
  },

  // =========================================================================
  // CHAPTER 24 (Week 14 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 24,
    decisionQuestion:
      'Why does the exact same private business carry different fair values for a solo private buyer, a VC fund, and a diversified public acquirer?',
    learningObjectives: [
      'Adjust beta from Market Beta (diversified buyer) to Total Beta (= Market Beta / R, undiversified solo buyer).',
      'Account for owner-salary normalization, personal vs. business expenses, and illiquidity discounts based on buyer exit horizon.',
      'Recognize why a public acquirer can rationally outbid a solo private buyer even with ZERO operating synergy.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 24: Valuing Private Firms',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 757 (~38 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 20 & 21',
        detail: 'Private-to-private, private-to-public, private-to-IPO, and VC-to-IPO.',
        url: 'https://youtu.be/T0DcUKaNgzY',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Private-Company Multi-Buyer Case',
        detail: 'Compact briefing and two-buyer Total Beta vs. Market Beta calculation.',
      },
    ],
    mostConsequentialTrap:
      'Applying a diversified public-market beta and zero illiquidity discount when valuing a private business for an undiversified solo buyer—or conversely slapping a 30% illiquidity discount on a target being bought by a liquid public corporation.',
    revisitReason:
      'Revisit whenever evaluating private equity buyouts, pre-IPO secondaries, or founder-owned acquisition targets.',
    lessons: [
      {
        id: 'ch24-l1',
        title: 'Compact Briefing: Value Depends on the Buyer’s Diversification & Liquidity',
        summary:
          'Unlike public stocks—where one diversified marginal investor sets the price—a private business has no single buyer type.',
        body: [
          'Three adjustments separate private valuation from public valuation: (1) **Accounting cleanup** (normalize understated/overstated founder salary and intermingled personal expenses); (2) **Risk / Beta by Buyer** (a diversified public acquirer uses **Market Beta**; an undiversified private buyer putting their entire net worth into the business bears total stand-alone variance and uses **Total Beta = Market Beta / Correlation R**); (3) **Illiquidity Discount** (largest for private-to-private sales of small, money-losing firms; shrinks sharply for liquid public acquirers or imminent IPOs).',
        ],
        formula: 'Total Beta = Market Beta / R    (where R = correlation between sector and market)',
        keyRule:
          'Always ask "WHO is the buyer?" before picking Market Beta vs. Total Beta and before applying an illiquidity discount.',
      },
    ],
    workedCase: {
      title: 'Valuing the Same Private Machine Shop for Two Different Buyers',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A profitable private CNC machine shop (synthetic, $0 debt, Rf = 4%, ERP = 5%) generates $10m perpetual FCFF growing 2%. Public peers have Market Beta = 1.00 and correlation with the market R = 0.50 (so Total Beta = 1.00 / 0.50 = 2.00). Compare a Solo Private Buyer (15% illiquidity discount) vs. a Diversified Public Acquirer (0% illiquidity discount).',
      table: {
        caption: 'Same Cash Flows, Two Rational Buyer Values (Synthetic)',
        headers: ['Buyer Type', 'Beta Used', 'Discount Rate', 'Pre-Illiq Value', 'Net Value'],
        rows: [
          ['Diversified Public Acquirer', 'Market β = 1.00', '4% + 1.0(5%) = 9.0%', '$10m / (9%−2%) = $142.9m', '$142.9m'],
          ['Undiversified Solo Buyer', 'Total β = 2.00', '4% + 2.0(5%) = 14.0%', '$10m / (14%−2%) = $83.3m', '$70.8m (−15% illiq)'],
        ],
      },
      steps: [
        {
          label: '1. Interpret the 2x value gap',
          result: '$142.9m (public buyer) vs. $70.8m (solo buyer)',
          interpretation: 'Even with ZERO synergy, a diversified public buyer rationally values the exact same cash flows at double the solo buyer’s price purely because diversification removes idiosyncratic risk and public shares are liquid.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch24-private-buyer-beta',
        chapterNumber: 24,
        weekNumber: 14,
        conceptId: 'private-total-beta-buyer',
        conceptLabel: 'Private firm valuation by buyer type (Total Beta vs. Market Beta)',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Value the Same Private Business for Two Buyers',
        intro:
          'A private specialty logistics firm (synthetic, unlevered) has peer Market Beta = 0.90, sector-market correlation R = 0.45, Rf = 4.0%, and ERP = 5.0%. Two buyers bid: Buyer 1 is a diversified public logistics corporation; Buyer 2 is an individual entrepreneur investing 100% of personal net worth.',
        steps: [
          {
            id: 'ch24-s1',
            kind: 'numeric',
            prompt:
              'Step 1: What Total Beta (= Market Beta / R) applies to the undiversified solo buyer (Buyer 2)?',
            unit: 'x',
            timingLabel: 'Undiversified buyer risk parameter',
            inputConvention: 'Enter beta (e.g., 2.0)',
            expectedValue: 2.0,
            toleranceAbs: 0.05,
            diagnostics: [
              {
                id: 'multiplied-instead-of-divided',
                matchValue: 0.41,
                matchTolerance: 0.05,
                message: 'Diagnostic (0.41): You MULTIPLIED Market Beta × R instead of dividing by R—making the undiversified buyer look LESS risky than a diversified fund!',
                hintToFix: 'Total Beta = Market Beta / R = 0.90 / 0.45 = 2.00.',
                misconceptionTag: 'total-beta-multiplied-by-r',
              },
            ],
            workedSolution: {
              formula: 'Total Beta = Market Beta / R',
              substitution: '0.90 / 0.45',
              result: '2.00',
              units: 'beta',
              timing: 'Private-to-private undiversified buyer',
              interpretation: 'Buyer 2 demands ke = 4% + 2.0(5%) = 14.0%, versus Buyer 1’s 8.5% (4% + 0.9×5%)—explaining why public consolidators consistently outbid solo buyers.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'private-total-beta-buyer',
      conceptLabel: 'Private firm valuation by buyer type (Total Beta vs. Market Beta)',
      prompt:
        'Why can a diversified public acquirer rationally pay far more for a private business than an undiversified solo buyer even with zero operating synergies?',
      idealAnswer:
        'The public acquirer diversifies away firm-specific risk (using Market Beta instead of higher Total Beta = β/R) and faces a much smaller illiquidity discount.',
      misconceptionWatch:
        'Applying a blanket 30% illiquidity discount to every private firm regardless of who is buying it.',
    },
  },

  // =========================================================================
  // CHAPTER 25 (Week 14 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 25,
    decisionQuestion:
      'How do I separate standalone status-quo value, value of control, and synergy in an acquisition bid—and avoid overpaying?',
    learningObjectives: [
      'Decompose any M&A offer price into three distinct layers: Status-Quo Value + Value of Control + Value of Synergy.',
      'Value synergy ONLY as the difference between Combined Firm Value (with synergy) and the sum of standalone values (V_A + V_B), discounted at the risk of the cash flows.',
      'Spot Damodaran’s "seven deadly sins" of acquisitions (using acquirer’s WACC, double-counting control as synergy, paying target shareholders 100%+ of synergy).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 25: Acquisitions and Takeovers',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 795 (~42 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 24 & 25',
        detail: 'Seven deadly sins in acquisition valuation; valuing synergy; pathways to M&A success.',
        url: 'https://youtu.be/fU7vcy0dv_w',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored M&A Bid Decomposition Case',
        detail: 'Compact briefing and standalone/control/synergy split exercise.',
      },
    ],
    mostConsequentialTrap:
      'Paying target shareholders a premium that exceeds (Value of Control + Value of Synergy)—or using the acquirer’s lower WACC to artificially inflate the target’s standalone value.',
    revisitReason:
      'Revisit whenever analyzing an announced M&A deal, merger arbitrage spread, or serial acquirer roll-up.',
    lessons: [
      {
        id: 'ch25-l1',
        title: 'Compact Briefing: Status-Quo, Control, and Synergy Must Stay Separate',
        summary:
          'Most acquisitions destroy acquirer shareholder value not because synergy is zero, but because the buyer pays 120% of the synergy upfront.',
        body: [
          'Break every target bid into three clean buckets: (1) **Status-Quo Standalone Value** (Target run as-is, discounted at TARGET’s WACC); (2) **Value of Control** (Optimal Standalone Value − Status-Quo Value, from fixing target’s own margins/capital structure—requires no merger); (3) **Value of Synergy** (`V_{A+B} − (V_A + V_B)`, from cost cuts or combined revenue growth that ONLY exist because A and B merge).',
          'The ceiling price an acquirer can rationally pay is `Status-Quo + Control + Synergy`. Paying more transfers wealth straight from acquirer shareholders to target shareholders! And remember: **cost synergies** (overlapping HQ/plants) are far more reliable than **revenue/growth synergies** ("cross-selling").',
        ],
        formula: 'Max Rational Bid = V_Target(Status-Quo) + Value of Control + Value of Synergy',
        keyRule:
          'Never discount a target’s cash flows at the acquirer’s WACC, and never pay 100% of uncertain revenue synergies upfront.',
      },
    ],
    workedCase: {
      title: 'Auditing an Acquisition Offer Price',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Acquirer A (standalone $2,000m) bids $650m for Target B. Target B’s status-quo value is $450m. Better target management alone (control) adds +$70m. Genuine combined cost synergies add +$90m (PV).',
      table: {
        caption: 'M&A Offer Decomposition (Synthetic, $m)',
        headers: ['Layer', 'Amount ($m)', 'Who Should Capture It?'],
        rows: [
          ['Target Status-Quo Value', '$450m', 'Baseline fair value'],
          ['Value of Control (fix target operations)', '+$70m', 'Up to $520m optimal standalone'],
          ['Value of Synergy (combined cost savings)', '+$90m', 'Max rational ceiling = $610m'],
          ['Proposed Offer Price', '$650m', 'OVERPAYING by $40m — destroys $40m of Acquirer A equity!'],
        ],
      },
      steps: [
        {
          label: '1. Calculate net value change to Acquirer A',
          formula: 'Net Acquirer Gain = Max Rational Ceiling − Bid',
          substitution: '$610m − $650m = −$40m',
          result: '−$40m value destruction for Acquirer A',
          interpretation: 'Even though the merger creates +$160m of combined control + synergy value, Acquirer A gave away $200m in premium—losing $40m net.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch25-ma-bid-split',
        chapterNumber: 25,
        weekNumber: 14,
        conceptId: 'ma-standalone-control-synergy',
        conceptLabel: 'M&A decomposition: standalone, control & synergy ceiling',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Decompose an Acquisition Bid & Spot Overpayment',
        intro:
          'A diversified industrial buyer (WACC 7.5%) wants to buy a riskier niche target (WACC 9.5%). At the target’s 9.5% WACC, status-quo value is $500m; fixing target working capital adds +$60m of control value; eliminating duplicate warehouses adds +$80m PV of cost synergies. The banker pitches a $700m bid by discounting the target at the buyer’s 7.5% WACC.',
        steps: [
          {
            id: 'ch25-s1',
            kind: 'numeric',
            prompt:
              'Step 1: What is the MAXIMUM rational price (in $ millions) the acquirer can pay without destroying value for its own shareholders?',
            unit: '$m',
            timingLabel: 'Acquisition valuation ceiling',
            inputConvention: 'Enter value in $ millions (e.g., 640)',
            expectedValue: 640,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'omitted-control',
                matchValue: 580,
                matchTolerance: 2,
                message: 'Diagnostic ($580m): You included Status-Quo ($500m) + Synergy ($80m), but forgot the +$60m Value of Control.',
                hintToFix: 'Max Ceiling = $500m + $60m + $80m = $640m.',
                misconceptionTag: 'ma-omitted-control-layer',
              },
              {
                id: 'accepted-700-bid',
                matchValue: 700,
                matchTolerance: 5,
                message: 'Diagnostic ($700m): That bid relies on discounting the riskier target at the buyer’s 7.5% WACC—one of Damodaran’s deadly sins of M&A!',
                hintToFix: 'Sum Target Status-Quo ($500m) + Control ($60m) + Synergy ($80m) = $640m.',
                misconceptionTag: 'ma-used-acquirer-wacc',
              },
            ],
            workedSolution: {
              formula: 'Max Rational Bid = Status-Quo + Control + Synergy',
              substitution: '$500m + $60m + $80m',
              result: '$640m',
              units: '$m',
              timing: 'Transaction date ceiling',
              interpretation: 'Paying $700m destroys $60m of acquirer value—and any dollar paid above $640m comes straight out of the buyer’s pocket.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'ma-standalone-control-synergy',
      conceptLabel: 'M&A decomposition: standalone, control & synergy ceiling',
      prompt:
        'Why is discounting an acquisition target at the ACQUIRER’S WACC a fatal M&A error, and how do control and synergy differ?',
      idealAnswer:
        'Discount rates depend on the risk of the target’s cash flows, not the buyer’s creditworthiness. Control value comes from running the target better standalone; synergy requires BOTH firms combining.',
      misconceptionWatch:
        'Counting standalone operational fixes as "synergy" or paying 100%+ of synergy to target shareholders.',
    },
  },
];
