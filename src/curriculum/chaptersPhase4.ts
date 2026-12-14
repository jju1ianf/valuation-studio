import type { ChapterContent } from '../types';

/**
 * Phase 4: DCF Models (Weeks 8 & 9)
 * Chapters 14 (Close), 15 (Close), 16 (Close).
 */
export const CHAPTERS_PHASE_4: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 14 (Week 8 — Close)
  // =========================================================================
  {
    chapterNumber: 14,
    decisionQuestion:
      'When does a Dividend Discount Model (DDM) understate equity value compared to Free Cash Flow to Equity (FCFE)—and how do I value equity cleanly at the cost of equity?',
    learningObjectives: [
      'Choose between DDM and FCFE based on whether actual dividends match potential dividends (cash-distribution capacity).',
      'Value equity using a two-stage FCFE model discounted at Cost of Equity (ke), linking stable retention to g / ROE.',
      'Diagnose why using WACC on FCFE or ignoring buybacks/cash accumulation corrupts an equity-side estimate.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 14: Equity Intrinsic Value Models',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 387 (~50 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 11 (customizing DCF models)',
        detail: 'Choosing DDM vs. FCFE vs. FCFF and structuring equity-side DCFs.',
        url: 'https://youtu.be/so6vCWKCiXE',
      },
      {
        kind: 'official-resource',
        label: 'Damodaran Spreadsheet: FCFE Ginzu (fcfeginzu.xls)',
        detail: 'Official FCFE model template for cross-checking your Week 8 equity build.',
        url: 'https://pages.stern.nyu.edu/~adamodar/pc/fcfeginzu.xls',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Equity Valuation Cases',
        detail: 'Original DDM vs. FCFE selection case, numeric equity valuation, and governance transfer.',
      },
    ],
    lessons: [
      {
        id: 'ch14-l1',
        title: 'Actual Dividends (DDM) vs. Potential Dividends (FCFE)',
        summary:
          'DDM works cleanly only when management actually pays out roughly what it can afford—or when minority investors cannot force a change in payout.',
        body: [
          'Dividends are the only direct cash flow a minority shareholder receives—unless management returns cash via share buybacks or eventually unlocks accumulated cash. In modern US markets, many profitable firms pay small (or zero) dividends while returning massive cash through buybacks or letting cash pile up on the balance sheet.',
          'When Dividends < FCFE, a strict DDM assumes the retained gap earns poor returns or stays trapped forever, producing a conservative floor. An FCFE model values POTENTIAL dividends—asking what equity is worth if management returns every dollar left over after reinvestment and net debt obligations (or invests excess cash at fair value).',
        ],
        formula: 'V_equity = Σ [FCFE_t / (1 + ke)^t] + [FCFE_{N+1} / (ke − g)] / (1 + ke)^N',
        keyRule:
          'Use FCFE (or buyback-augmented DDM) when buybacks or cash hoarding cause Dividends << FCFE; use DDM for mature regulated utilities/banks or entrenched firms where minority holders cannot unlock retained cash.',
      },
      {
        id: 'ch14-l2',
        title: 'Equity-Side Terminal Consistency: g_stable / ROE_stable',
        summary:
          'Just as FCFF ties stable reinvestment to g / ROIC, FCFE ties stable equity retention to g / ROE.',
        body: [
          'In stable state, an equity-side DCF obeys the exact mirror of Chapter 12: Equity Reinvestment Rate = g_stable / ROE_stable, so Terminal FCFE = Net Income_{N+1} × (1 − g / ROE). And remember: BOTH explicit FCFE and terminal equity value must be discounted at the Cost of Equity (ke)—never WACC.',
          'When leverage stays stable, an FCFF model (discounted at WACC, then minus debt plus cash) and an FCFE model (discounted at ke) converge closely. If your Week 8 FCFE value diverges wildly from Week 9 FCFF, check whether you assumed inconsistent leverage or different excess-cash treatment!',
        ],
        formula: 'Stable Equity Retention = g_stable / ROE_stable   ⇒   FCFE_{N+1} = NI_{N+1} × (1 − g / ROE)',
        keyRule:
          'Always discount FCFE and Dividends at Cost of Equity (ke), and enforce g_stable < ke and sustainable ROE.',
      },
    ],
    workedCase: {
      title: 'Why DDM Undervalues a Buyback-Heavy Industrial Distributor',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Summit Fasteners (synthetic) generates steady-state Net Income of $120m, pays $36m in cash dividends (30% payout), spends $48m on share buybacks, and requires $36m of equity reinvestment (30% retention) to grow at 3.0% perpetually (ROE = 10%, ke = 9.0%, 20m shares).',
      table: {
        caption: 'DDM Floor vs. FCFE Intrinsic Equity Value (Synthetic)',
        headers: ['Model', 'Year-1 Cash Flow', 'Discount Formula (ke = 9%, g = 3%)', 'Equity Value / Share'],
        rows: [
          ['Strict DDM (Dividends only)', '$36m × 1.03 = $37.08m', '$37.08m / (9% − 3%) = $618m', '$30.90 / share (misses buybacks!)'],
          ['FCFE (Potential Dividends)', '($120m − $36m) × 1.03 = $86.52m', '$86.52m / (9% − 3%) = $1,442m', '$72.10 / share (captures full cash capacity)'],
        ],
      },
      steps: [
        {
          label: '1. Compute DDM floor vs. FCFE capacity',
          result: 'DDM ($30.90/sh) vs. FCFE ($72.10/sh)',
          interpretation: 'Strict DDM ignores the $48m/year of cash returned via buybacks (which equals FCFE − Dividends). Because Summit actively returns cash, FCFE is the economically accurate equity model.',
        },
        {
          label: '2. Cross-check buyback-augmented payout ratio',
          formula: 'Augmented Payout = (Dividends + Buybacks) / Net Income',
          substitution: '($36m + $48m) / $120m = 70.0% (= 1 − 3%/10% retention)',
          result: '70.0% matches steady-state FCFE exactly',
          interpretation: 'When buybacks plus dividends match FCFE, augmented DDM and FCFE converge cleanly.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch14-ddm-vs-fcfe',
        chapterNumber: 14,
        weekNumber: 8,
        conceptId: 'equity-ddm-vs-fcfe',
        conceptLabel: 'DDM vs. FCFE selection & equity-side discounting',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Choose Between DDM and FCFE & Compute Equity Value per Share',
        intro:
          'Atlas Specialty Tools (synthetic, 25m shares, stable 20% Debt/Capital) expects Year-1 Net Income of $100m, perpetual growth of 3%, and sustainable ROE of 12%. Its Cost of Equity (ke) is 9.0% and WACC is 7.8%. Atlas pays only $25m in annual dividends (25% payout) while using remaining free cash flow for regular share repurchases.',
        steps: [
          {
            id: 'ch14-s1',
            kind: 'choice',
            prompt:
              'Step 1: Which model better captures Atlas’s equity value—DDM or FCFE—and what discount rate must you use?',
            options: [
              { id: 'a', label: 'FCFE discounted at Cost of Equity (9.0%), because buybacks make actual dividends far lower than cash-distribution capacity.' },
              { id: 'b', label: 'Strict DDM discounted at Cost of Equity (9.0%), because buybacks do not return cash to shareholders.' },
              { id: 'c', label: 'FCFE discounted at WACC (7.8%), because Atlas has 20% debt.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Atlas distributes cash via both dividends and buybacks, so FCFE reflects full equity cash-flow capacity, and equity cash flows always use ke (9.0%).',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Share repurchases return real cash to equity holders; ignoring them in a strict DDM systematically undervalues Atlas.',
                misconceptionTag: 'ddm-ignores-buybacks',
              },
              c: {
                verdict: 'misconception',
                feedback: 'FCFE is AFTER interest and net debt flows, so discounting it at WACC (7.8%) violates DCF consistency and overvalues equity.',
                misconceptionTag: 'fcfe-discounted-at-wacc',
              },
            },
            workedSolution: {
              explanation:
                'When a firm pays dividends far below FCFE and returns the surplus via buybacks (or holds cash productively), FCFE discounted at ke is the proper equity-side model.',
              keyTakeaway:
                'Check (Dividends + Buybacks) vs. FCFE before picking DDM.',
            },
          },
          {
            id: 'ch14-s2',
            kind: 'numeric',
            prompt:
              'Step 2: Using stable equity retention = g / ROE (3% / 12% = 25%), compute Year-1 FCFE, total Equity Value, and Intrinsic Equity Value per Share (in $/share, 25m shares).',
            unit: '$/share',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter $/share (e.g., 50.00)',
            expectedValue: 50,
            toleranceAbs: 0.25,
            diagnostics: [
              {
                id: 'used-wacc-78',
                matchValue: 62.5,
                matchTolerance: 0.5,
                message: 'Diagnostic ($62.50/sh): You discounted FCFE ($75m) at WACC (7.8%) instead of Cost of Equity (9.0%)!',
                hintToFix: 'Divide $75m by (9.0% − 3.0% = 6.0%) -> $1,250m / 25m shares = $50.00/sh.',
                misconceptionTag: 'fcfe-discounted-at-wacc',
              },
              {
                id: 'used-ddm-25m',
                matchValue: 16.67,
                matchTolerance: 0.3,
                message: 'Diagnostic ($16.67/sh): You capitalized the $25m dividend alone ($25m / 6% / 25m), throwing away $50m/year of buyback/FCFE capacity.',
                hintToFix: 'Year-1 FCFE = $100m × (1 − 3%/12%) = $75m. Equity Value = $75m / 6% = $1,250m -> $50.00/sh.',
                misconceptionTag: 'used-ddm-when-fcfe-required',
              },
              {
                id: 'forgot-retention',
                matchValue: 66.67,
                matchTolerance: 0.5,
                message: 'Diagnostic ($66.67/sh): You capitalized full $100m Net Income without subtracting the 25% equity retention required to grow at 3%.',
                hintToFix: 'Retention = 3% / 12% = 25%, so FCFE = $75m.',
                misconceptionTag: 'fcfe-omitted-retention',
              },
            ],
            workedSolution: {
              formula: 'FCFE_1 = NI_1 × (1 − g / ROE); V_equity = FCFE_1 / (ke − g); Per Share = V_equity / Shares',
              substitution: 'Retention = 3%/12% = 25% → FCFE_1 = $100m × 0.75 = $75m → V_equity = $75m / (9% − 3%) = $1,250m → $1,250m / 25m shares',
              result: '$50.00 / share',
              units: '$/share',
              timing: 'Present value today (t = 0)',
              interpretation: 'Comparing $50.00/sh (FCFE) vs. $16.67/sh (strict DDM) shows why ignoring buybacks destroys valuation accuracy.',
            },
          },
        ],
      },
      {
        id: 'ch14-transfer-governance',
        chapterNumber: 14,
        weekNumber: 8,
        conceptId: 'equity-cash-trapped-governance',
        conceptLabel: 'When DDM is preferred over FCFE (governance/cash hoarding)',
        role: 'transfer',
        commuteEligible: false,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Transfer: When Is DDM Actually Better Than FCFE for a Low-Payout Firm?',
        intro:
          'Consider a family-controlled conglomerate that pays out only 20% of FCFE as dividends, does zero buybacks, and historically spends the remaining 80% on low-return vanity acquisitions (5% ROIC vs. 9% WACC) with voting control locked up by the founding family.',
        steps: [
          {
            id: 'ch14-gov-s1',
            kind: 'judgment',
            prompt:
              'Why might a minority public investor prefer DDM (or a heavily discounted FCFE) here instead of naive FCFE?',
            minRationaleHint: 'Connect voting control, value-destructive reinvestment of retained cash, and what minority shareholders will realistically receive.',
            rubricCriteria: [
              'Recognizes that FCFE assumes retained cash either gets paid out or invested at fair value (zero-NPV or better).',
              'Explains that with entrenched voting control and value-destroying M&A (5% ROIC < 9% WACC), minority shareholders cannot force payout and lose value on retained cash.',
              'Concludes that DDM (or explicitly haircutting retained cash value) better reflects minority economic value.',
            ],
            modelRationale:
              'Naive FCFE gives shareholders full credit for cash they do not control. Because the entrenched controlling family refuses buybacks and destroys value by reinvesting surplus cash at 5% ROIC (< 9% WACC), a minority investor should anchor on DDM (or discount the retained surplus) rather than assuming full FCFE value.',
            alternativeDefensibleAnswers: [
              'You can also frame the gap between FCFE value and DDM value as the "value of corporate control" (linking ahead to Ch 25/31).',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'equity-ddm-vs-fcfe',
      conceptLabel: 'DDM vs. FCFE selection & equity-side discounting',
      prompt:
        'When a company pays dividends well below FCFE, how do you decide between valuing it with FCFE versus DDM?',
      idealAnswer:
        'Check what management does with the gap (FCFE − Dividends): if returned via buybacks or reinvested above cost of capital, use FCFE (at ke). If trapped under entrenched management destroying value with bad projects, DDM reflects minority reality better.',
      misconceptionWatch:
        'Discounting FCFE at WACC, or blindly running strict DDM on a buyback-heavy US stock.',
    },
  },

  // =========================================================================
  // CHAPTER 15 (Week 9 — Close)
  // =========================================================================
  {
    chapterNumber: 15,
    decisionQuestion:
      'How do I complete a full firm valuation via Cost of Capital (WACC) vs. Adjusted Present Value (APV)—and when should I break a firm into Sum of the Parts?',
    learningObjectives: [
      'Compute Operating Asset Value by discounting explicit-period FCFF and terminal value at WACC.',
      'Explain the Adjusted Present Value (APV) equation: Unlevered Firm Value + PV(Tax Benefits) − Expected Bankruptcy Costs.',
      'Choose APV over WACC when debt levels shift dramatically (e.g., LBOs or distressed restructuring).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 15: Firm Valuation: Cost of Capital and Adjusted Present Value Approaches',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 437 (~44 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 11 & Spreadsheets (fcffginzu.xlsx)',
        detail: 'Firm valuation via WACC, APV, and sum of the parts.',
        url: 'https://pages.stern.nyu.edu/~adamodar/pc/fcffginzu.xlsx',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Firm Valuation & APV Cases',
        detail: 'Original multi-year FCFF firm valuation, APV decomposition, and LBO transfer.',
      },
    ],
    lessons: [
      {
        id: 'ch15-l1',
        title: 'Cost of Capital (WACC) Firm Valuation: Operating Assets First',
        summary:
          'Discounting FCFF at WACC values the OPERATING ASSETS of the business—nothing more, nothing less.',
        body: [
          'The WACC approach captures the tax benefit of debt inside the discount rate via kd(1 − t). You project FCFF across the high-growth period (Years 1..N), compute stable terminal value TV_N at the end of Year N using consistent reinvestment (g / ROIC), and discount both back to today (t = 0) at WACC.',
          'Remember what that sum represents: it is the **Value of Operating Assets** (Enterprise Value of operating business). It does NOT yet include cash, non-operating cross-holdings, or subtract debt and options—that exact bridge is Chapter 16.',
        ],
        formula: 'Value of Operating Assets = Σ [FCFF_t / (1 + WACC)^t] + [TV_N / (1 + WACC)^N]',
        keyRule:
          'PV(FCFF) + PV(TV) gives Operating Asset Value—never divide it directly by shares!',
      },
      {
        id: 'ch15-l2',
        title: 'Adjusted Present Value (APV) & Sum of the Parts',
        summary:
          'APV separates operating asset value from financing side-effects—making it ideal when dollar debt levels change dramatically.',
        body: [
          'WACC assumes leverage stays relatively predictable as a percentage of market value. In a leveraged buyout (LBO) where dollar debt falls rapidly from 70% to 30% over 5 years, recomputing WACC every period is messy. Adjusted Present Value (APV) solves this cleanly: first value the firm as if 100% equity-financed (discounting FCFF at the unlevered cost of equity, ku), then ADD the PV of interest tax shields, and SUBTRACT expected bankruptcy/distress costs (Probability of Default × Distress Cost).',
          'For multi-business conglomerates whose divisions have wildly different margins, growth, and betas (e.g., an industrial equipment division plus a financing arm), value each segment separately with its own bottom-up WACC (Sum of the Parts) and deduct unallocated corporate overhead.',
        ],
        formula: 'APV = V_unlevered + PV(Interest Tax Shields) − P(Default) × Cost of Distress',
        keyRule:
          'Never ignore expected bankruptcy costs in APV—otherwise APV falsely tells you 99% debt is optimal!',
      },
    ],
    workedCase: {
      title: 'Computing Operating Assets Value and APV for a Levered Industrial Firm',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Ironworks Packaging (synthetic) has Unlevered Operating Value (discounted at ku = 9.0%) of $1,000m. It carries $300m of permanent debt at 6% interest (marginal tax rate = 25%). Estimated probability of default at this moderate leverage is 4%, and direct+indirect distress costs equal 25% of unlevered firm value ($250m).',
      table: {
        caption: 'APV Decomposition (Synthetic, $m)',
        headers: ['Component', 'Formula', 'Value ($m)'],
        rows: [
          ['Unlevered Firm Value (100% equity)', 'PV(FCFF at ku = 9.0%)', '$1,000.0m'],
          ['Plus: PV of Perpetual Tax Shield', 't × Debt = 0.25 × $300m', '+$75.0m'],
          ['Less: Expected Bankruptcy Cost', 'P(Default) × Distress Cost = 4% × $250m', '−$10.0m'],
          ['Levered Operating Value (APV)', '$1,000m + $75m − $10m', '$1,065.0m'],
        ],
      },
      steps: [
        {
          label: '1. Compute net financing value under APV',
          result: '+$65.0m net financing benefit ($75m tax shield − $10m expected distress)',
          interpretation: 'Moderate leverage adds +$65m to unlevered operating value ($1,000m -> $1,065m).',
        },
        {
          label: '2. Stress-test pushing debt to $750m (35% default risk)',
          formula: 'Tax Shield = 0.25 × $750m = $187.5m; Expected Distress = 35% × $250m = $87.5m (plus rising distress severity)',
          result: 'Marginal distress costs rapidly overtake linear tax shields',
          interpretation: 'APV exposes optimal leverage transparently instead of hiding it inside a single blended WACC.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch15-apv-and-firm-dcf',
        chapterNumber: 15,
        weekNumber: 9,
        conceptId: 'firm-wacc-vs-apv',
        conceptLabel: 'Firm valuation (WACC operating value & APV trade-off)',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Calculate APV & Catch the Missing Bankruptcy-Cost Trap',
        intro:
          'A private-equity team evaluates an LBO target (synthetic) with Unlevered Firm Value = $1,200m, proposed permanent Debt = $600m, Marginal Tax Rate = 25% (assuming full tax-shield deductibility: PV of tax shield = t × D). At 50% Debt/Value, estimated probability of default is 12% and distress costs equal 30% of unlevered firm value ($360m).',
        steps: [
          {
            id: 'ch15-s1',
            kind: 'numeric',
            prompt:
              'Calculate the Levered Firm Operating Value under APV (in $ millions), incorporating BOTH tax shields and expected bankruptcy costs.',
            unit: '$m',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter value in $ millions (e.g., 1306.8)',
            expectedValue: 1306.8,
            toleranceAbs: 1.5,
            diagnostics: [
              {
                id: 'omitted-bankruptcy-cost',
                matchValue: 1350,
                matchTolerance: 2,
                message: 'Diagnostic ($1,350m): You added the $150m tax shield (25% × $600m) but omitted expected bankruptcy costs (12% × $360m = $43.2m)!',
                hintToFix: 'Subtract expected distress cost: $1,200m + $150m − $43.2m = $1,306.8m.',
                misconceptionTag: 'apv-omitted-bankruptcy-costs',
              },
              {
                id: 'subtracted-full-distress-cost',
                matchValue: 990,
                matchTolerance: 5,
                message: 'Diagnostic ($990m): You subtracted the full $360m distress cost as if default were 100% certain instead of weighting by the 12% default probability.',
                hintToFix: 'Expected bankruptcy cost = 12% × $360m = $43.2m.',
                misconceptionTag: 'apv-unweighted-distress-cost',
              },
            ],
            workedSolution: {
              formula: 'APV = V_unlevered + (t × Debt) − [P(Default) × Distress Cost]',
              substitution: '$1,200m + (0.25 × $600m) − (0.12 × $360m) = $1,200m + $150m − $43.2m',
              result: '$1,306.8m',
              units: '$m',
              timing: 'Present value today (t = 0)',
              interpretation: 'Omitting bankruptcy costs makes every extra dollar of debt look like free money—the #1 APV error.',
            },
          },
          {
            id: 'ch15-s2',
            kind: 'choice',
            prompt:
              'Transfer (Sum of the Parts): A conglomerate earns $100m EBIT in Industrial Sensors (peer WACC 9.5%) and $100m EBIT in Regulated Water Utilities (peer WACC 6.5%), plus $25m/yr of unallocated headquarters overhead. What error occurs if you value both divisions together at a blended 8.0% WACC and ignore HQ overhead?',
            options: [
              {
                id: 'a',
                label: 'Overvalues the riskier Sensors unit, undervalues the safer Water unit, AND overstates total value by omitting the PV of headquarters overhead.',
              },
              {
                id: 'b',
                label: 'Zero error because the average of 9.5% and 6.5% is exactly 8.0%.',
              },
              {
                id: 'c',
                label: 'Headquarters overhead should be excluded because it is not tied to a single division.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Because present value is non-linear in WACC (and growth profiles differ), blending WACCs misprices both units—and unallocated corporate G&A is a real cash drain whose PV must be subtracted.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Discounting is non-linear: a lower WACC inflates a long-duration utility far more than a higher WACC shrinks a cyclical division, and cash flows/growth differ.',
                misconceptionTag: 'blended-wacc-conglomerate-fallacy',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Corporate G&A pays real salaries, audits, and leases; ignoring it overstates conglomerate value.',
                misconceptionTag: 'omitted-corporate-overhead-sotp',
              },
            },
            workedSolution: {
              explanation:
                'Value each distinct segment with its own bottom-up WACC and growth trajectory, sum the parts, and subtract the present value of after-tax unallocated corporate expenses.',
              keyTakeaway:
                'Never leave corporate overhead out of a Sum-of-the-Parts valuation.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'firm-wacc-vs-apv',
      conceptLabel: 'Firm valuation (WACC operating value & APV trade-off)',
      prompt:
        'When is Adjusted Present Value (APV) cleaner than WACC, and what error breaks almost every textbook APV?',
      idealAnswer:
        'APV is cleaner when dollar debt levels shift rapidly (LBOs, deleveraging, distress). The classic error is adding PV(tax shields) while forgetting to subtract expected bankruptcy/distress costs.',
      misconceptionWatch:
        'Forgetting expected distress costs in APV, or dividing Operating Assets Value directly by share count without doing the Chapter 16 equity bridge.',
    },
  },

  // =========================================================================
  // CHAPTER 16 (Week 9 — Close)
  // =========================================================================
  {
    chapterNumber: 16,
    decisionQuestion:
      'How do I bridge Operating Assets Value to Intrinsic Equity Value per Share—handling cash, cross-holdings, debt, minority interest, and employee stock options without double-counting?',
    learningObjectives: [
      'Execute the exact bridge: Operating Assets + Cash + Cross-Holdings − Debt (incl. leases) − Minority Interest − Employee Options Value = Common Equity Value.',
      'Catch and fix double-counting errors (such as including interest income inside EBIT while also adding Cash, or subtracting option value AND dividing by treasury-stock diluted shares).',
      'Explain why employee stock options should be valued with option pricing and subtracted from equity before dividing by basic/RSU-adjusted shares.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 16: Estimating Equity Value per Share',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 481 (~34 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 12 & Session 13 (SBC)',
        detail: 'Cash, cross-holdings, minority interest, debt, and stock-based compensation.',
        url: 'https://youtu.be/JOJWcEs0uWw',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcasts #10 & #11 (Optional)',
        detail: 'Dealing with employee options (#10) and EV, firm value, and equity value (#11).',
        url: 'https://youtu.be/-sGw4oLPTsM',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Equity Bridge & Double-Count Diagnostics',
        detail: 'Original per-share bridge calculation, double-count error diagnosis, and tech/fintech SBC transfer.',
      },
    ],
    lessons: [
      {
        id: 'ch16-l1',
        title: 'The Operating-Assets-to-Equity-per-Share Bridge',
        summary:
          'Half the errors in buy-side target prices happen AFTER the DCF ends—right inside the last six lines of the equity bridge.',
        body: [
          'Once you compute Operating Assets Value = PV(FCFF) + PV(Terminal Value), you must add non-operating assets and subtract non-common-equity claims cleanly:',
          '1. **+ Cash & Marketable Securities**: Cash was excluded from Non-Cash WC and interest income was excluded from EBIT, so add market value of cash once here. (Watch for trapped foreign cash or restricted cash.)',
          '2. **+ Cross-Holdings (Minority Stakes <50%)**: Equity-method investments are excluded from consolidated EBIT, so add their estimated MARKET value (not book carrying value!).',
          '3. **− Market Value of Debt (incl. Lease Liabilities)**: Subtract all interest-bearing debt and capitalized leases.',
          '4. **− Minority Interest (Market Value)**: Because consolidated EBIT included 100% of >50%-owned subsidiaries, subtract the market value of the slice owned by outside minority holders.',
          '5. **− Value of Employee Stock Options**: Subtract the option-pricing value of existing vested/unvested options, then divide by **actual common shares + RSUs** (NOT option-diluted shares—that double-counts options!).',
        ],
        formula: 'Value / Share = (Operating Assets + Cash + Cross-Holdings − Debt − Minority Interest − Employee Options) / Common Shares (incl. RSUs)',
        keyRule:
          'Every asset’s cash flow appears EITHER inside FCFF OR as a one-time balance-sheet line in the bridge—NEVER both, and NEVER neither.',
      },
      {
        id: 'ch16-l2',
        title: 'Stock-Based Compensation (SBC): Past Grants vs. Future Grants',
        summary:
          'Treating SBC as a "non-cash add-back" pretends paying engineers in equity is free—a massive overvaluation trap in tech and fintech.',
        body: [
          'Damodaran splits stock-based compensation cleanly into two buckets: (1) **Past grants already outstanding** (unexercised options and unvested RSUs) are handled in the Week 9 equity bridge—subtract option value from total equity and include unvested RSUs in the share count; (2) **Future grants** are a real ongoing operating expense—DO NOT add SBC back to EBIT or FCFF!',
          'If you add SBC back to FCFF (inflating cash flows) AND fail to dilute future share count, you pretend employees work for free forever. Keeping SBC inside operating expenses automatically values future dilution accurately.',
        ],
        keyRule:
          'Never add back Stock-Based Compensation to FCFF unless you explicitly forecast future share-count dilution every single year.',
      },
    ],
    workedCase: {
      title: 'Full Operating-Assets-to-Equity-per-Share Bridge',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A US instrumentation business (synthetic) has PV(Explicit FCFF) + PV(Terminal Value) = $3,100m. Balance sheet & footnotes show: Cash = $260m, 20% non-consolidated JV stake (book $30m, fair market value $55m), Market Value of Debt + Leases = $620m, Minority Interest (fair value) = $45m, Employee Options (option-pricing value) = $50m. Basic shares + RSUs = 50.0m (treasury-stock diluted shares = 52.5m).',
      table: {
        caption: 'Clean Per-Share Bridge (Synthetic, $m)',
        headers: ['Bridge Line', 'Amount ($m)', 'Rule Applied'],
        rows: [
          ['Value of Operating Assets', '3,100.0', 'PV(FCFF) + PV(TV) — excludes cash & JV income'],
          ['Plus: Cash & Marketable Securities', '+260.0', 'Added once at market value'],
          ['Plus: Cross-Holdings (20% JV)', '+55.0', 'Market value ($55m), NOT $30m book value'],
          ['Less: Market Value of Debt + Leases', '(620.0)', 'Includes capitalized operating leases'],
          ['Less: Minority Interest (Market Value)', '(45.0)', 'Removes non-parent share of consolidated sub'],
          ['Total Equity Value', '2,750.0', 'All equity claims'],
          ['Less: Value of Employee Options', '(50.0)', 'Option-pricing value of existing options'],
          ['Common Equity Value', '2,700.0', 'Value attributable to common + RSUs'],
          ['Divide by Common Shares + RSUs', '50.0m', 'NOT 52.5m diluted (would double-count options!)'],
          ['Intrinsic Value per Share', '$54.00', '$2,700.0m / 50.0m'],
        ],
      },
      steps: [
        {
          label: '1. Execute the six-line equity bridge cleanly',
          formula: '($3,100m + $260m + $55m − $620m − $45m − $50m) / 50.0m shares',
          result: '$54.00 / share',
          interpretation: 'Each non-operating asset and senior/option claim enters exactly once at fair market value.',
        },
        {
          label: '2. Audit the employee-option double-count trap',
          result: 'Dividing $2,700m by 52.5m option-diluted shares gives $51.43/sh (−$2.57/sh error!)',
          interpretation: 'Subtracting $50m option value AND dividing by treasury-stock option-diluted shares penalizes equity holders twice for the exact same options.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch16-equity-bridge-doublecount',
        chapterNumber: 16,
        weekNumber: 9,
        conceptId: 'bridge-operating-to-equity-per-share',
        conceptLabel: 'Operating-assets-to-equity bridge & double-count diagnosis',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Complete the Equity-per-Share Bridge & Catch a Double Count',
        intro:
          'You finished your FCFF model for Keystone Controls (synthetic): Operating Assets Value = $2,400m. Footnotes show: Cash & Marketable Securities = $200m, Fair Value of a 15% Minority Cross-Holding = $60m (excluded from EBIT), Market Value of Debt (incl. leases) = $500m, Fair Value of Minority Interest = $40m, Option-Pricing Value of Existing Employee Options = $40m. Actual common shares (incl. unvested RSUs) = 40.0m; treasury-stock diluted share count (which already adds option shares) = 42.0m.',
        contextTable: {
          caption: 'Keystone Controls — Bridge Inputs (Synthetic)',
          headers: ['Item', 'Amount'],
          rows: [
            ['Operating Assets Value (PV FCFF + PV TV)', '$2,400m'],
            ['Cash & Marketable Securities', '$200m'],
            ['Non-Operating Cross-Holding (15% stake, FV)', '$60m'],
            ['Market Value of Debt (incl. leases)', '$500m'],
            ['Minority Interest (FV)', '$40m'],
            ['Employee Options (Option-Pricing Value)', '$40m'],
            ['Common Shares + RSUs / Diluted Shares', '40.0m / 42.0m'],
          ],
        },
        steps: [
          {
            id: 'ch16-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Calculate Keystone Controls’ Intrinsic Value per Share (in $/share) without double-counting employee options.',
            unit: '$/share',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter $/share (e.g., 52.00)',
            expectedValue: 52.0,
            toleranceAbs: 0.15,
            diagnostics: [
              {
                id: 'double-counted-options',
                matchValue: 49.52,
                matchTolerance: 0.2,
                message: 'Diagnostic ($49.52/sh): You DOUBLE-COUNTED employee options! You subtracted the $40m option value AND divided by the 42.0m option-diluted share count.',
                hintToFix: 'When you subtract option value ($40m) in the numerator, divide by actual common shares + RSUs (40.0m): $2,080m / 40.0m = $52.00/sh.',
                misconceptionTag: 'bridge-double-counted-options',
              },
              {
                id: 'forgot-minority-interest',
                matchValue: 53.0,
                matchTolerance: 0.2,
                message: 'Diagnostic ($53.00/sh): You forgot to subtract the $40m Minority Interest claim.',
                hintToFix: 'Consolidated EBIT includes 100% of partially owned subsidiaries, so subtract Minority Interest ($40m).',
                misconceptionTag: 'bridge-omitted-minority-interest',
              },
              {
                id: 'subtracted-cash-instead-of-adding',
                matchValue: 42.0,
                matchTolerance: 0.3,
                message: 'Diagnostic ($42.00/sh): You subtracted Cash ($200m) instead of adding it to Operating Assets.',
                hintToFix: 'Cash belongs to shareholders—ADD +$200m to Operating Assets.',
                misconceptionTag: 'bridge-cash-sign-error',
              },
            ],
            workedSolution: {
              formula: 'Value/sh = (Operating Assets + Cash + Cross-Holdings − Debt − Minority Interest − Options) / Common Shares',
              substitution: '($2,400m + $200m + $60m − $500m − $40m − $40m) / 40.0m = $2,080m / 40.0m',
              result: '$52.00 / share',
              units: '$/share',
              timing: 'Present value today (t = 0)',
              interpretation: 'Every claim is counted exactly once: cash & cross-holdings added, debt/minority/options subtracted, and common+RSU shares in the denominator.',
            },
          },
          {
            id: 'ch16-s2',
            kind: 'choice',
            prompt:
              'Step 2 (Double-Count Catch): Another analyst includes $10m of cash interest income inside EBIT(1 − t) in the DCF AND ALSO adds the $200m cash balance at the end of the bridge. What error did they commit?',
            options: [
              { id: 'a', label: 'They DOUBLE-COUNTED cash—once inside discounted operating cash flows and a second time on the balance sheet.' },
              { id: 'b', label: 'No error—interest income is real cash so it belongs in both places.' },
              { id: 'c', label: 'They undercounted cash because interest income is taxed.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Cash must be excluded from operating income (EBIT) so that adding the $200m cash balance at the end counts cash exactly once.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'The $200m cash balance ALREADY equals the present value of future risk-free interest earned on that cash. Adding both counts the same asset twice.',
                misconceptionTag: 'bridge-double-counted-cash',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Including interest income in EBIT AND adding $200m cash at the end overstates value by double-counting cash.',
                misconceptionTag: 'bridge-double-counted-cash',
              },
            },
            workedSolution: {
              explanation:
                'Adding $200m of cash to operating assets already captures the present value of every future dollar of interest that cash earns. Including interest income inside EBIT double-counts cash.',
              keyTakeaway:
                'Keep EBIT strictly operating (exclude interest income and equity-method JV income) so the end-of-model bridge adds cash and cross-holdings cleanly once.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'bridge-operating-to-equity-per-share',
      conceptLabel: 'Operating-assets-to-equity bridge & double-count diagnosis',
      prompt:
        'List the exact signs (+ or −) on Cash, Cross-Holdings, Debt, Minority Interest, and Employee Options when bridging Operating Assets to Common Equity Value—and name the #1 option double-counting trap.',
      idealAnswer:
        '+ Cash, + Cross-Holdings (market value), − Market Value of Debt (incl. leases), − Minority Interest (market value), − Employee Options Value. Trap: subtracting option value from the numerator AND dividing by treasury-stock diluted shares that already include options.',
      misconceptionWatch:
        'Using book value for cross-holdings/minority interest, or adding back future SBC to FCFF without modeling dilution.',
    },
  },
];
