import type { ChapterContent } from '../types';

/**
 * Phase 7: Wrap Up (Week 17)
 * Chapters 31 (Normal), 32 (Skim — revisit), 33 (Normal), 34 (Normal).
 * Every single chapter has its own dedicated task, including the skim of Ch 32.
 */
export const CHAPTERS_PHASE_7: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 31 (Week 17 — Normal)
  // =========================================================================
  {
    chapterNumber: 31,
    decisionQuestion:
      'Which management actions genuinely create intrinsic DCF value—and which ones are purely cosmetic accounting or EPS tricks?',
    learningObjectives: [
      'Route any corporate action through Damodaran’s four exclusive pathways of DCF value creation.',
      'Separate genuine value creation from cosmetic EPS accretion, stock splits, accounting switches, or high-WACC revenue growth.',
      'Connect corporate control value to closing the gap between status-quo management and optimal DCF levers.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 31: Value Enhancement: A Discounted Cash Flow Valuation Framework',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 977 (~30 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 25',
        detail: 'Value enhancement: value versus price, pathways to increasing value, value of control.',
        url: 'https://youtu.be/fU7vcy0dv_w',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Value-Creation Audit',
        detail: 'Original DCF value-pathway classification and cosmetic EPS-accretion trap.',
      },
    ],
    lessons: [
      {
        id: 'ch31-l1',
        title: 'The Four Exclusive Pathways to Creating Intrinsic Value',
        summary:
          'If a corporate action does not improve one of four DCF levers, it creates zero intrinsic value—no matter how excited the press release sounds.',
        body: [
          'Every real value-enhancing move in corporate finance must work through at least one of four levers: (1) **Increase cash flows from existing assets** (cut unproductive costs, improve asset turns, reduce excess working capital, optimize tax rate legally); (2) **Increase expected growth WITH ROIC > WACC** (reinvest more ONLY in positive-spread projects—growing at ROIC < WACC destroys value!); (3) **Lengthen the high-growth competitive moat period** (strengthen switching costs, brand, or scale barriers); (4) **Lower Cost of Capital (WACC)** (move toward optimal debt/equity mix or match debt maturity/currency to assets without raising distress cost).',
          'Actions that move NONE of these four levers—stock splits, switching depreciation methods for GAAP reporting without changing cash taxes, or issuing cheap debt to buy a low-ROIC firm just because "it is accretive to Year-1 EPS"—are cosmetic illusions.',
        ],
        keyRule:
          'EPS accretion does NOT equal value creation! Always check whether a deal’s ROIC beats its risk-adjusted WACC.',
      },
    ],
    workedCase: {
      title: 'Auditing Three Management Initiatives on a Mature Industrial Firm',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A CEO proposes three initiatives (firm WACC = 8.5%, after-tax Kd = 4.5%, P/E = 20x / earnings yield 5.0%): (1) divest a division earning 4% ROIC for book value, (2) borrow at 4.5% after-tax to acquire a slow rival at 14x P/E (7.1% earnings yield, 6.0% ROIC < 8.5% WACC) because it is "accretive to EPS", and (3) cut inventory days from 75 to 55 without losing sales.',
      table: {
        caption: 'Value Creation vs. Cosmetic Illusion Audit (Synthetic)',
        headers: ['Initiative', 'EPS Effect', 'Intrinsic DCF Value Effect'],
        rows: [
          ['1. Divest 4% ROIC unit (< 8.5% WACC)', 'May dip short-term EPS', 'CREATES VALUE (eliminates negative-NPV capital drag)'],
          ['2. Debt-funded buy of 6% ROIC rival', 'Accretive to Year-1 EPS (7.1% > 4.5%)', 'DESTROYS VALUE (6% ROIC < 8.5% WACC!)'],
          ['3. Cut excess inventory days 75 -> 55', 'Minimal GAAP EBIT change', 'CREATES VALUE (releases permanent working-capital cash!)'],
        ],
      },
      steps: [
        {
          label: '1. Catch the EPS-accretion trap',
          result: 'Initiatives 1 and 3 create value; Initiative 2 destroys value despite positive EPS accretion.',
          interpretation: 'Borrowing at 4.5% after-tax makes almost ANY deal with >4.5% earnings yield look "EPS accretive"—even when the acquired business earns 6% ROIC against an 8.5% WACC!',
        },
      ],
    },
    exercises: [
      {
        id: 'ch31-value-vs-cosmetic',
        chapterNumber: 31,
        weekNumber: 17,
        conceptId: 'value-enhancement-four-levers',
        conceptLabel: 'Separating DCF value creation from cosmetic EPS/metric bumps',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Ch 31 Task: Separate Value Creation from Cosmetic Metric Engineering',
        intro:
          'A company with 9.0% WACC and 4.5% after-tax borrowing cost evaluates four actions: (A) a 3-for-1 stock split, (B) borrowing at 4.5% after-tax to acquire a business earning 6.5% ROIC (boosting Year-1 EPS by +4%), (C) cutting Accounts Receivable days from 60 to 42 permanently without hurting revenue, and (D) lengthening GAAP depreciable asset lives (no change in IRS tax depreciation).',
        steps: [
          {
            id: 'ch31-s1',
            kind: 'choice',
            prompt:
              'Which action is the ONLY one that genuinely increases intrinsic DCF value?',
            options: [
              { id: 'a', label: 'Action (C) — permanently reducing non-cash working capital releases real cash immediately and lowers ongoing reinvestment need.' },
              { id: 'b', label: 'Action (B) — any acquisition that raises EPS by +4% creates shareholder value.' },
              { id: 'c', label: 'Action (D) — longer GAAP asset lives raise reported EBIT and Net Income every year.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Spot on! (C) boosts real free cash flow from existing assets. (A) is pure slicing, (D) is book-only accounting with zero cash-tax change, and (B) destroys value (6.5% ROIC < 9.0% WACC) despite cosmetic EPS accretion.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Borrowing at 4.5% after-tax makes a 6.5% ROIC acquisition look EPS-accretive—yet 6.5% ROIC is below the 9.0% WACC, destroying intrinsic value!',
                misconceptionTag: 'eps-accretion-equals-value-myth',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Changing GAAP depreciation without changing IRS cash taxes does not alter FCFF by a single penny (higher EBIT is offset identically by lower D&A add-back).',
                misconceptionTag: 'gaap-depreciation-creates-cash-myth',
              },
            },
            workedSolution: {
              explanation:
                'Only Action (C) changes actual cash flows. Stock splits (A), GAAP-only depreciation tweaks (D), and sub-WACC debt-funded EPS accretion (B) fail all four DCF value-creation pathways.',
              keyTakeaway:
                'Test every corporate announcement against the four DCF levers—ignore cosmetic EPS optics.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'value-enhancement-four-levers',
      conceptLabel: 'Separating DCF value creation from cosmetic EPS/metric bumps',
      prompt:
        'Why can a debt-financed acquisition be +5% accretive to Year-1 EPS while simultaneously DESTROYING intrinsic shareholder value?',
      idealAnswer:
        'Because after-tax cost of debt (e.g., 4.5%) is much lower than true operating WACC (e.g., 9%). Buying a business earning 6% ROIC boosts Year-1 EPS (6% > 4.5%) while destroying economic value (6% < 9% WACC) and raising equity risk.',
      misconceptionWatch:
        'Using EPS accretion/dilution as a proxy for NPV.',
    },
  },

  // =========================================================================
  // CHAPTER 32 (Week 17 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 32,
    decisionQuestion:
      'How does Economic Value Added (EVA) relate mathematically to DCF—and what short-term gaming trap occurs when executives are paid solely on single-year EVA?',
    learningObjectives: [
      'Compute Economic Value Added: EVA = (ROIC − WACC) × Invested Capital = EBIT(1 − t) − (WACC × Invested Capital).',
      'Recognize that the PV of all future EVAs plus Starting Invested Capital equals standard DCF Firm Value.',
      'Spot the short-term EVA gaming trap: starving valuable long-term growth CapEx/R&D to inflate this year’s EVA.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 32: Value Enhancement: Economic Value Added, Cash Flow Return on Investment, and Other Tools',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 1007 (~26 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 25 (general value enhancement note)',
        detail: 'Session 25 covers value enhancement broadly; EVA is not named separately on the session outline (workbook note preserved).',
        url: 'https://youtu.be/fU7vcy0dv_w',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Ch 32 Skim Exercise',
        detail: 'Compact EVA/CFROI briefing, EVA calculation, and short-termism trap.',
      },
    ],
    mostConsequentialTrap:
      'Maximizing THIS YEAR’S single-period EVA by cutting productive R&D/CapEx or letting aging assets depreciate toward zero book capital—boosting single-year EVA while destroying multi-year DCF value.',
    revisitReason:
      'Revisit when analyzing corporate incentive plans tied to EVA/ROIC bonuses or CFROI-based institutional screening tools.',
    lessons: [
      {
        id: 'ch32-l1',
        title: 'Compact Skim Briefing: EVA & CFROI Are Restatements of DCF—Not Magic',
        summary:
          'EVA measures one year’s dollar excess return above cost of capital; it agrees with DCF ONLY when you discount ALL future EVAs.',
        body: [
          'Economic Value Added (EVA) equals `(ROIC − WACC) × Invested Capital` (equivalently `EBIT(1 − t) − WACC × Invested Capital`). Under clean accounting, `Firm Value = Invested Capital_0 + PV(All Future EVAs)`—so multi-period EVA and DCF are algebraically identical!',
          'The operational trap comes from using **single-year EVA** to pay executive bonuses: a manager can artificially boost Year-1 EVA by slashing high-NPV growth CapEx or R&D that takes 3–4 years to pay off, or by refusing to replace aging fully-depreciated factories (shrinking book Invested Capital). CFROI similarly converts accounting returns into an IRR on gross inflation-adjusted assets, useful for benchmarking capital-intensive sectors.',
        ],
        formula: 'EVA = (ROIC − WACC) × Invested Capital = EBIT(1 − t) − (WACC × Invested Capital)',
        keyRule:
          'Positive single-year EVA does NOT guarantee value creation if achieved by starving future positive-NPV reinvestment.',
      },
    ],
    workedCase: {
      title: 'Computing EVA & Spotting the Short-Term Capital-Starvation Trap',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A manufacturing unit (synthetic) has $1,000m Invested Capital, earns $120m EBIT(1 − t) (12% ROIC), and has WACC = 9.0%.',
      table: {
        caption: 'Single-Year EVA Calculation (Synthetic)',
        headers: ['Item', 'Formula', 'Result'],
        rows: [
          ['Capital Charge', 'WACC × Invested Capital = 9.0% × $1,000m', '$90m'],
          ['Economic Value Added (EVA)', '$120m − $90m  [or (12% − 9%) × $1,000m]', '+$30m'],
        ],
      },
      steps: [
        {
          label: '1. Note the short-term gaming risk',
          result: '+$30m EVA this year',
          interpretation: 'If the division manager cancels a $100m plant upgrade that earns 0% in Year 1 and 18% in Years 2–10, Year-1 EVA jumps by +$9m—while destroying tens of millions of DCF value!',
        },
      ],
    },
    exercises: [
      {
        id: 'ch32-eva-calc-trap',
        chapterNumber: 32,
        weekNumber: 17,
        conceptId: 'value-eva-cfroi-skim',
        conceptLabel: 'EVA calculation & single-period gaming trap',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Ch 32 Skim Task: Compute EVA & Spot Single-Year EVA Gaming',
        intro:
          'An industrial division (synthetic) employs $800m of Invested Capital, generates $92m of after-tax operating income EBIT(1 − t), and faces an 8.5% WACC.',
        steps: [
          {
            id: 'ch32-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Calculate this year’s Economic Value Added (EVA) in $ millions.',
            unit: '$m',
            timingLabel: 'Single annual period',
            inputConvention: 'Enter value in $ millions (e.g., 24)',
            expectedValue: 24,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'gave-capital-charge',
                matchValue: 68,
                matchTolerance: 1,
                message: 'Diagnostic ($68m): That is the Capital Charge (8.5% × $800m), not EVA! Subtract $68m from $92m EBIT(1 − t).',
                hintToFix: 'EVA = $92m − ($800m × 8.5%) = $92m − $68m = $24m.',
                misconceptionTag: 'confused-capital-charge-with-eva',
              },
            ],
            workedSolution: {
              formula: 'EVA = EBIT(1 − t) − (WACC × Invested Capital)',
              substitution: '$92m − (0.085 × $800m) = $92m − $68m  [ROIC = 11.5%, Spread = +3.0% × $800m]',
              result: '+$24m',
              units: '$m',
              timing: 'Single annual period',
              interpretation: 'The division earned $24m above its dollar cost of capital this year—just be sure it was not achieved by slashing productive multi-year CapEx or R&D.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'value-eva-cfroi-skim',
      conceptLabel: 'EVA calculation & single-period gaming trap',
      prompt:
        'How is EVA mathematically tied to DCF Firm Value, and why can tying executive bonuses purely to Year-1 EVA backfire?',
      idealAnswer:
        'Firm Value = Starting Invested Capital + PV(All Future EVAs). Tying bonuses solely to Year-1 EVA incentivizes managers to slash high-NPV long-term R&D/CapEx that depresses Year-1 returns before paying off in Years 3–10.',
      misconceptionWatch:
        'Thinking EVA is an independent valuation paradigm rather than a restatement of DCF excess returns.',
    },
  },

  // =========================================================================
  // CHAPTER 33 (Week 17 — Normal, No Direct Lecture)
  // =========================================================================
  {
    chapterNumber: 33,
    decisionQuestion:
      'How do I move beyond a single point-estimate target price—using scenarios, decision trees, and sensitivities to show a PM the distribution of outcomes and what moves value most?',
    learningObjectives: [
      'Choose the right probabilistic tool for the risk structure: Scenario Analysis (discrete macro/competitive regimes), Decision Trees (sequential binary hurdles like FDA trials), or Monte Carlo Simulation (continuous correlated inputs).',
      'Compute probability-weighted expected value across Bear/Base/Bull scenarios without double-counting risk inside WACC.',
      'Rank model sensitivities to identify the 2–3 assumptions that dominate value per share.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 33: Probabilistic Approaches in Valuation: Scenario Analysis, Decision Trees, and Simulations',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 1033 (~32 pages est.). Mode: Normal (no matching MBA lecture).',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Probabilistic Valuation Exercises',
        detail: 'Original scenario expected-value problem and double-counting risk check.',
      },
    ],
    lessons: [
      {
        id: 'ch33-l1',
        title: 'Matching the Probabilistic Tool to the Risk Structure',
        summary:
          'A single DCF number hides asymmetry; scenarios, decision trees, and simulations expose how wrong you can be and which assumption matters most.',
        body: [
          'Pick the probabilistic tool that fits the uncertainty: (1) **Scenario Analysis** fits discrete, correlated regime shifts (e.g., Bear recession: low growth + compressed margins + higher WACC; Bull adoption: strong mix shift + expanding margins); (2) **Decision Trees** fit sequential, binary events where management adapts at each stage (e.g., Phase 2 → Phase 3 → Commercial Launch); (3) **Monte Carlo Simulations** fit continuous distributions across key inputs—provided you model **correlations** realistically (e.g., revenue growth and margins move together; don’t draw 15% growth with 3% margin independently if unrealistic!).',
          'Watch out for the **Double-Counting Risk Trap**: if you build a Monte Carlo distribution or scenario tree, your discount rate STILL reflects systematic risk—do NOT apply a punitive risk haircut to the distribution on top of using a risk-adjusted WACC!',
        ],
        formula: 'Expected Value = Σ (Probability_i × Scenario Value_i)',
        keyRule:
          'Always show a PM the Bear / Base / Bull range and the top 2–3 sensitivity drivers—never present a DCF as a sacred single number.',
      },
    ],
    workedCase: {
      title: 'Computing Probability-Weighted Scenario Value & Checking Asymmetry',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'For a stock trading at $58.50 (synthetic), your Bear (25% prob) = $46.00, Base (50% prob) = $68.00, and Bull (25% prob) = $88.00.',
      table: {
        caption: 'Bear / Base / Bull Expected Value & Risk/Reward Skew (Synthetic)',
        headers: ['Scenario', 'Probability', 'Value / Share', 'vs. $58.50 Price', 'Weighted'],
        rows: [
          ['Bear (Cyclical stall)', '25%', '$46.00', '−21.4%', '$11.50'],
          ['Base (Aftermarket mix)', '50%', '$68.00', '+16.2%', '$34.00'],
          ['Bull (Accelerating share)', '25%', '$88.00', '+50.4%', '$22.00'],
          ['Expected Value', '100%', '—', '+15.4% expected', '$67.50'],
        ],
      },
      steps: [
        {
          label: '1. Communicate risk/reward cleanly to a PM',
          result: '$67.50 expected value (+15.4%) with −21% Bear downside vs. +50% Bull upside',
          interpretation: 'Presenting the full scenario distribution tells the PM far more than saying "target price = $68".',
        },
      ],
    },
    exercises: [
      {
        id: 'ch33-scenario-decision-tree',
        chapterNumber: 33,
        weekNumber: 17,
        conceptId: 'probabilistic-scenarios-trees',
        conceptLabel: 'Scenario expected value, decision trees & no double-counting',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Ch 33 Task: Compute Scenario Expected Value & Choose the Right Tool',
        intro:
          'You value an industrial tech stock (trading at $50/sh, synthetic) across three mutually exclusive regimes: Bear (30% prob) = $36/sh, Base (50% prob) = $56/sh, Bull (20% prob) = $76/sh.',
        steps: [
          {
            id: 'ch33-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Calculate the probability-weighted Expected Value per Share (in $/share).',
            unit: '$/share',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter $/share (e.g., 54.00)',
            expectedValue: 54.0,
            toleranceAbs: 0.15,
            diagnostics: [
              {
                id: 'unweighted-average',
                matchValue: 56.0,
                matchTolerance: 0.2,
                message: 'Diagnostic ($56.00/sh): You took the simple equal-weighted average ($36 + $56 + $76)/3 instead of weighting by the 30% / 50% / 20% probabilities!',
                hintToFix: '0.30($36) + 0.50($56) + 0.20($76) = $10.80 + $28.00 + $15.20 = $54.00.',
                misconceptionTag: 'scenario-equal-weight-error',
              },
            ],
            workedSolution: {
              formula: 'E[V] = P_Bear·V_Bear + P_Base·V_Base + P_Bull·V_Bull',
              substitution: '0.30($36) + 0.50($56) + 0.20($76) = $10.80 + $28.00 + $15.20',
              result: '$54.00 / share',
              units: '$/share',
              timing: 'Present value today (t = 0)',
              interpretation: 'Even though Base is $56 and Bull is $76, the 30% Bear weight pulls Expected Value to $54.00 (+8% over $50)—showing modest expected upside relative to −28% Bear downside.',
            },
          },
          {
            id: 'ch33-s2',
            kind: 'choice',
            prompt:
              'Step 2: Which probabilistic tool best fits a biotech drug facing two sequential binary FDA approval gates (Phase 2 pass/fail → Phase 3 pass/fail → commercial launch)?',
            options: [
              { id: 'a', label: 'A Decision Tree — because outcomes are sequential and discrete, and management stops spending if Phase 2 fails.' },
              { id: 'b', label: 'An uncorrelated Monte Carlo simulation on terminal growth rate.' },
              { id: 'c', label: 'Adding +10% to WACC and keeping a single point forecast.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Decision trees shine on sequential, stage-gated risks where future spending depends on passing earlier hurdles.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Continuous simulations fit smooth variables like oil prices or margins, not sequential binary pass/fail regulatory gates.',
                misconceptionTag: 'wrong-probabilistic-tool-for-binary-stages',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Stuffing binary trial risk into WACC hides approval odds and distorts distant commercial cash flows.',
                misconceptionTag: 'stuffing-idiosyncratic-risk-into-wacc',
              },
            },
            workedSolution: {
              explanation:
                'Match the tool to the risk: Decision Trees for sequential binary gates, Scenario Analysis for correlated macro/competitive regimes, and Simulations for continuous correlated variables.',
              keyTakeaway:
                'Never double-count risk by discounting probabilistic distributions with punitive fudge-factor WACCs.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'probabilistic-scenarios-trees',
      conceptLabel: 'Scenario expected value, decision trees & no double-counting',
      prompt:
        'When should you choose a Decision Tree over Scenario Analysis or Monte Carlo Simulation?',
      idealAnswer:
        'Choose a Decision Tree for sequential, discrete, stage-gated risks (like drug trials or phased drilling) where management’s next investment decision depends on earlier pass/fail outcomes.',
      misconceptionWatch:
        'Running uncorrelated Monte Carlo inputs (drawing impossible margin/growth pairs) or double-counting risk in both WACC and scenario haircuts.',
    },
  },

  // =========================================================================
  // CHAPTER 34 (Week 17 — Normal)
  // =========================================================================
  {
    chapterNumber: 34,
    decisionQuestion:
      'Now that I know DCF, Relative Valuation, and Real Options, how do I choose the right model for any live pitch and synthesize my findings into a defensible one-page PM memo?',
    learningObjectives: [
      'Select the optimal primary and secondary valuation models based on asset characteristics (cash-flow stability, leverage stability, life-cycle stage, and optionality).',
      'Distinguish valuation judgment from portfolio-sizing / market-timing conviction.',
      'Assemble a concise, falsifiable one-page valuation memo linking business story, base value, scenario range, top drivers, and disconfirming triggers.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 34: Overview and Conclusion',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 1065 (final chapter). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 26 (The End Game)',
        detail: 'Project summaries, expected value of control, closing thoughts (plus second playlist upload "Closing Thoughts").',
        url: 'https://youtu.be/dRBc9uFgD_A',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Capstone Synthesis Task',
        detail: 'Original model-selection matrix and one-page PM memo defense.',
      },
    ],
    lessons: [
      {
        id: 'ch34-l1',
        title: 'The Buy-Side Synthesis: Right Model, Honest Uncertainty, Falsifiable Thesis',
        summary:
          'You never need every model on every stock—you need the ONE primary model that fits the asset’s economics, one disciplined cross-check, and crystal-clear falsification rules.',
        body: [
          'Choosing the right valuation model depends on both the **asset** and your **investment horizon**: (1) Mature operating business with changing leverage → **FCFF** primary, clean peer multiples cross-check; (2) Bank or financial firm → **Equity Excess Return / DDM** primary, P/B vs. ROE cross-check; (3) High-payout stable-leverage utility → **DDM / FCFE**; (4) Young growth business → **Top-down FCFF + Survival adjustment**; (5) Deeply distressed equity or exclusive patent/reserve → **Real-Option lens** alongside DCF; (6) Non-cash-flow asset (gold/Bitcoin) → **Pricing ONLY**.',
          'Finally, your one-page PM memo should never hide behind a wall of numbers. In five tight blocks, state: (1) Business Story tied to 3–4 key inputs, (2) Base Intrinsic Value vs. Current Price & Clean Peer Multiples, (3) Bear / Base / Bull Scenario Range, (4) Top 2 Sensitivity Levers that move value most, and (5) Exact observable evidence over the next 2–4 quarters that would make you change your mind.',
        ],
        keyRule:
          'A valuation is never finished—it is a living hypothesis updated whenever operating reality contradicts your story.',
      },
    ],
    workedCase: {
      title: 'One-Page Investment Memo Blueprint (Synthetic Example: Northstar Controls)',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A crisp, PM-ready memo structure synthesized directly from our running company model (see Model tab → Week 17 Memo for live interactive numbers).',
      table: {
        caption: 'Five-Block Buy-Side Valuation Memo Checklist',
        headers: ['Memo Block', 'What Goes In'],
        rows: [
          ['1. Business Story → Inputs', '3 sentences tying competitive moat & mix shift to growth, target margin, sales-to-capital, and risk.'],
          ['2. Value vs. Peers vs. Price', 'Dated per-share comparison: Week 9 FCFF, Week 8 FCFE, Week 11 Clean Peers, and Spot Price.'],
          ['3. Scenario Range', 'Probability-weighted Bear / Base / Bull values showing risk/reward asymmetry.'],
          ['4. Key Sensitivities', 'Top 2–3 assumptions that move value/share most (usually Target Margin, WACC, and Growth).'],
          ['5. Disconfirming Evidence', 'Specific quarterly KPI threshold (e.g., aftermarket mix, backlog, ROIC) that forces revision.'],
        ],
      },
      steps: [
        {
          label: '1. Complete your live memo in the Model tab',
          result: 'Model → Week 17 Memo assembles all five blocks dynamically from your company’s inputs.',
          interpretation: 'Change any upstream input (like target margin or WACC) and watch Week 9, Week 11, and Week 17 update instantaneously.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch34-capstone-memo',
        chapterNumber: 34,
        weekNumber: 17,
        conceptId: 'capstone-model-choice-pm-memo',
        conceptLabel: 'End-to-end model selection & PM memo defense',
        role: 'judgment',
        commuteEligible: true,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Ch 34 Capstone Task: Defend Your Valuation to a Skeptical PM',
        intro:
          'Imagine presenting your completed Week 17 valuation (for your running company or Northstar Controls) to a skeptical Portfolio Manager who asks: "Why did you pick this model, which single assumption could blow up your target price, and what observable fact over the next 6 months would make you admit you’re wrong?"',
        steps: [
          {
            id: 'ch34-s1',
            kind: 'judgment',
            prompt:
              'Write a tight 4–5 sentence PM response covering: (1) why your chosen valuation model fits the business, (2) the single assumption that moves value/share most, (3) why your DCF differs from the market price, and (4) the concrete KPI that would make you revise your number.',
            minRationaleHint: 'Be crisp, quantitative, and falsifiable—just like an investment committee pitch.',
            rubricCriteria: [
              'Justifies primary model choice (e.g., FCFF for operating firm with debt/leases, or Equity/Excess Return for a bank) and notes a clean peer cross-check.',
              'Names the top sensitivity driver quantitatively (e.g., Target Operating Margin or WACC).',
              'Explains the gap between intrinsic value and market price in terms of a specific operating disagreement.',
              'Commits to a concrete, observable operational KPI (not stock price movement) that would force revision.',
            ],
            modelRationale:
              'I used an FCFF model (cross-checked against Week 8 FCFE and clean EV/EBITDA peers) because Northstar is a mature, cash-generative industrial with lease-adjusted debt and stable operating economics. Target operating margin (18.0%) and WACC (~8.6%) move value per share most—a ±200 bps margin swing moves intrinsic value by roughly ±$12/share. The market price ($58.50) discounts Northstar as a flat-margin cyclical hardware vendor rather than crediting its recurring aftermarket mix shift. If aftermarket revenue stalls below 30% of sales or book-to-bill stays under 0.95x for two quarters, I will cut target margin to 15.5% and exit the thesis.',
            alternativeDefensibleAnswers: [
              'Any similarly crisp, falsifiable 4–5 sentence defense tailored to your own company in the Model tab.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'capstone-model-choice-pm-memo',
      conceptLabel: 'End-to-end model selection & PM memo defense',
      prompt:
        'What five concise elements turn a completed DCF spreadsheet into a decision-ready one-page buy-side valuation memo?',
      idealAnswer:
        '1) Narrative mapped to explicit DCF inputs, 2) Dated per-share comparison of DCF vs. clean peers vs. market price, 3) Bear/Base/Bull scenario range, 4) Ranked top sensitivity drivers, and 5) Concrete disconfirming KPIs that would force revision.',
      misconceptionWatch:
        'Presenting a single target price without sensitivity bounds or falsification criteria.',
    },
  },
];
