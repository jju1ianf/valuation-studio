import type { ChapterContent } from '../types';

/**
 * Phase 3: Cash Flows (Weeks 5, 6, 7)
 * Chapters 9 (Close), 10 (Close), 11 (Close), 12 (Close — Quality Benchmark), 13 (Normal).
 * All explanations, worked cases and exercises are original app-authored content organized
 * under verified 4th-edition chapter titles/opening pages and NYU Stern Spring 2025 outlines.
 */
export const CHAPTERS_PHASE_3: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 9 (Week 5 — Close)
  // =========================================================================
  {
    chapterNumber: 9,
    decisionQuestion:
      'How do I turn reported accounting operating income into clean, current, economically consistent earnings before touching cash flow?',
    learningObjectives: [
      'Update stale annual filings with trailing twelve-month (LTM) figures so base earnings reflect current operating run-rate.',
      'Reclassify multi-year R&D expenses into capitalized intangible assets and compute the resulting EBIT and invested-capital adjustments.',
      'Recognize lease debt adjustments and distinguish recurring operating income from one-time non-operating gains or restructuring noise.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 9: Measuring Earnings',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 241 (~28 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 8 & Session 9',
        detail: 'Session 8 (updating earnings) and Session 9 (capitalizing R&D, normalizing earnings, tax rates).',
        url: 'https://youtu.be/EOwEdlva1Rc',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcast #8 (Optional)',
        detail: 'Estimating accounting returns (ROE, ROIC) cleanly after operating adjustments.',
        url: 'https://youtu.be/An2SduBDYQE',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Lessons & Synthetic Cases',
        detail: 'Original explanations, worked adjustments, and practice problems built for buy-side workflow.',
      },
    ],
    lessons: [
      {
        id: 'ch9-l1',
        title: 'Why Reported GAAP Operating Income Distorts Cash-Flow Capacity',
        summary:
          'Accounting rules prioritize conservatism and comparability, not valuation consistency.',
        body: [
          'When you value an operating business, base-year EBIT sets the launchpad for every forecast year that follows. Using an unadjusted 10-K number from nine months ago—or accepting accounting classifications blindly—bakes measurement error into the entire DCF.',
          'Three cleanups matter most before you compute FCFF: (1) updating to Trailing Twelve Months (LTM = Last 10-K + Current YTD 10-Q − Prior-Year YTD 10-Q), (2) normalizing cyclical or one-time distortions without smoothing away real recurring costs, and (3) reclassifying financing expenses (leases) and capital expenditures misclassified as operating expenses (R&D).',
        ],
        formula: 'LTM EBIT = FY_last + YTD_current − YTD_prior',
        keyRule:
          'Never strip out "non-recurring" restructuring or legal costs that show up every two years; recurring cash outflows belong inside normalized operating income.',
        accountingMechanic:
          'Under ASC 842 / IFRS 16, operating leases already sit on the balance sheet as right-of-use assets and lease liabilities, but GAAP still blends lease interest inside rent expense on the income statement—understating reported EBIT relative to debt-financed peers.',
      },
      {
        id: 'ch9-l2',
        title: 'Capitalizing R&D: The Consistent Treatment of Intangible Investment',
        summary:
          'Expensing multi-year R&D depresses current operating income and understates invested capital simultaneously.',
        body: [
          'Accountants expense R&D immediately because its payoff is uncertain. Economically, however, R&D for a pharmaceutical, semiconductor, or industrial controls firm is capital expenditure aimed at generating multi-year future cash flows.',
          'To fix the mismatch: choose an amortizable life (typically 3–5 years for software/industrial tech, up to 10 years for pharma), amortize historical R&D spending straight-line to compute current-year R&D amortization, and add back (Current R&D − R&D Amortization) to EBIT. Because you also add the same net amount to Net CapEx, base FCFF is unchanged—but operating margin, invested capital, and ROIC become economically truthful!',
        ],
        formula: 'Adjusted EBIT = Reported EBIT + Current R&D − R&D Amortization',
        keyRule:
          'Capitalizing R&D raises EBIT and invested capital together; if R&D is growing, reported operating income understates true operating profit, while leaving base FCFF unchanged.',
        transferNote:
          'Fintech/Software transfer: When a payments infrastructure firm expenses core engineering wages (R&D) and customer acquisition costs (CAC) upfront, unadjusted ROIC looks artificially distorted (often negative early, then astronomically high later). Capitalizing platform R&D reveals whether unit economics actually beat cost of capital.',
      },
    ],
    workedCase: {
      title: 'Cleaning Up Base-Year EBIT for a Precision Instrumentation Firm',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Helios Sensors Inc. (synthetic) reports FY2026 GAAP EBIT of $160m. During FY2026 it spent $60m on R&D, recorded a one-time $14m plant-sale gain inside operating income, and has 4-year straight-line R&D amortization from prior years totaling $42m. Statutory tax rate is 25%.',
      table: {
        caption: 'Helios Sensors Inc. — Base-Year Earnings Cleanup (Synthetic, $m)',
        headers: ['Line Item', 'Amount ($m)', 'Direction', 'Valuation Rationale'],
        rows: [
          ['Reported FY2026 EBIT', '160.0', 'Start', 'From GAAP income statement'],
          ['Less: One-time plant-sale gain', '(14.0)', 'Subtract', 'Non-operating gain inflates recurring run-rate'],
          ['Plus: Current-year R&D expense', '+60.0', 'Add back', 'Reclassify multi-year R&D as CapEx'],
          ['Less: R&D amortization (prior cohorts)', '(42.0)', 'Subtract', 'Economic depreciation of capitalized R&D asset'],
          ['Adjusted Pre-Tax EBIT', '164.0', 'Result', 'Clean operating earnings before financing'],
        ],
      },
      steps: [
        {
          label: '1. Remove non-operating gain',
          formula: 'Operating EBIT = Reported EBIT − Non-Operating Gain',
          substitution: '$160.0m − $14.0m',
          result: '$146.0m',
          interpretation: 'A one-time real-estate sale cannot repeat in Years 1–N.',
        },
        {
          label: '2. Apply net R&D capitalization adjustment',
          formula: 'Net R&D Adj = Current R&D − R&D Amortization',
          substitution: '$60.0m − $42.0m = +$18.0m; Adjusted EBIT = $146.0m + $18.0m',
          result: '$164.0m',
          interpretation: 'Growing R&D means current spending exceeds amortization of past cohorts, raising economic EBIT by $18m.',
        },
        {
          label: '3. Tax effect on R&D capitalization',
          formula: 'After-Tax Operating Income = Adjusted EBIT × (1 − t) + (Tax Benefit on Expensed R&D)',
          substitution: 'Using effective tax consistency: $146m × (1 − 0.25) + $18m = $127.5m (or $164m × 0.75 = $123.0m before immediate-expensing tax shield)',
          result: '$123.0m (pre-shield) / $127.5m (with R&D tax shield)',
          interpretation: 'In practice, note whether you preserve the immediate cash tax deductibility of R&D (+$18m × 25% = +$4.5m tax benefit).',
        },
      ],
    },
    exercises: [
      {
        id: 'ch9-rd-ebit-calc',
        chapterNumber: 9,
        weekNumber: 5,
        conceptId: 'earnings-rd-capitalization',
        conceptLabel: 'R&D capitalization & EBIT normalization',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Adjust Reported EBIT for R&D and One-Time Items',
        intro:
          'Cobalt Controls (synthetic industrial firm) reports FY2026 EBIT of $210m. Included inside operating income is a $15m one-time litigation settlement expense (truly non-recurring patent dispute). Current-year R&D expense is $50m, and straight-line amortization of capitalized historical R&D is $32m.',
        steps: [
          {
            id: 'ch9-rd-s1',
            kind: 'numeric',
            prompt:
              'Calculate Adjusted Pre-Tax Operating Income (EBIT) in $ millions after normalizing the one-time settlement and capitalizing R&D.',
            unit: '$m',
            timingLabel: 'Base Year (FY2026)',
            inputConvention: 'Enter value in $ millions (e.g., 243)',
            expectedValue: 243,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'forgot-amort',
                matchValue: 275,
                matchTolerance: 2,
                message: 'You added back all $50m of current R&D without subtracting the $32m R&D amortization charge.',
                hintToFix: 'Net R&D adjustment = Current R&D ($50m) − R&D Amortization ($32m) = +$18m, not +$50m.',
                misconceptionTag: 'rd-omitted-amortization',
              },
              {
                id: 'wrong-litigation-sign',
                matchValue: 213,
                matchTolerance: 2,
                message: 'You subtracted the $15m one-time expense instead of adding it back.',
                hintToFix: 'A one-time expense depressed reported EBIT; removing it raises normalized EBIT (+$15m).',
                misconceptionTag: 'normalization-sign-error',
              },
              {
                id: 'skipped-rd',
                matchValue: 225,
                matchTolerance: 2,
                message: 'You normalized the $15m one-time settlement ($225m), but forgot the net R&D capitalization adjustment.',
                hintToFix: 'Add Current R&D ($50m) and subtract R&D Amortization ($32m) for +$18m.',
                misconceptionTag: 'rd-omitted-adjustment',
              },
            ],
            workedSolution: {
              formula: 'Adjusted EBIT = Reported EBIT + One-Time Expense + Current R&D − R&D Amortization',
              substitution: '$210m + $15m + $50m − $32m',
              result: '$243m',
              units: '$m',
              timing: 'Base Year (FY2026)',
              interpretation:
                'Removing the non-recurring $15m hit and treating net R&D (+$18m) as capital investment lifts true operating earnings from $210m to $243m.',
            },
          },
        ],
      },
      {
        id: 'ch9-diag-ltm',
        chapterNumber: 9,
        weekNumber: 5,
        conceptId: 'earnings-ltm-update',
        conceptLabel: 'LTM earnings update & normalization judgment',
        role: 'diagnosis',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Diagnose a Stale-Filing & "Adjusted EBITDA" Error',
        intro:
          'A junior analyst values a specialty chemicals business in November 2026 using its FY2025 10-K EBIT ($140m) and adds back $12m of "plant restructuring charges" even though the company recorded restructuring charges of $9m–$14m in four of the last five years. Meanwhile, 9M 2026 EBIT is $135m vs. 9M 2025 EBIT of $105m.',
        steps: [
          {
            id: 'ch9-ltm-s1',
            kind: 'numeric',
            prompt:
              'First, compute the updated LTM EBIT (before any questionable restructuring add-back) in $ millions.',
            unit: '$m',
            timingLabel: 'LTM through Q3 2026',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 170,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'added-ytd-without-subtract',
                matchValue: 275,
                matchTolerance: 2,
                message: 'You added 9M 2026 ($135m) to FY2025 ($140m) without subtracting 9M 2025 ($105m), giving 21 months of earnings!',
                hintToFix: 'LTM = FY2025 ($140m) + 9M 2026 ($135m) − 9M 2025 ($105m).',
                misconceptionTag: 'ltm-double-counting-period',
              },
              {
                id: 'subtracted-reversed',
                matchValue: 110,
                matchTolerance: 2,
                message: 'You reversed the YTD difference (subtracted 2026 and added 2025).',
                hintToFix: 'Earnings grew from $105m to $135m (+$30m), so LTM must be higher than FY2025.',
                misconceptionTag: 'ltm-sign-reversal',
              },
            ],
            workedSolution: {
              formula: 'LTM EBIT = FY_last + YTD_current − YTD_prior',
              substitution: '$140m + $135m − $105m',
              result: '$170m',
              units: '$m',
              timing: 'Trailing 12 months ended Q3 2026',
              interpretation:
                'Updating to LTM captures the +$30m operating improvement already realized in 2026.',
            },
          },
          {
            id: 'ch9-ltm-s2',
            kind: 'choice',
            prompt:
              'Should you add back the $12m "plant restructuring charge" to LTM EBIT?',
            options: [
              { id: 'a', label: 'Yes — management labeled it non-recurring in the earnings release' },
              { id: 'b', label: 'No — charges recurring in 4 of 5 years are a normal cost of running this business' },
              { id: 'c', label: 'Yes, but only add back 50% of it as a compromise' },
            ],
            correctOptionId: 'b',
            optionDiagnostics: {
              a: {
                verdict: 'misconception',
                feedback: 'Management labels are not economic evidence. A charge appearing in 4 of 5 years is recurring cash drain.',
                misconceptionTag: 'accepting-serial-nonrecurring-addbacks',
              },
              b: {
                verdict: 'correct',
                feedback: 'Correct. Serial "one-time" restructuring charges in capital-intensive businesses are real recurring costs and must remain inside normalized EBIT.',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Arbitrary haircuts mask whether the outflow is truly recurring. Inspect multi-year history and leave recurring costs in.',
                misconceptionTag: 'arbitrary-normalization-haircut',
              },
            },
            workedSolution: {
              explanation:
                'Only genuinely non-recurring events (like a one-off natural disaster or single asset sale) should be stripped out. Serial restructuring is part of maintaining the asset base.',
              keyTakeaway:
                'Check 5 years of footnotes before trusting any management "adjusted" earnings add-back.',
            },
          },
        ],
      },
      {
        id: 'ch9-transfer-fintech',
        chapterNumber: 9,
        weekNumber: 5,
        conceptId: 'earnings-intangibles-transfer',
        conceptLabel: 'Intangible reinvestment transfer (fintech)',
        role: 'transfer',
        commuteEligible: false,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Transfer: Software Engineering Expense in a B2B Payments Firm',
        intro:
          'PayRail Systems (synthetic B2B payments processor) reports $40m EBIT on $300m revenue while expensing $75m of platform engineering R&D (3-year amortizable life; prior-cohort amortization is $55m). Explain to a PM why capitalizing R&D does NOT magically make the company worth more on its own, yet changes how you judge its growth quality.',
        steps: [
          {
            id: 'ch9-tr-s1',
            kind: 'judgment',
            prompt:
              'Write a concise 2–3 sentence explanation covering both (1) the net effect on base FCFF and (2) why the adjustment still changes your valuation of future growth.',
            minRationaleHint: 'Mention EBIT vs Net CapEx offset on base FCFF, and how ROIC / reinvestment rate change.',
            rubricCriteria: [
              'States that adding +$20m ($75m − $55m) to EBIT and +$20m to Net CapEx cancels out in base-year FCFF (ignoring small tax timing nuances).',
              'Explains that capitalizing R&D reveals true invested capital and ROIC (preventing distorted accounting returns).',
              'Connects true ROIC to valuing future growth (whether new engineering spend creates value above WACC).',
            ],
            modelRationale:
              'Capitalizing PayRail’s R&D adds +$20m ($75m − $55m) to EBIT and +$20m to Net CapEx, leaving base-year FCFF unchanged (aside from the cash tax shield of immediate expensing). It still matters critically because it reveals true operating margin (20% vs 13.3%) and true invested capital, letting us test whether incremental engineering spend earns a ROIC above WACC rather than misreading growth investment as operating weakness.',
            alternativeDefensibleAnswers: [
              'Also valid to note that if engineering R&D has a shorter economic life (e.g., 2 years due to competitive obsolescence), net adjustment shrinks and reveals lower true profitability.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'earnings-rd-capitalization',
      conceptLabel: 'R&D capitalization & EBIT normalization',
      prompt:
        'If a company spends $80m on R&D this year and its straight-line amortization of past R&D cohorts is $50m, how do Adjusted EBIT, Net CapEx, and Base FCFF change?',
      idealAnswer:
        'Adjusted EBIT rises by +$30m ($80m − $50m), Net CapEx rises by +$30m, so Base FCFF is unchanged (holding cash taxes constant), while operating margin and invested capital both increase.',
      misconceptionWatch:
        'Adding back full current R&D ($80m) without subtracting R&D amortization ($50m), or thinking capitalization boosts base FCFF.',
    },
  },

  // =========================================================================
  // CHAPTER 10 (Week 5 — Close)
  // =========================================================================
  {
    chapterNumber: 10,
    decisionQuestion:
      'How do I bridge clean operating earnings to Free Cash Flow to the Firm (FCFF) and Free Cash Flow to Equity (FCFE) without flipping working-capital signs or misplacing debt flows?',
    learningObjectives: [
      'Construct FCFF from EBIT(1 − t), Net CapEx (CapEx − D&A), and Change in Non-Cash Working Capital.',
      'Construct FCFE from Net Income, Net CapEx, Change in Non-Cash Working Capital, and Net Borrowing.',
      'Explain why an increase in non-cash working capital is a cash outflow and why cash & short-term debt are excluded from non-cash working capital.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 10: From Earnings To Cash Flows',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 269 (~26 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 9',
        detail: 'FCFF continued: tax rates, cap ex, working capital; free cash flow to equity.',
        url: 'https://youtu.be/EOwEdlva1Rc',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Cash-Flow Bridges & Synthetic Cases',
        detail: 'Original FCFF/FCFE bridge exercises, sign diagnostics, and negative-WC transfer case.',
      },
    ],
    lessons: [
      {
        id: 'ch10-l1',
        title: 'FCFF: Cash Flow Available to All Capital Providers',
        summary:
          'FCFF is pre-debt cash flow after taxes and after funding both fixed-asset and working-capital reinvestment.',
        body: [
          'Free Cash Flow to the Firm (FCFF) measures the cash generated by operating assets before any payments to debt holders or equity holders. Because it is pre-debt, you start with EBIT(1 − t)—never Net Income (unless you add back after-tax interest)—and you never include debt issuances, debt repayments, dividends, or buybacks.',
          'Net CapEx equals Capital Expenditures (including acquisitions and net capitalized R&D) minus Depreciation & Amortization. Non-Cash Working Capital equals (Current Assets excluding Cash & Marketable Securities) minus (Current Liabilities excluding Short-Term Debt and current portion of long-term debt).',
        ],
        formula: 'FCFF = EBIT(1 − t) − (CapEx − D&A) − ΔNon-Cash WC',
        keyRule:
          'An INCREASE in Non-Cash Working Capital (ΔNon-Cash WC > 0) ties up cash in receivables and inventory—it is a CASH OUTFLOW, so you SUBTRACT it.',
        accountingMechanic:
          'Why exclude cash from working capital? Because excess cash earns near risk-free returns and is added separately to operating asset value at the end. Why exclude short-term debt? Because debt is financing, not operating working capital—including it mixes financing flows into FCFF.',
      },
      {
        id: 'ch10-l2',
        title: 'FCFE: Where Interest and Net Borrowing Enter',
        summary:
          'FCFE measures the residual cash flow equity holders could withdraw after reinvesting and meeting net debt obligations.',
        body: [
          'Free Cash Flow to Equity starts from Net Income (which has already deducted interest expense and reflects the interest tax shield) or bridges directly from FCFF by subtracting after-tax interest and adding Net Borrowing (New Debt Issued − Debt Repaid).',
          'Notice the exact role of Net Borrowing: if a firm borrows $20m more than it repays to fund part of its CapEx, equity holders need to fund $20m less out of their own earnings—so +Net Borrowing INCREASES FCFE. Conversely, paying down net debt reduces FCFE.',
        ],
        formula: 'FCFE = Net Income − (CapEx − D&A) − ΔNon-Cash WC + (New Debt Issued − Debt Repaid)',
        keyRule:
          'Never put Net Borrowing into FCFF, and never forget Net Borrowing (or target debt-ratio funding δ) in FCFE.',
      },
    ],
    workedCase: {
      title: 'Reconstructing FCFF and FCFE from Reported Statements',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Boreal Packaging Corp. (synthetic) reports EBIT = $180m, Interest Expense = $20m, Effective/Marginal Tax Rate = 25%, Net Income = $120m, CapEx = $85m, D&A = $55m. Non-Cash Working Capital rose from $110m to $126m (+$16m). During the year Boreal issued $35m of new notes and repaid $25m of maturing debt (Net Borrowing = +$10m).',
      table: {
        caption: 'Boreal Packaging — Dual Cash-Flow Bridge (Synthetic, $m)',
        headers: ['Step', 'FCFF ($m)', 'FCFE ($m)', 'Sign Logic'],
        rows: [
          ['Starting Earnings', 'EBIT(1−t) = 135.0', 'Net Income = 120.0', 'Difference = Interest(1−t) = $15m'],
          ['Less: Net CapEx (CapEx − D&A)', '(30.0)', '(30.0)', '$85m − $55m = $30m cash reinvestment'],
          ['Less: ΔNon-Cash WC', '(16.0)', '(16.0)', 'WC rose $16m -> cash tied up (outflow)'],
          ['Plus: Net Borrowing', 'Excluded (pre-debt)', '+10.0', 'New debt $35m − repaid $25m = +$10m'],
          ['Resulting Free Cash Flow', '89.0', '84.0', 'Check: 89 − 15 + 10 = 84 ✓'],
        ],
      },
      steps: [
        {
          label: '1. Compute FCFF',
          formula: 'FCFF = EBIT(1 − t) − (CapEx − D&A) − ΔNon-Cash WC',
          substitution: '$180m(0.75) − ($85m − $55m) − $16m = $135m − $30m − $16m',
          result: '$89.0m',
          interpretation: 'Boreal reinvested $46m ($30m Net CapEx + $16m WC) out of $135m after-tax operating income (34.1% reinvestment rate).',
        },
        {
          label: '2. Compute FCFE & verify reconciliation',
          formula: 'FCFE = Net Income − Net CapEx − ΔNon-Cash WC + Net Borrowing',
          substitution: '$120m − $30m − $16m + $10m = $84.0m (Check: FCFF $89m − Int(1−t) $15m + Net Debt $10m = $84m)',
          result: '$84.0m',
          interpretation: 'The $5m gap between FCFF and FCFE equals after-tax interest ($15m) offset by +$10m of net new borrowing.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch10-fcff-fcfe-bridge',
        chapterNumber: 10,
        weekNumber: 5,
        conceptId: 'cashflow-fcff-fcfe-bridge',
        conceptLabel: 'FCFF & FCFE bridge, WC sign, and net borrowing',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Reconstruct FCFF and FCFE (Catch Sign & Debt Traps)',
        intro:
          'A traditional machinery supplier (synthetic) reports: EBIT = $200m, Tax Rate = 25%, Interest Expense = $24m, Net Income = $132m, CapEx = $92m, D&A = $60m. Receivables and Inventory grew by $22m while Accounts Payable grew by $8m (so Non-Cash WC increased by +$14m). The company issued $15m of new debt and repaid $25m of old debt (Net Borrowing = −$10m).',
        contextTable: {
          caption: 'Machinery Supplier — Base-Year Inputs (Synthetic, $m)',
          headers: ['Item', 'Amount ($m)'],
          rows: [
            ['EBIT', '200'],
            ['Tax Rate', '25%'],
            ['Interest Expense', '24'],
            ['Net Income', '132'],
            ['CapEx / D&A', '92 / 60'],
            ['ΔNon-Cash WC', '+14 (increase)'],
            ['New Debt Issued / Debt Repaid', '15 / 25 (Net = −10)'],
          ],
        },
        steps: [
          {
            id: 'ch10-s1',
            kind: 'numeric',
            prompt: 'Step 1: Calculate Free Cash Flow to the Firm (FCFF) in $ millions.',
            unit: '$m',
            timingLabel: 'Base Year',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 104,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'wc-sign-flipped',
                matchValue: 132,
                matchTolerance: 1,
                message: 'Diagnostic ($132m): You ADDED the +$14m increase in non-cash working capital instead of subtracting it.',
                hintToFix: 'When receivables/inventory rise faster than payables, cash leaves the bank account. Subtract +$14m.',
                misconceptionTag: 'wc-sign-inversion',
              },
              {
                id: 'included-net-borrowing-in-fcff',
                matchValue: 94,
                matchTolerance: 1,
                message: 'Diagnostic ($94m): You included the −$10m net debt repayment inside FCFF.',
                hintToFix: 'FCFF is pre-debt cash flow to ALL capital providers. Net borrowing belongs in FCFE, not FCFF.',
                misconceptionTag: 'debt-flow-in-fcff',
              },
              {
                id: 'forgot-da',
                matchValue: 44,
                matchTolerance: 1,
                message: 'You subtracted full CapEx ($92m) without adding back non-cash D&A ($60m).',
                hintToFix: 'Net CapEx = CapEx ($92m) − D&A ($60m) = $32m.',
                misconceptionTag: 'omitted-da-addback',
              },
            ],
            workedSolution: {
              formula: 'FCFF = EBIT(1 − t) − (CapEx − D&A) − ΔNon-Cash WC',
              substitution: '$200m(0.75) − ($92m − $60m) − $14m = $150m − $32m − $14m',
              result: '$104m',
              units: '$m',
              timing: 'Base Year',
              interpretation: 'After funding $32m net CapEx and $14m working-capital build, $104m is available to debt and equity holders.',
            },
          },
          {
            id: 'ch10-s2',
            kind: 'numeric',
            prompt: 'Step 2: Calculate Free Cash Flow to Equity (FCFE) in $ millions.',
            unit: '$m',
            timingLabel: 'Base Year',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 76,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'forgot-net-borrowing',
                matchValue: 86,
                matchTolerance: 1,
                message: 'Diagnostic ($86m): You omitted the −$10m net debt repayment from FCFE.',
                hintToFix: 'Repaying $25m while borrowing only $15m consumes $10m of equity cash flow: FCFE = $86m − $10m = $76m.',
                misconceptionTag: 'omitted-net-borrowing-fcfe',
              },
              {
                id: 'wrong-debt-sign',
                matchValue: 96,
                matchTolerance: 1,
                message: 'Diagnostic ($96m): You added +$10m instead of subtracting $10m net debt repayment.',
                hintToFix: 'Net Borrowing = New Debt ($15m) − Repaid ($25m) = −$10m, which reduces cash left for equity.',
                misconceptionTag: 'net-borrowing-sign-error',
              },
            ],
            workedSolution: {
              formula: 'FCFE = Net Income − (CapEx − D&A) − ΔNon-Cash WC + Net Borrowing',
              substitution: '$132m − $32m − $14m + ($15m − $25m) = $132m − $32m − $14m − $10m',
              result: '$76m',
              units: '$m',
              timing: 'Base Year',
              interpretation:
                'Check via FCFF: $104m − Interest(1−t) [$24m × 0.75 = $18m] − $10m net debt paydown = $76m. Reconciles to the penny.',
            },
          },
        ],
      },
      {
        id: 'ch10-transfer-negative-wc',
        chapterNumber: 10,
        weekNumber: 5,
        conceptId: 'cashflow-negative-wc-transfer',
        conceptLabel: 'Negative working capital dynamics (subscription/retail)',
        role: 'transfer',
        commuteEligible: false,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Transfer: Why Negative Non-Cash Working Capital Can Boost Cash Flow—and When It Reverses',
        intro:
          'A SaaS/fintech billing platform collects annual subscriptions upfront (Deferred Revenue = $120m, Receivables = $20m, Non-Cash WC = −$100m, or −25% of revenue). Revenue grows 20% this year, pushing Non-Cash WC from −$100m to −$120m (ΔNon-Cash WC = −$20m).',
        steps: [
          {
            id: 'ch10-negwc-s1',
            kind: 'choice',
            prompt:
              'What happens to FCFF this year from ΔNon-Cash WC = −$20m, and what is the major trap if you forecast −25% working capital forever into a slowdown?',
            options: [
              {
                id: 'a',
                label: 'It ADDS +$20m to FCFF while growing, but if revenue shrinks later, negative WC unwinds into a sudden cash outflow.',
              },
              {
                id: 'b',
                label: 'It SUBTRACTS $20m from FCFF because negative working capital always signals insolvency.',
              },
              {
                id: 'c',
                label: 'It adds +$20m permanently even when growth drops to zero.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Correct! Subtracting a negative ΔWC (−(−$20m) = +$20m) generates cash during expansion—but slows to $0 at zero growth and becomes a severe cash drain if revenue contracts.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Collecting customer cash before delivering service creates deferred revenue (a non-interest liability), which is a source of cash while growing, not an immediate outflow.',
                misconceptionTag: 'negative-wc-sign-confusion',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Working-capital cash inflows come from the CHANGE in WC (ΔWC), not its level. At 0% growth, ΔWC drops to $0.',
                misconceptionTag: 'wc-level-vs-change',
              },
            },
            workedSolution: {
              explanation:
                'Because FCFF subtracts ΔNon-Cash WC, a more-negative working capital balance produces a cash inflow (−(−$20m) = +$20m). However, analysts must test what happens when growth stalls (inflow vanishes) or reverses (customers stop renewing and deferred revenue unwinds).',
              keyTakeaway:
                'Negative working capital is a free float during growth, a zero contributor at stagnation, and a liquidity trap in decline.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'cashflow-fcff-fcfe-bridge',
      conceptLabel: 'FCFF & FCFE bridge, WC sign, and net borrowing',
      prompt:
        'Why do you subtract a positive ΔNon-Cash WC in both FCFF and FCFE, and how do you reconcile FCFF directly to FCFE?',
      idealAnswer:
        'A positive ΔNon-Cash WC means more cash is tied up in receivables/inventory than financed by payables (a cash outflow). Reconciliation: FCFE = FCFF − Interest × (1 − t) + Net Borrowing.',
      misconceptionWatch:
        'Adding ΔNon-Cash WC when WC increases, or placing Net Borrowing inside FCFF.',
    },
  },

  // =========================================================================
  // CHAPTER 11 (Week 6 — Close)
  // =========================================================================
  {
    chapterNumber: 11,
    decisionQuestion:
      'How do I estimate earnings growth from fundamentals (reinvestment × return on capital) instead of trusting backward-looking averages or optimistic sell-side targets?',
    learningObjectives: [
      'Contrast historical growth, analyst consensus estimates, and fundamental growth tied to reinvestment and returns.',
      'Calculate fundamental operating income growth (g = Reinvestment Rate × ROIC) and equity EPS growth (g = Retention Ratio × ROE).',
      'Decompose growth into new-investment growth versus efficiency growth from improving returns on existing capital.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 11: Estimating Growth',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 295 (~46 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 10 & Session 11 (growth part)',
        detail: 'Historical growth, analyst estimates, fundamental growth rates, efficiency growth.',
        url: 'https://youtu.be/BH66ZpTVTdg',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcast #8 (Optional)',
        detail: 'Estimating accounting returns (ROE, ROIC).',
        url: 'https://youtu.be/An2SduBDYQE',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Growth Diagnostics & Synthetic Cases',
        detail: 'Original growth-reinvestment consistency cases and efficiency-growth breakdown.',
      },
    ],
    lessons: [
      {
        id: 'ch11-l1',
        title: 'Why Fundamental Growth Beats Historical Averages and Sell-Side Consensus',
        summary:
          'Growth is not free; it is the arithmetic consequence of how much capital you reinvest and what return that capital earns.',
        body: [
          'Historical growth rates look backward, suffer from scaling effects (a $100m company growing 30% cannot easily grow 30% at $10bn), and change wildly depending on arithmetic vs. geometric averages. Analyst estimates often anchor to management guidance and lag turning points.',
          'Damodaran’s central discipline ties growth directly to reinvestment: for firm-level operating income, g_EBIT = Reinvestment Rate × ROIC. For equity-level earnings, g_EPS = Retention Ratio × ROE. If a pitch claims 12% operating growth while reinvesting only 30% of EBIT(1 − t), the model is implicitly assuming a 40% marginal ROIC—an assumption you must explicitly defend or reject!',
        ],
        formula: 'g_EBIT = Reinvestment Rate × ROIC   ⇒   Implied Reinvestment Rate = g_EBIT / ROIC',
        keyRule:
          'Every growth forecast implies a reinvestment requirement. Always check whether the implied ROIC on new capital is economically defensible.',
      },
      {
        id: 'ch11-l2',
        title: 'Efficiency Growth vs. Sustainable Reinvestment Growth',
        summary:
          'Margin expansion and asset-turn improvements can drive rapid near-term growth, but efficiency growth is strictly temporary.',
        body: [
          'What if a turnaround company has low reinvestment yet grows EBIT 18% next year? That comes from efficiency growth—lifting ROIC on EXISTING invested capital (for example, from 8% to 10% through cost cuts or pricing).',
          'The full fundamental equation adds an efficiency term: g = (Reinvestment Rate × ROIC_new) + [(ROIC_t − ROIC_{t-1}) / ROIC_{t-1}]. Crucially, efficiency growth fades to zero once margins and capital turns stabilize; it can NEVER be extrapolated into perpetuity.',
        ],
        formula: 'g_total = (Reinvestment Rate × ROIC_new) + (ROIC_t − ROIC_{t-1}) / ROIC_{t-1}',
        keyRule:
          'Treat efficiency growth as a finite 2–5 year bridge, never a perpetual growth engine.',
      },
    ],
    workedCase: {
      title: 'Stress-Testing an Analyst’s 12% Growth Forecast',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A sell-side note projects 12% annual EBIT(1 − t) growth for Apex Hydraulics (synthetic) over the next 5 years while also assuming a 40% reinvestment rate. Apex’s current ROIC is 15%, and the industrial sector median ROIC is 13%.',
      table: {
        caption: 'Apex Hydraulics — Implied ROIC Consistency Test (Synthetic)',
        headers: ['Check', 'Formula', 'Result', 'Buy-Side Verdict'],
        rows: [
          ['Implied ROIC at 12% g & 40% Reinv', 'g / Reinvestment Rate = 12% / 40%', '30.0%', 'Double current ROIC (15%) — unrealistic without major moat shift'],
          ['Required Reinv Rate at 12% g & 15% ROIC', 'g / ROIC = 12% / 15%', '80.0%', 'Cuts FCFF dramatically (only 20% of EBIT(1−t) left as FCFF)'],
          ['Fundamental Growth at 40% Reinv & 15% ROIC', '40% × 15%', '6.0%', 'Internally consistent growth without margin/ROIC surge'],
        ],
      },
      steps: [
        {
          label: '1. Compute the ROIC implied by the analyst’s twin assumptions',
          formula: 'Implied ROIC = g / Reinvestment Rate',
          substitution: '12% / 40%',
          result: '30.0%',
          interpretation: 'Assuming 12% growth with only 40% reinvestment secretly assumes marginal projects earn 30% ROIC—2x the company’s actual 15% return.',
        },
        {
          label: '2. Compute required reinvestment if ROIC stays at 15%',
          formula: 'Required Reinvestment Rate = g / ROIC',
          substitution: '12% / 15%',
          result: '80.0%',
          interpretation: 'To genuinely grow 12% at 15% ROIC, Apex must plow 80% of after-tax operating income back into CapEx and working capital.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch11-implied-reinvestment',
        chapterNumber: 11,
        weekNumber: 6,
        conceptId: 'growth-fundamental-reinvestment',
        conceptLabel: 'Fundamental growth & implied reinvestment rate',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Calculate Implied Reinvestment Rate & Check Return Credibility',
        intro:
          'A medical-device manufacturer (synthetic) expects EBIT(1 − t) of $150m next year. Management guides to 9% annual operating income growth over the next 5 years. Its sustainable return on new invested capital is 15%.',
        steps: [
          {
            id: 'ch11-s1',
            kind: 'numeric',
            prompt:
              'Step 1: What reinvestment rate (in %) is required to sustain 9% fundamental growth at a 15% ROIC?',
            unit: '%',
            timingLabel: 'High-growth period (annual)',
            inputConvention: 'Enter percentage (e.g., 60 or 60%)',
            expectedValue: 60,
            toleranceAbs: 0.5,
            acceptDecimalForPercent: true,
            diagnostics: [
              {
                id: 'inverted-ratio',
                matchValue: 166.7,
                matchTolerance: 2,
                message: 'Diagnostic (166.7%): You divided ROIC by growth (15% / 9%) instead of growth by ROIC.',
                hintToFix: 'Since g = Reinvestment Rate × ROIC, solve for Reinvestment Rate = g / ROIC = 9% / 15%.',
                misconceptionTag: 'reinvestment-formula-inverted',
              },
              {
                id: 'multiplied-instead',
                matchValue: 1.35,
                matchTolerance: 0.2,
                message: 'You multiplied 9% × 15% instead of dividing g by ROIC.',
                hintToFix: 'Reinvestment Rate = g / ROIC = 0.09 / 0.15 = 0.60 (60%).',
                misconceptionTag: 'reinvestment-multiplied',
              },
            ],
            workedSolution: {
              formula: 'Reinvestment Rate = g / ROIC',
              substitution: '9% / 15% = 0.60',
              result: '60.0%',
              units: '%',
              timing: 'Annual steady reinvestment rate',
              interpretation: 'Sixty cents of every after-tax operating dollar must be reinvested to deliver 9% growth at 15% ROIC.',
            },
          },
          {
            id: 'ch11-s2',
            kind: 'numeric',
            prompt:
              'Step 2: Using that 60% reinvestment rate on $150m of EBIT(1 − t), what is next year’s implied FCFF (in $m)?',
            unit: '$m',
            timingLabel: 'Year 1 forward',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 60,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'gave-reinvestment-not-fcff',
                matchValue: 90,
                matchTolerance: 1,
                message: 'Diagnostic ($90m): That is the Reinvestment amount ($150m × 60%), not Free Cash Flow!',
                hintToFix: 'FCFF = EBIT(1 − t) − Reinvestment = $150m − $90m = $60m.',
                misconceptionTag: 'confused-reinvestment-with-fcff',
              },
            ],
            workedSolution: {
              formula: 'FCFF = EBIT(1 − t) × (1 − Reinvestment Rate)',
              substitution: '$150m × (1 − 0.60) = $150m − $90m',
              result: '$60m',
              units: '$m',
              timing: 'Year 1 forward',
              interpretation: 'If a model projects 9% growth while claiming $110m of FCFF, it is silently assuming ROIC jumps above 33%.',
            },
          },
        ],
      },
      {
        id: 'ch11-diag-efficiency',
        chapterNumber: 11,
        weekNumber: 6,
        conceptId: 'growth-efficiency-vs-reinvestment',
        conceptLabel: 'Efficiency growth vs sustainable reinvestment growth',
        role: 'diagnosis',
        commuteEligible: false,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Error Diagnosis: Extrapolating Turnaround Efficiency Growth',
        intro:
          'A regional grocer lifts ROIC on existing stores from 8% to 10% in Year 1 via labor scheduling while reinvesting 25% of EBIT(1 − t) at a 10% marginal ROIC. Total Year 1 EBIT growth is 27.5% (2.5% from reinvestment + 25.0% from the ROIC jump 8%→10%). A pitch extrapolates 20% growth for 10 years.',
        steps: [
          {
            id: 'ch11-eff-s1',
            kind: 'choice',
            prompt: 'Why does the 10-year 20% growth projection break down economically?',
            options: [
              {
                id: 'a',
                label: 'Efficiency growth (ROIC 8% → 10%) cannot repeat indefinitely; once ROIC plateaus at 10%, growth collapses back to 25% × 10% = 2.5%.',
              },
              {
                id: 'b',
                label: 'Because historical growth is always more accurate than fundamental growth.',
              },
              {
                id: 'c',
                label: 'Because labor scheduling gains do not affect EBIT.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exactly right. Efficiency growth is a one-time step-up in returns on existing capital. Once ROIC stabilizes at 10%, only Reinvestment × ROIC (2.5%) persists.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Historical growth during a turnaround is precisely what fools investors into extrapolating temporary efficiency gains.',
                misconceptionTag: 'extrapolating-turnaround-history',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Cost savings genuinely lift EBIT and ROIC—the error is assuming they compound forever.',
                misconceptionTag: 'ignoring-efficiency-growth',
              },
            },
            workedSolution: {
              explanation:
                'Separate finite efficiency gains (ROIC rising from 8% to 10%) from ongoing reinvestment growth (Reinvestment Rate × ROIC = 2.5%). Extrapolating a turnaround year produces massive overvaluation.',
              keyTakeaway:
                'When a firm grows fast with little reinvestment, ask how much of that growth is finite efficiency improvement.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'growth-fundamental-reinvestment',
      conceptLabel: 'Fundamental growth & implied reinvestment rate',
      prompt:
        'A pitch forecasts 10% operating income growth and assumes a 25% reinvestment rate. What marginal ROIC is it implicitly assuming, and how should you challenge it?',
      idealAnswer:
        'Implied ROIC = g / Reinvestment Rate = 10% / 25% = 40%. Challenge it by comparing 40% against the company’s current ROIC, peer ROICs, and whether temporary efficiency gains are being mistaken for perpetual reinvestment returns.',
      misconceptionWatch:
        'Accepting growth and cash-flow reinvestment forecasts independently without checking g = Reinvestment Rate × ROIC.',
    },
  },

  // =========================================================================
  // CHAPTER 12 (Week 7 — Close — QUALITY BENCHMARK!)
  // =========================================================================
  {
    chapterNumber: 12,
    decisionQuestion:
      'How do I tie perpetual growth, reinvestment, and return on new capital together so terminal value never sneaks in "free growth" or violates macro limits?',
    learningObjectives: [
      'Derive stable-state terminal value by linking terminal FCFF to Reinvestment Rate = g / ROIC_stable.',
      'Diagnose the classic terminal-value error of raising perpetual growth g in the denominator without simultaneously raising reinvestment in the numerator.',
      'Prove and explain why growth adds zero value when sustainable ROIC equals WACC, and why perpetual growth must remain strictly below WACC and capped by the economy’s risk-free rate.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 12: Closure in Valuation: Estimating Terminal Value',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 341 (~22 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 11 (terminal value part)',
        detail: 'More on growth; terminal value; consistency checks on stable growth and reinvestment.',
        url: 'https://youtu.be/so6vCWKCiXE',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcast #9 (Optional)',
        detail: 'Checking terminal value for hidden growth and return inconsistencies.',
        url: 'https://youtu.be/JW-S4BVSZV0',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Benchmark Problem & Variant Generator',
        detail: 'Original multi-step terminal value exercise with $1,750m diagnostic, zero-spread transfer, and fresh variants.',
      },
    ],
    lessons: [
      {
        id: 'ch12-l1',
        title: 'The Terminal Value Consistency Law: No Free Growth in Perpetuity',
        summary:
          'Terminal value typically accounts for 60%–85% of a DCF—and almost every broken DCF hides its flaw right here.',
        body: [
          'In a stable-growth perpetuity, terminal value at the end of Year N (undiscounted to today) equals Next-Year FCFF divided by (WACC − g). The fatal shortcut analysts take in spreadsheets is treating next-year FCFF as fixed while toggling g up from 3% to 4% in a sensitivity table.',
          'Economically, raising perpetual growth from 3% to 4% forces the business to reinvest a larger share of its operating income every year forever: Reinvestment Rate = g / ROIC. Raising g simultaneously shrinks the numerator (FCFF falls) AND shrinks the denominator (WACC − g falls).',
          'Notice the exact economic result: raising perpetual growth ONLY increases terminal value if sustainable return on new invested capital (ROIC) exceeds WACC! If ROIC = WACC, the numerator drop and denominator drop cancel out identically—growth is value-neutral. If ROIC < WACC, higher perpetual growth actually DESTROYS value.',
        ],
        formula: 'TV(N) = [EBIT(N+1) × (1 − t) × (1 − g / ROIC)] / (WACC − g)   (valid only when g < WACC)',
        keyRule:
          'Never touch g in the denominator without recomputing Reinvestment Rate = g / ROIC in the numerator. And always cap g at or below the currency’s risk-free rate.',
      },
      {
        id: 'ch12-l2',
        title: 'Why Exit Multiples Hide Terminal Assumptions Instead of Eliminating Them',
        summary:
          'Slapping a 12x EV/EBITDA exit multiple on Year 5 turns an intrinsic valuation into a disguised relative valuation.',
        body: [
          'Many sell-side models avoid the Gordon Growth formula by applying today’s sector EV/EBITDA multiple to Year 5 EBITDA. That does not remove terminal assumptions—it simply hides an implicit combination of stable growth, WACC, and reinvestment inside a market pricing multiple that reflects current sentiment rather than steady-state maturity.',
          'Even if you inspect an exit multiple as a sanity check, always reverse-engineer the perpetual growth rate and ROIC it implies. And remember timing: TV_N is a terminal-date value at the end of Year N—you must still discount it back N periods at the high-growth WACC to bring it to today (t = 0).',
        ],
        formula: 'PV(TV) = TV_N / (1 + WACC)^N',
        keyRule:
          'Label terminal value explicitly as an end-of-Year-N (undiscounted) figure before discounting it back to today.',
      },
    ],
    workedCase: {
      title: 'Tracing a 100 bps Change in Perpetual Growth Through Terminal Value',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A mature industrial filtration firm (synthetic) expects $100m of after-tax operating income EBIT(1 − t) in its first stable year (Year N+1). Its sustainable ROIC on new capital is 12%, its WACC is 9%, and base perpetual growth is 3%. We compare g = 3% against g = 4.5%—all expressed as terminal-date values at end of Year N (no discount to today applied yet).',
      table: {
        caption: 'Terminal-Date Sensitivity with Consistent Reinvestment (Synthetic, $m)',
        headers: ['Metric (Terminal Date, Undiscounted)', 'g = 3.0%', 'g = 4.5%', 'ROIC = WACC (9%)'],
        rows: [
          ['First Stable Year EBIT(1 − t)', '$100.0m', '$100.0m', '$100.0m'],
          ['Reinvestment Rate (g / ROIC)', '25.0%', '37.5%', '33.3% / 50.0%'],
          ['Terminal-Year FCFF', '$75.0m', '$62.5m', '$66.7m / $50.0m'],
          ['Denominator (WACC − g)', '6.0%', '4.5%', '6.0% / 4.5%'],
          ['Terminal Value (End of Yr N)', '$1,250.0m', '$1,388.9m', '$1,111.1m (both)'],
        ],
      },
      steps: [
        {
          label: '1. Base case (g = 3%, ROIC = 12%, WACC = 9%)',
          formula: 'TV_N = [$100m × (1 − 3%/12%)] / (9% − 3%)',
          substitution: '$75.0m / 0.06',
          result: '$1,250.0m (terminal-date value)',
          interpretation: 'Reinvestment absorbs 25% of EBIT(1 − t), leaving $75m FCFF capitalized at 6%.',
        },
        {
          label: '2. Raise g to 4.5% (reinvestment adjusts simultaneously)',
          formula: 'TV_N = [$100m × (1 − 4.5%/12%)] / (9% − 4.5%)',
          substitution: '$62.5m / 0.045',
          result: '$1,388.9m (terminal-date value)',
          interpretation: 'Had you kept FCFF at $75m, you would have falsely inflated TV to $1,666.7m (+$278m phantom value!).',
        },
        {
          label: '3. Zero-spread check (ROIC = WACC = 9%)',
          formula: 'TV_N = EBIT(1 − t) / WACC',
          substitution: '$100m / 0.09',
          result: '$1,111.1m regardless of g',
          interpretation: 'With zero excess return spread, perpetual growth neither creates nor destroys value.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch12-tv-benchmark',
        chapterNumber: 12,
        weekNumber: 7,
        conceptId: 'tv-reinvestment-link',
        conceptLabel: 'Terminal growth, reinvestment & ROIC–WACC spread',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Week 7 Benchmark: Terminal Value, Reinvestment & Zero-Spread Transfer',
        intro:
          'A mature operating business (synthetic) expects $100m of after-tax operating income in its first stable year. Its sustainable return on new invested capital (ROIC) is 10%, its WACC is 8%, and its initial perpetual growth rate is 3%. All values below are terminal-date values at the end of the preceding year (no discount to today applied yet).',
        contextTable: {
          caption: 'Mature Business — Stable-State Parameters (Synthetic)',
          headers: ['Parameter', 'Base (3% g)', 'Higher Growth (4% g)', 'Transfer (ROIC = 8%)'],
          rows: [
            ['First Stable Year EBIT(1 − t)', '$100m', '$100m', '$100m'],
            ['Sustainable ROIC on New Capital', '10%', '10%', '8% (= WACC)'],
            ['WACC', '8%', '8%', '8%'],
            ['Perpetual Growth Rate (g)', '3%', '4%', '3% or 4%'],
            ['Valuation Date', 'End of Year N (undiscounted)', 'End of Year N (undiscounted)', 'End of Year N (undiscounted)'],
          ],
        },
        chartSpec: {
          title: 'Terminal-Date Value Comparison (End of Year N, Undiscounted)',
          unit: '$m',
          data: [
            { label: 'ROIC=8% (3% or 4% g)', value: 1250, displayValue: '$1,250m', note: 'Zero excess return spread' },
            { label: 'ROIC=10%, g=3%', value: 1400, displayValue: '$1,400m', note: '30% reinv -> $70m FCFF' },
            { label: 'ROIC=10%, g=4% (Correct)', value: 1500, displayValue: '$1,500m', note: '40% reinv -> $60m FCFF' },
            { label: 'Common Error (Old $70m FCFF)', value: 1750, displayValue: '$1,750m', note: 'Denominator changed, numerator frozen!' },
          ],
          textEquivalent:
            'Terminal-date values (end of Year N, undiscounted): ROIC=8% yields $1,250m under both 3% and 4% growth; ROIC=10% at 3% growth yields $1,400m; ROIC=10% at 4% growth yields $1,500m (whereas forgetting to raise reinvestment from 30% to 40% erroneously produces $1,750m).',
        },
        variantTemplateId: 'w7-terminal-reinvestment',
        steps: [
          {
            id: 'w7-s1-predict',
            kind: 'choice',
            prompt:
              'Step 1 (Predict before calculating): If you raise perpetual growth from 3% to 4% while ROIC stays 10%, what MUST change operationally in the first stable year?',
            options: [
              {
                id: 'a',
                label: 'Reinvestment must rise from 30% to 40% of after-tax operating income, reducing first-stable-year FCFF from $70m to $60m.',
              },
              {
                id: 'b',
                label: 'First-stable-year FCFF stays at $70m; only the capitalization denominator (WACC − g) shrinks from 5% to 4%.',
              },
              {
                id: 'c',
                label: 'WACC must fall to 7% to compensate for the higher growth rate.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Spot on. Because Reinvestment Rate = g / ROIC, moving g from 3% to 4% at 10% ROIC raises reinvestment from 30% ($30m) to 40% ($40m), cutting FCFF from $70m to $60m.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Watch out—holding FCFF fixed at $70m assumes "free growth" (infinite marginal ROIC on the extra 1% growth). Operational reinvestment must rise to g / ROIC = 40%.',
                misconceptionTag: 'tv-growth-without-reinvestment',
              },
              c: {
                verdict: 'misconception',
                feedback: 'WACC reflects operating risk and capital structure, not an automatic offset to perpetual growth.',
                misconceptionTag: 'tv-wacc-growth-confusion',
              },
            },
            workedSolution: {
              explanation:
                'Perpetual growth requires perpetual capital deployment. At 10% ROIC, 3% growth consumes 3%/10% = 30% of EBIT(1−t) ($30m), while 4% growth consumes 4%/10% = 40% ($40m).',
              keyTakeaway:
                'Raising g always reduces near-term terminal FCFF unless ROIC rises simultaneously.',
            },
          },
          {
            id: 'w7-s2-tv3',
            kind: 'numeric',
            prompt:
              'Step 2: At 3% perpetual growth (ROIC = 10%, WACC = 8%), what is the terminal-date value of operating assets at the end of the preceding year (undiscounted)?',
            unit: '$m',
            timingLabel: 'Terminal date (end of Year N, undiscounted to today)',
            inputConvention: 'Enter value in $ millions (e.g., 1400 or $1,400m)',
            expectedValue: 1400,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'omitted-reinvestment-3pct',
                matchValue: 2000,
                matchTolerance: 5,
                message: 'Diagnostic ($2,000m): You capitalized full $100m EBIT(1 − t) without subtracting the 30% ($30m) reinvestment needed to grow at 3%.',
                hintToFix: 'Reinvestment = 3% / 10% = 30% ($30m). Next-year FCFF = $70m. Divide $70m by (8% − 3%).',
                misconceptionTag: 'tv-omitted-reinvestment',
              },
            ],
            workedSolution: {
              formula: 'TV_N = [EBIT(1 − t) × (1 − g / ROIC)] / (WACC − g)',
              substitution: 'Reinvestment = 3% / 10% = 30% → FCFF = $100m × 0.70 = $70m → TV_N = $70m / (8% − 3%) = $70m / 0.05',
              result: '$1,400m',
              units: '$m',
              timing: 'Terminal date (end of Year N, undiscounted to today)',
              interpretation: 'At 3% growth, $30m is reinvested and $70m is paid out, valuing operating assets at $1,400m at the terminal date.',
            },
          },
          {
            id: 'w7-s3-tv4',
            kind: 'numeric',
            prompt:
              'Step 3: Now raise perpetual growth to 4% (ROIC still 10%, WACC still 8%). Calculate the new terminal-date value of operating assets (undiscounted).',
            unit: '$m',
            timingLabel: 'Terminal date (end of Year N, undiscounted to today)',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 1500,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'tv-1750-denominator-only',
                matchValue: 1750,
                matchTolerance: 3,
                message:
                  'Diagnostic ($1,750m): You changed the denominator to (8% − 4% = 4%) while keeping the old $70m cash flow from the 3% growth case! That sneaks in free growth.',
                hintToFix:
                  'Recompute the numerator first: at 4% growth and 10% ROIC, reinvestment rises to 4%/10% = 40%, so FCFF drops to $60m. Now divide $60m by (8% − 4%) and retry.',
                misconceptionTag: 'tv-growth-without-reinvestment',
              },
              {
                id: 'omitted-reinvestment-4pct',
                matchValue: 2500,
                matchTolerance: 5,
                message: 'Diagnostic ($2,500m): You divided full $100m EBIT(1 − t) by 4% without subtracting reinvestment.',
                hintToFix: 'Reinvestment = 4% / 10% = 40%, leaving $60m FCFF.',
                misconceptionTag: 'tv-omitted-reinvestment',
              },
            ],
            workedSolution: {
              formula: 'TV_N = [EBIT(1 − t) × (1 − g / ROIC)] / (WACC − g)',
              substitution: 'Reinvestment = 4% / 10% = 40% → FCFF = $100m × 0.60 = $60m → TV_N = $60m / (8% − 4%) = $60m / 0.04',
              result: '$1,500m',
              units: '$m',
              timing: 'Terminal date (end of Year N, undiscounted to today)',
              interpretation:
                'Raising growth adds +$100m ($1,400m → $1,500m)—far less than the phantom +$350m ($1,750m) implied if you forget to increase reinvestment—and it adds value ONLY because ROIC (10%) exceeds WACC (8%).',
            },
          },
          {
            id: 'w7-s4-transfer-predict',
            kind: 'choice',
            prompt:
              'Step 4 (Transfer prediction): Now drop sustainable ROIC from 10% to 8% (matching WACC = 8%). Before calculating, how will terminal value at 4% growth compare to terminal value at 3% growth?',
            options: [
              { id: 'a', label: 'Both 3% and 4% growth will produce the EXACT same terminal value ($1,250m).' },
              { id: 'b', label: '4% growth will still produce a higher terminal value because the denominator is smaller.' },
              { id: 'c', label: '4% growth will produce a lower terminal value because reinvestment rises to 50%.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! When ROIC = WACC, (1 − g/WACC) / (WACC − g) algebraically collapses to 1 / WACC. Growth cancels out completely.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'At ROIC = 8%, the drop in FCFF (from $62.5m at 3% g to $50m at 4% g) exactly offsets the smaller denominator (5% vs 4%).',
                misconceptionTag: 'tv-growth-creates-value-without-spread',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Growth only destroys value when ROIC < WACC. When ROIC = WACC, new capital earns zero NPV, leaving value unchanged.',
                misconceptionTag: 'tv-zero-spread-confusion',
              },
            },
            workedSolution: {
              explanation:
                'Check both: at 3% g, Reinv = 3/8 = 37.5%, FCFF = $62.5m, TV = $62.5m / 0.05 = $1,250m. At 4% g, Reinv = 4/8 = 50%, FCFF = $50m, TV = $50m / 0.04 = $1,250m. Both equal $100m / 8% = $1,250m.',
              keyTakeaway:
                'Growth is never intrinsically valuable; ONLY the spread (ROIC − WACC) makes growth worth paying for.',
            },
          },
          {
            id: 'w7-s5-transfer-calc',
            kind: 'numeric',
            prompt:
              'Step 5: Enter the terminal-date value of operating assets (end of Year N, undiscounted) when ROIC = 8% and WACC = 8% (under either 3% or 4% growth).',
            unit: '$m',
            timingLabel: 'Terminal date (end of Year N, undiscounted to today)',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 1250,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'kept-1400',
                matchValue: 1400,
                matchTolerance: 5,
                message: 'That was the ROIC = 10% terminal value. At ROIC = 8%, reinvestment is higher (37.5% at 3% g), cutting FCFF to $62.5m.',
                hintToFix: 'Calculate $62.5m / 0.05 (or simply $100m / 0.08).',
                misconceptionTag: 'tv-did-not-update-roic',
              },
            ],
            workedSolution: {
              formula: 'When ROIC = WACC: TV_N = EBIT(1 − t) / WACC',
              substitution: '$100m / 0.08 = $1,250m (confirmed: $62.5m / 0.05 = $1,250m and $50.0m / 0.04 = $1,250m)',
              result: '$1,250m',
              units: '$m',
              timing: 'Terminal date (end of Year N, undiscounted to today)',
              interpretation:
                'Every dollar reinvested at 8% when investors demand 8% has NPV = $0. To justify a terminal multiple above 1/WACC, you must defend a durable moat where ROIC > WACC.',
            },
          },
          {
            id: 'w7-s6-spread-explain',
            kind: 'judgment',
            prompt:
              'Step 6 (PM Pitch Check): In 2–3 sentences, explain to a portfolio manager the role of the (ROIC − WACC) spread in terminal value and what happens if ROIC falls BELOW WACC (say 6% vs 8% WACC).',
            minRationaleHint: 'Cover zero-spread neutrality, positive-spread value creation, and value-destructive growth when ROIC < WACC.',
            rubricCriteria: [
              'Explains that growth only adds value when sustainable ROIC exceeds WACC (positive excess return spread).',
              'States that at ROIC = WACC, higher reinvestment exactly offsets the lower denominator, leaving TV = EBIT(1−t)/WACC.',
              'Correctly identifies that if ROIC < WACC (6% < 8%), raising perpetual growth DESTROYS value because each reinvested dollar earns less than its cost of capital.',
            ],
            modelRationale:
              'Perpetual growth is a value multiplier, not an independent source of value: the sign of the (ROIC − WACC) spread decides whether growth helps or hurts. When ROIC = WACC, reinvestment earns zero NPV so terminal value stays flat at EBIT(1−t)/WACC regardless of growth. If ROIC falls to 6% against an 8% WACC, raising growth forces the firm to plow more cash into negative-NPV projects, actually lowering terminal value.',
            alternativeDefensibleAnswers: [
              'Checking numerically at ROIC = 6%, WACC = 8%: 3% g gives 50% reinv -> $50m/0.05 = $1,000m, whereas 4% g gives 66.7% reinv -> $33.3m/0.04 = $833m—proving growth destroys $167m of value.',
            ],
          },
        ],
      },
      {
        id: 'ch12-g-ge-wacc-diag',
        chapterNumber: 12,
        weekNumber: 7,
        conceptId: 'tv-growth-cap-wacc',
        conceptLabel: 'Terminal growth cap & g >= WACC failure',
        role: 'diagnosis',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Diagnose an Impossible Terminal Growth Rate',
        intro:
          'A valuation model for a high-growth USD software company uses a US 10-year risk-free rate of 4.2%, a stable WACC of 8.0%, and sets perpetual terminal growth g = 8.5% (or in a revised draft, g = 6.0%).',
        steps: [
          {
            id: 'ch12-cap-s1',
            kind: 'choice',
            prompt:
              'Why are BOTH g = 8.5% and g = 6.0% invalid perpetual terminal growth rates in this USD model?',
            options: [
              {
                id: 'a',
                label: 'g = 8.5% (>= WACC) breaks the perpetuity math completely (diverges/negative denominator), and g = 6.0% exceeds the 4.2% risk-free rate, implying the company eventually becomes larger than the entire economy.',
              },
              {
                id: 'b',
                label: 'Only g = 8.5% is invalid; g = 6.0% is fine because software grows faster than GDP.',
              },
              {
                id: 'c',
                label: 'Both are fine as long as the firm’s ROIC is above 20%.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Mathematically g must be strictly less than WACC; economically, a perpetual growth rate cannot exceed the nominal growth rate of the economy (proxied by the currency’s risk-free rate, 4.2%).',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Software can grow faster than GDP for 5–10 explicit years, not in perpetuity! Any firm growing 6% forever in a 4.2% nominal economy asymptotically consumes 100% of GDP.',
                misconceptionTag: 'perpetual-growth-above-rf',
              },
              c: {
                verdict: 'misconception',
                feedback: 'High ROIC does not repeal perpetuity mathematics (g < WACC) or macroeconomic gravity (g <= Rf).',
                misconceptionTag: 'ignoring-perpetuity-bounds',
              },
            },
            workedSolution: {
              explanation:
                'Two guardrails protect every DCF terminal value: (1) mathematical convergence requires g < WACC, and (2) economic realism caps g at or below the risk-free rate in the valuation currency.',
              keyTakeaway:
                'If a firm truly has a long runway of 6%+ growth, extend the explicit forecast period (e.g., to 10 years)—never inflate perpetual g above the risk-free rate.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'tv-reinvestment-link',
      conceptLabel: 'Terminal growth, reinvestment & ROIC–WACC spread',
      prompt:
        'Why does changing perpetual growth g from 3% to 4% in a DCF spreadsheet without updating terminal FCFF overstate value, and when does higher perpetual growth add zero value?',
      idealAnswer:
        'Holding FCFF fixed changes only the denominator (WACC − g) and ignores the extra reinvestment (g / ROIC) needed to sustain higher growth. Higher growth adds zero value whenever sustainable ROIC equals WACC.',
      misconceptionWatch:
        'Treating terminal FCFF as independent of perpetual growth g (the $1,750m error).',
    },
  },

  // =========================================================================
  // CHAPTER 13 (Week 7 — Normal)
  // =========================================================================
  {
    chapterNumber: 13,
    decisionQuestion:
      'How do I translate a business narrative into concrete DCF inputs—and test whether my story is possible, plausible, and probable?',
    learningObjectives: [
      'Map specific qualitative claims in a business story directly to revenue growth, target operating margin, sales-to-capital ratio, and risk inputs.',
      'Apply Damodaran’s 3P test (Possible, Plausible, Probable) to audit management pitches and your own assumptions.',
      'Specify an observable disconfirming event that would force you to revise your company story and valuation.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 13: Narrative and Numbers: Story to Value',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 363 (~24 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 13 & Session 14',
        detail: 'Stories and numbers: steps, tying story to inputs, story breaks/changes/shifts.',
        url: 'https://youtu.be/WEgelyAqeeA',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Narrative-to-Numbers Exercises',
        detail: 'Original mapping exercise and company-model thesis disconfirmation check.',
      },
    ],
    lessons: [
      {
        id: 'ch13-l1',
        title: 'Every Valuation Is a Bridge Between Story and Numbers',
        summary:
          'Numbers without a story become spreadsheet illusions; stories without numbers become fairy tales.',
        body: [
          'Good buy-side analysts refuse both extremes: the pure storyteller who ignores market size and reinvestment math, and the pure modeler who drags Excel formulas across ten columns without knowing how the business wins customers.',
          'Damodaran’s five-step narrative discipline forces coherence: (1) craft a concrete business story, (2) run the 3P test—Possible (does not break arithmetic/TAM), Plausible (precedent exists), Probable (realistic odds), (3) map each narrative pillar to one specific DCF input (growth, margin, sales-to-capital, risk), (4) keep the feedback loop open so absurd numbers force story revision, and (5) name the exact operational KPIs that would break, change, or shift your story.',
        ],
        keyRule:
          'Never hold two contradictory story pillars at once—for example, claiming rapid market-share capture via aggressive price cuts WHILE projecting immediate operating-margin expansion.',
      },
    ],
    workedCase: {
      title: 'Auditing a Contradictory "Hyper-Growth + Margin Expansion" Story',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A regional diagnostics lab chain (synthetic) pitches a 10-year story: "We will double market share by undercutting national labs on price by 15%, open 40 new clinics per year, and expand operating margins from 11% to 22% with minimal CapEx."',
      table: {
        caption: '3P & Input-Mapping Audit (Synthetic)',
        headers: ['Story Claim', 'Mapped DCF Input', 'Internal Contradiction / 3P Flag'],
        rows: [
          ['Undercut national labs by 15% on price', 'Revenue growth ↑, Operating Margin ↓', 'Price-led share gains compress margin—contradicts 11% → 22% target margin'],
          ['Open 40 new physical clinics / year', 'Sales-to-Capital Ratio ↓ (higher CapEx)', 'Physical clinic rollout requires heavy CapEx/leases—contradicts "minimal CapEx"'],
          ['Reach 22% operating margin in regional labs', 'Target Operating Margin = 22%', 'Fails Plausible check if scaled national leaders only earn 16%–18%'],
        ],
      },
      steps: [
        {
          label: '1. Resolve the narrative contradiction',
          result: 'Choose ONE coherent strategy: either price-led volume (12%–14% margin, heavier CapEx) OR specialty test mix shift (higher margin, slower volume growth).',
          interpretation: 'Forcing each narrative claim onto a specific model input catches wishful thinking before you ever compute a share price.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch13-story-to-input',
        chapterNumber: 13,
        weekNumber: 7,
        conceptId: 'narrative-to-numbers',
        conceptLabel: 'Translating business narrative to DCF inputs & disconfirmation',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Translate a Business Claim into Inputs & Name the Disconfirming Evidence',
        intro:
          'Apply Ch 13 directly to your running model (or our synthetic industrial firm, Northstar Controls): Claim — "Northstar is shifting from one-off valve hardware to recurring aftermarket service contracts (rising from 28% to 35% of sales), lifting operating margin from 16.7% to 18.0% with modest reinvestment."',
        steps: [
          {
            id: 'ch13-s1',
            kind: 'choice',
            prompt:
              'Which pair of DCF inputs should directly reflect a genuine recurring aftermarket mix shift—and which assumption would contradict it?',
            options: [
              {
                id: 'a',
                label: 'Target operating margin rises modestly & sales-to-capital improves slightly (service uses less plant CapEx); contradicting it would be assuming 25% hardware price cuts at the same time.',
              },
              {
                id: 'b',
                label: 'Lower the risk-free rate to 2% and raise perpetual growth above GDP.',
              },
              {
                id: 'c',
                label: 'Keep margins flat and double the terminal exit multiple.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Right on target. Service mix directly drives target operating margin and capital intensity (sales-to-capital), while staying within macro bounds.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'A company-specific mix shift never changes the sovereign risk-free rate or perpetual economy growth.',
                misconceptionTag: 'company-story-mapped-to-macro-input',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Changing an exit multiple instead of operating inputs hides the story instead of testing it.',
                misconceptionTag: 'story-hidden-in-exit-multiple',
              },
            },
            workedSolution: {
              explanation:
                'Every business story lever maps to cash flows, growth, reinvestment efficiency, or company-specific risk—never to sovereign risk-free rates or arbitrary multiples.',
              keyTakeaway:
                'Tie each qualitative claim to a specific numeric input and pre-commit to what observable KPI would falsify it.',
            },
          },
          {
            id: 'ch13-s2',
            kind: 'judgment',
            prompt:
              'Name ONE concrete, observable data point over the next 2–4 quarters that would force you to revise your company story (and state which DCF input you would cut).',
            minRationaleHint: 'Give a specific measurable KPI threshold (e.g., attach rate, retention, gross margin, backlog) and the exact DCF input you would lower.',
            rubricCriteria: [
              'Names an observable, falsifiable operating metric (not "the stock goes down").',
              'Specifies a concrete threshold or trend that signals a story shift or break.',
              'Maps that observation to a specific DCF input revision (growth, target margin, reinvestment, or risk).',
            ],
            modelRationale:
              'If aftermarket service revenue stalls below 30% of total sales for two consecutive quarters—or aftermarket gross margin compresses >150 bps due to third-party parts competition—the mix-shift story is breaking. I would cut Target Operating Margin from 18.0% back to 15.5% and trim Years 1–5 growth from 8% to 5%.',
            alternativeDefensibleAnswers: [
              'For your own company in the Model tab: citing net revenue retention, same-store sales, backlog book-to-bill, or unit take-rate with a clear numeric trigger and linked DCF input change.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'narrative-to-numbers',
      conceptLabel: 'Translating business narrative to DCF inputs & disconfirmation',
      prompt:
        'What are Damodaran’s 3P tests for a valuation narrative, and how do you distinguish a story break from a story shift?',
      idealAnswer:
        'Possible (fits TAM/arithmetic), Plausible (supported by business precedent), Probable (reasonable likelihood). A story break destroys a core premise (e.g., patent invalidation/insolvency), whereas a story shift alters a key driver’s trajectory (e.g., pricing power eroding into margin compression).',
      misconceptionWatch:
        'Treating stock price drops as story disconfirmation instead of tracking operational KPIs linked to inputs.',
    },
  },
];
