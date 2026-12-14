import type { ChapterContent } from '../types';

/**
 * Phase 5: Relative Valuation (Weeks 10 & 11)
 * Chapters 17 (Normal), 18 (Normal), 19 (Normal), 20 (Normal).
 */
export const CHAPTERS_PHASE_5: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 17 (Week 10 — Normal)
  // =========================================================================
  {
    chapterNumber: 17,
    decisionQuestion:
      'How do I audit any valuation multiple for definitional consistency, distributional skew, and hidden DCF fundamentals before trusting a peer comparison?',
    learningObjectives: [
      'Apply Damodaran’s four-step discipline to any multiple: Definitional (consistency & uniformity), Descriptional (median vs. mean skew), Analytical (companion variable), and Application.',
      'Spot mismatched numerator/denominator multiples (such as Price/EBITDA or Price/Sales on levered peers).',
      'Explain why every multiple is a compressed DCF driven by cash flow, growth, and risk.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 17: Fundamental Principles of Relative Valuation',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 515 (~18 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 17 (Pricing 101)',
        detail: 'Deconstructing a multiple; consistency, uniformity, and analytical tests.',
        url: 'https://youtu.be/ldTsmcTNJE8',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcast #11 (Optional)',
        detail: 'EV, firm value, and equity value consistency.',
        url: 'https://youtu.be/hARFCjXQ-G0',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Relative Valuation Drills',
        detail: 'Original multiple consistency audit and skewness diagnosis.',
      },
    ],
    lessons: [
      {
        id: 'ch17-l1',
        title: 'Damodaran’s Four Tests Before You Ever Quote a Multiple',
        summary:
          'Most relative valuations fail before step 4 because the analyst never checked whether the numerator and denominator belong to the same claimants.',
        body: [
          '1. **Definitional Test (Consistency & Uniformity)**: If the numerator is an EQUITY value (Market Cap / Price), the denominator MUST be an equity metric (Net Income, EPS, Book Equity, FCFE). If the denominator is a FIRM / pre-debt metric (Revenue, EBITDA, EBIT, Invested Capital), the numerator MUST be Enterprise Value (`Market Cap + Debt + Minority Interest − Cash`). Mixing Price with EBITDA or Sales makes heavily levered firms look artificially cheap!',
          '2. **Descriptional Test**: Multiples are bounded below by zero and skewed right by high outliers—always use the **median** (not arithmetic mean) and watch out for selection bias when dropping negative-earnings firms.',
          '3. **Analytical Test**: Deconstruct the multiple algebraically from a DCF to reveal its primary **companion variable** (growth for P/E, ROE for P/B, operating margin for EV/Sales).',
          '4. **Application Test**: Control for differences across peers using the companion variable or cross-sectional regression rather than assuming all peers deserve the median multiple.',
        ],
        formula: 'Enterprise Value (EV) = Market Cap + Market Debt (incl. Leases) + Minority Interest − Cash',
        keyRule:
          'Never compare Price/EBITDA or Price/Sales across firms with different debt loads—use EV/EBITDA and EV/Sales.',
      },
    ],
    workedCase: {
      title: 'Why Price / Sales Misleads Across Two Identical Businesses with Different Debt',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Firm A and Firm B operate identical logistics networks generating $100m revenue and $200m Enterprise Value (EV/Sales = 2.0x for both). Firm A has $0 debt ($200m Market Cap); Firm B has $140m debt ($60m Market Cap).',
      table: {
        caption: 'Consistency Test: EV/Sales vs. Price/Sales (Synthetic)',
        headers: ['Metric', 'Firm A (0% Debt)', 'Firm B (70% Debt)', 'Diagnosis'],
        rows: [
          ['Enterprise Value', '$200m', '$200m', 'Identical operating value'],
          ['Market Cap (Equity)', '$200m', '$60m', 'Lower because debt claims $140m'],
          ['Price / Sales (INCONSISTENT)', '2.00x', '0.60x', 'Falsely screams Firm B is 70% cheaper!'],
          ['EV / Sales (CONSISTENT)', '2.00x', '2.00x', 'Reveals identical pricing immediately'],
        ],
      },
      steps: [
        {
          label: '1. Audit the mismatch',
          result: 'Price/Sales makes levered Firm B look 70% cheaper despite identical EV/Sales (2.0x).',
          interpretation: 'Because Sales belong to both debt and equity holders, dividing Market Cap alone by Sales ignores the $140m debt claim sitting ahead of equity.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch17-consistency-audit',
        chapterNumber: 17,
        weekNumber: 10,
        conceptId: 'multiples-consistency-four-tests',
        conceptLabel: 'Multiple consistency (EV vs. Equity) & skewness',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Audit Three Multiples for Numerator–Denominator Consistency',
        intro:
          'A screening report shows three ratios for a capital-intensive telecom/industrial peer group with debt ratios ranging from 5% to 65%: (1) Price / EBITDA, (2) EV / Net Income, and (3) EV / Invested Capital.',
        steps: [
          {
            id: 'ch17-s1',
            kind: 'choice',
            prompt:
              'Which of those three multiples passes Damodaran’s Consistency Test?',
            options: [
              { id: 'a', label: 'Only (3) EV / Invested Capital — both numerator and denominator measure firm-wide operating capital.' },
              { id: 'b', label: 'Only (1) Price / EBITDA — because EBITDA is a cash-flow proxy.' },
              { id: 'c', label: 'Both (1) Price / EBITDA and (2) EV / Net Income.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! EV is firm operating value and Invested Capital is firm operating capital (Equity + Debt − Cash). Both Price/EBITDA (Equity/Firm) and EV/Net Income (Firm/Equity) fail consistency.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Price is an equity value while EBITDA is pre-debt cash flow; Price/EBITDA systematically biases toward highly levered firms.',
                misconceptionTag: 'inconsistent-price-to-ebitda',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Both (1) and (2) mismatch claimants: (1) mixes Equity/Firm and (2) mixes Firm/Equity.',
                misconceptionTag: 'multiple-numerator-denominator-mismatch',
              },
            },
            workedSolution: {
              explanation:
                'Consistency requires Equity/Equity (P/E, P/B, P/FCFE) or Firm/Firm (EV/EBITDA, EV/EBIT, EV/Sales, EV/Invested Capital).',
              keyTakeaway:
                'Never mix Enterprise Value with Net Income/EPS, or Market Cap with EBITDA/Sales.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'multiples-consistency-four-tests',
      conceptLabel: 'Multiple consistency (EV vs. Equity) & skewness',
      prompt:
        'Why should you use the MEDIAN rather than the arithmetic mean when summarizing sector P/E ratios, and why does Price/EBITDA fail the consistency test?',
      idealAnswer:
        'P/E ratios are truncated at zero and heavily right-skewed by near-zero-earnings outliers, so the mean overstates typical pricing. Price/EBITDA mixes an equity numerator with a pre-debt firm denominator, making highly levered firms look artificially cheap.',
      misconceptionWatch:
        'Taking simple peer averages without inspecting right-tail outliers or leverage differences.',
    },
  },

  // =========================================================================
  // CHAPTER 18 (Week 10 — Normal)
  // =========================================================================
  {
    chapterNumber: 18,
    decisionQuestion:
      'How do growth, risk, and payout/ROE determine a justified P/E—and how do I spot a plausible-looking peer whose earnings distort the comparison?',
    learningObjectives: [
      'Derive justified Forward P/E from fundamentals: Payout / (ke − g) = (1 − g/ROE) / (ke − g).',
      'Spot misleading peers whose P/E is distorted by depressed trough earnings, high leverage, different tax rates, or low ROE.',
      'Use EV/EBITDA and PEG carefully while recognizing PEG’s built-in hidden assumptions (linear growth scaling and equal risk/payout).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 18: Earnings Multiples',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 533 (~48 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 17, 18 & 19',
        detail: 'Deconstructing multiples, market P/E ratios, and controlling peer differences.',
        url: 'https://youtu.be/QAivDIaMVk4',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Earnings-Multiple Cases',
        detail: 'Original justified P/E math and 5-peer misleading-earnings diagnosis.',
      },
    ],
    lessons: [
      {
        id: 'ch18-l1',
        title: 'Deconstructing P/E: Growth, Risk, and ROE/Payout',
        summary:
          'A stock at 12x P/E is NOT automatically cheaper than a peer at 18x P/E—it might simply grow slower, carry higher risk, or earn a lower ROE.',
        body: [
          'Divide the Gordon Growth equity valuation formula (`P_0 = EPS_1 × Payout / (ke − g)`) by Forward EPS (`EPS_1`): you get `Forward P/E = Payout / (ke − g) = (1 − g / ROE) / (ke − g)`.',
          'This single equation exposes three huge buy-side insights: (1) higher expected growth raises P/E ONLY if ROE > ke; (2) higher risk (ke) compresses P/E; and (3) a firm with temporarily depressed trough earnings (EPS near zero) explodes to 35x–60x P/E even when it is a weak, low-margin business—making naive peer-average P/E wildly misleading! That is why EV/EBITDA (which removes leverage and D&A differences) is often cleaner for capital-intensive peers, while remembering EV/EBITDA still depends on tax rate, reinvestment rate, growth, and WACC.',
        ],
        formula: 'Justified Forward P/E = (1 − g / ROE) / (ke − g)',
        keyRule:
          'Always inspect a peer’s ROE, leverage, and cyclical earnings base before letting its P/E enter your valuation benchmark.',
      },
    ],
    workedCase: {
      title: 'Computing Justified P/E & Filtering Out a Distorted Cyclical Peer',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A mature specialty distributor (synthetic) has sustainable ROE = 15%, ke = 9.0%, and stable perpetual growth g = 3.0%. Meanwhile, a peer group of 4 clean peers trades at 13.0x–14.0x Forward P/E, while a 5th peer suffering a cyclical trough trades at 38.0x Forward P/E (ROE 4%).',
      table: {
        caption: 'Fundamental P/E Calculation & Peer Skew Check (Synthetic)',
        headers: ['Check', 'Calculation', 'Result'],
        rows: [
          ['Justified Payout Ratio', '1 − (g / ROE) = 1 − (3% / 15%)', '80.0%'],
          ['Justified Forward P/E', '0.80 / (9.0% − 3.0%)', '13.33x'],
          ['5-Peer Mean P/E (with trough outlier)', '(13.0 + 13.4 + 13.6 + 14.0 + 38.0) / 5', '18.40x (distorted +5x!)'],
          ['Clean 4-Peer Median P/E', 'Median(13.0, 13.4, 13.6, 14.0)', '13.50x (matches fundamental 13.33x)'],
        ],
      },
      steps: [
        {
          label: '1. Spot why the 38x peer breaks the mean',
          result: '18.4x distorted mean vs. 13.5x clean median',
          interpretation: 'Including a trough-earnings peer in a mean P/E artificially inflates implied equity value by 36%.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch18-misleading-peer-pe',
        chapterNumber: 18,
        weekNumber: 10,
        conceptId: 'multiples-earnings-pe-peers',
        conceptLabel: 'Justified P/E fundamentals & misleading peer detection',
        role: 'diagnosis',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Spot the Misleading Peer & Compute Justified Forward P/E',
        intro:
          'You are benchmarking Northstar Controls (ROE 16%, ke 9.5%, expected growth 8% / stable 3%) against five industrial equipment peers (synthetic). Inspect the peer table carefully.',
        contextTable: {
          caption: 'Industrial Equipment Peer Table (Synthetic)',
          headers: ['Peer', 'Fwd P/E', 'EV/EBITDA', 'Expected EPS g', 'ROE', 'Net Debt/EBITDA'],
          rows: [
            ['Peer A (Apex Flow)', '15.8x', '10.6x', '7.5%', '17.5%', '1.2x'],
            ['Peer B (Meridian Valve)', '15.2x', '10.1x', '7.0%', '16.5%', '1.4x'],
            ['Peer C (Kestrel Tech)', '17.2x', '11.4x', '8.8%', '19.0%', '0.9x'],
            ['Peer D (Vanguard Ctrl)', '15.5x', '10.3x', '7.8%', '17.0%', '1.3x'],
            ['Peer E (Ironclad Pumps)', '37.2x', '9.8x', '3.2%', '4.1%', '4.6x'],
          ],
        },
        steps: [
          {
            id: 'ch18-s1',
            kind: 'choice',
            prompt:
              'Step 1: Which peer makes a naive P/E comparison misleading, and WHY is its 37.2x P/E so high despite weak growth (3.2%) and low EV/EBITDA (9.8x)?',
            options: [
              {
                id: 'a',
                label: 'Peer E (Ironclad Pumps) — heavy leverage (4.6x) and depressed trough earnings (4.1% ROE) shrink its EPS denominator toward zero, inflating P/E artificially.',
              },
              {
                id: 'b',
                label: 'Peer C (Kestrel Tech) — 17.2x is slightly above 15.5x, so it must be an accounting distortion.',
              },
              {
                id: 'c',
                label: 'Peer E is the best peer because its high 37.2x P/E proves the market values industrial pumps richly.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Peer E trades at the LOWEST EV/EBITDA (9.8x) in the group—its 37.2x P/E is pure denominator compression from high interest expense and trough margins. Including it in a mean P/E ruins your benchmark.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Peer C’s modestly higher 17.2x P/E is completely consistent with its higher growth (8.8%) and higher ROE (19.0%). Look at Peer E’s 37.2x vs. 4.1% ROE!',
                misconceptionTag: 'missed-trough-earnings-pe-trap',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Never mistake a tiny denominator (depressed EPS) for rich market optimism! Peer E’s 9.8x EV/EBITDA and 4.1% ROE confirm it is distressed/cyclically depressed.',
                misconceptionTag: 'confused-depressed-eps-with-high-valuation',
              },
            },
            workedSolution: {
              explanation:
                'Peer E’s 37.2x P/E contradicts its 9.8x EV/EBITDA, 3.2% growth, and 4.1% ROE. Heavy debt interest and depressed margins compress Net Income toward zero, exploding P/E.',
              keyTakeaway:
                'Cross-checking P/E alongside EV/EBITDA and ROE catches depressed-earnings illusions instantly.',
            },
          },
          {
            id: 'ch18-s2',
            kind: 'numeric',
            prompt:
              'Step 2: For a steady-state firm with sustainable ROE = 16%, ke = 9.0%, and perpetual growth g = 3.2%, calculate its Justified Forward P/E (to 1 decimal).',
            unit: 'x',
            timingLabel: 'Forward P/E (P_0 / EPS_1)',
            inputConvention: 'Enter multiple (e.g., 13.8)',
            expectedValue: 13.8,
            toleranceAbs: 0.15,
            diagnostics: [
              {
                id: 'forgot-payout-numerator',
                matchValue: 17.2,
                matchTolerance: 0.3,
                message: 'Diagnostic (17.2x): You divided 1.0 by (9.0% − 3.2%) assuming 100% payout without subtracting the 20% retention needed to grow at 3.2%!',
                hintToFix: 'Retention = g / ROE = 3.2% / 16% = 20%, so Payout = 80%. Justified P/E = 0.80 / (9.0% − 3.2%) = 13.8x.',
                misconceptionTag: 'pe-assumed-100pct-payout',
              },
            ],
            workedSolution: {
              formula: 'Justified Forward P/E = (1 − g / ROE) / (ke − g)',
              substitution: 'Retention = 3.2% / 16.0% = 20% → Payout = 0.80 → P/E = 0.80 / (0.090 − 0.032) = 0.80 / 0.058',
              result: '13.8x',
              units: 'x (P_0 / EPS_1)',
              timing: 'Forward steady-state P/E',
              interpretation: 'Just like terminal value, justified P/E rises with growth ONLY after paying the retention cost g / ROE.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'multiples-earnings-pe-peers',
      conceptLabel: 'Justified P/E fundamentals & misleading peer detection',
      prompt:
        'Why can a struggling, highly levered company trade at 35x Forward P/E while healthy peers trade at 15x P/E?',
      idealAnswer:
        'Because heavy interest expense and cyclical margin compression push EPS close to zero (tiny denominator), causing P/E to explode even while EV/EBITDA trades at a discount.',
      misconceptionWatch:
        'Treating a high P/E as evidence of market optimism without checking ROE and EV/EBITDA.',
    },
  },

  // =========================================================================
  // CHAPTER 19 (Week 11 — Normal)
  // =========================================================================
  {
    chapterNumber: 19,
    decisionQuestion:
      'What makes a company deserve a Price-to-Book (or EV-to-Invested-Capital) premium or discount—and how do I catch a "cheap" P/B value trap?',
    learningObjectives: [
      'Derive justified P/B from fundamentals: (ROE − g) / (ke − g) — proving ROE is the dominant companion variable.',
      'Identify when a stock trading below 1.0x P/B is a genuine value trap (ROE < ke) versus undervalued.',
      'Switch from P/B to EV / Invested Capital when comparing non-financial operating peers with different leverage.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 19: Book Value Multiples',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 581 (~32 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 19 (Undergrad recording note preserved)',
        detail: 'Book value multiples and companion-variable control. Note: MBA recording had projector issue; linked video is UG Session 21.',
        url: 'https://youtu.be/rjqwM6ZTpA0',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Book-Multiple Cases',
        detail: 'Original P/B vs. ROE value-trap calculation and mismatch diagnosis.',
      },
    ],
    lessons: [
      {
        id: 'ch19-l1',
        title: 'Price-to-Book Is Really a Bet on (ROE − ke)',
        summary:
          'Buying a stock at 0.7x Book Value is NOT a bargain if its sustainable ROE is 6% while its Cost of Equity is 10%.',
        body: [
          'Start with steady-state `P_0 = (BV_0 × ROE × Payout) / (ke − g)` and substitute `Payout = 1 − g/ROE`. Simplify algebraically and you get Damodaran’s classic Price-to-Book identity: **`P/B = (ROE − g) / (ke − g)`** (or using next year’s ROE on opening book: `ROE × Payout / (ke − g)`).',
          'Look at the exact threshold: when **ROE = ke**, justified P/B equals **1.0x**! A firm earning ROE > ke deserves to trade ABOVE 1.0x Book Value; a firm earning ROE < ke SHOULD trade BELOW 1.0x Book Value. Plotting peers on P/B vs. ROE immediately separates true bargains (high ROE, low P/B) from value traps (low ROE, low P/B). For non-financials with differing leverage or buyback-shrunk book equity, prefer **EV / Invested Capital** paired with **ROIC**.',
        ],
        formula: 'Justified P/B = (ROE − g) / (ke − g)   |   Justified EV / IC = (ROIC − g) / (WACC − g)',
        keyRule:
          'Never call a low P/B stock "cheap" without checking its ROE against ke (or EV/IC against ROIC vs. WACC).',
      },
    ],
    workedCase: {
      title: 'Separating a Value Trap from a Genuine P/B Bargain',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Two regional industrial banks (synthetic, ke = 10%, g = 3%): Bank Alpha trades at 0.80x P/B with sustainable ROE = 7.0%; Bank Beta trades at 1.25x P/B with sustainable ROE = 14.0%.',
      table: {
        caption: 'P/B vs. ROE Companion Variable Audit (Synthetic)',
        headers: ['Bank', 'Actual P/B', 'Sustainable ROE', 'Justified P/B = (ROE − g)/(ke − g)', 'Verdict'],
        rows: [
          ['Bank Alpha', '0.80x', '7.0%', '(7% − 3%) / (10% − 3%) = 0.57x', 'OVERVALUED value trap despite < 1.0x P/B!'],
          ['Bank Beta', '1.25x', '14.0%', '(14% − 3%) / (10% − 3%) = 1.57x', 'UNDERVALUED despite > 1.0x P/B!'],
        ],
      },
      steps: [
        {
          label: '1. Compare actual vs. justified P/B',
          result: 'Bank Alpha (0.80x vs 0.57x justified) is EXPENSIVE; Bank Beta (1.25x vs 1.57x) is CHEAP.',
          interpretation: 'Low P/B alone tells you nothing—only the mismatch between P/B and ROE identifies mispricing.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch19-pb-roe-trap',
        chapterNumber: 19,
        weekNumber: 11,
        conceptId: 'multiples-pb-roe-companion',
        conceptLabel: 'P/B companion variable (ROE) & value-trap diagnosis',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Calculate Justified P/B & Diagnose a <1.0x Value Trap',
        intro:
          'A mature steel processor (synthetic) trades at 0.85x Book Value. Its sustainable ROE is 7.2%, its Cost of Equity (ke) is 9.6%, and perpetual growth (g) is 2.4%.',
        steps: [
          {
            id: 'ch19-s1',
            kind: 'numeric',
            prompt:
              'Calculate the steel processor’s Justified P/B ratio using (ROE − g) / (ke − g) (to 2 decimals).',
            unit: 'x',
            timingLabel: 'Steady-state P/B',
            inputConvention: 'Enter multiple (e.g., 0.67)',
            expectedValue: 0.67,
            toleranceAbs: 0.02,
            diagnostics: [
              {
                id: 'inverted-pb',
                matchValue: 1.5,
                matchTolerance: 0.05,
                message: 'Diagnostic (1.50x): You inverted the fraction — dividing (ke − g) by (ROE − g)!',
                hintToFix: 'Justified P/B = (ROE − g) / (ke − g) = (7.2% − 2.4%) / (9.6% − 2.4%) = 4.8% / 7.2% = 0.67x.',
                misconceptionTag: 'pb-formula-inverted',
              },
              {
                id: 'divided-roe-by-ke',
                matchValue: 0.75,
                matchTolerance: 0.02,
                message: 'Diagnostic (0.75x): You divided ROE / ke (7.2% / 9.6%) while ignoring the growth drag when ROE < ke.',
                hintToFix: 'Subtract g (2.4%) from both numerator and denominator: 4.8% / 7.2% = 0.67x.',
                misconceptionTag: 'pb-omitted-growth-term',
              },
            ],
            workedSolution: {
              formula: 'Justified P/B = (ROE − g) / (ke − g)',
              substitution: '(7.2% − 2.4%) / (9.6% − 2.4%) = 4.8% / 7.2%',
              result: '0.67x',
              units: 'x Book Equity',
              timing: 'Steady-state justified multiple',
              interpretation: 'Even though the stock trades below 1.0x book (at 0.85x), its justified P/B is only 0.67x because ROE (7.2%) falls well short of ke (9.6%)—a textbook value trap!',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'multiples-pb-roe-companion',
      conceptLabel: 'P/B companion variable (ROE) & value-trap diagnosis',
      prompt:
        'What is the primary companion variable for Price-to-Book, and why can a stock trading at 0.80x P/B still be overvalued?',
      idealAnswer:
        'Return on Equity (ROE). Because Justified P/B = (ROE − g)/(ke − g), whenever ROE < ke the business destroys value relative to equity cost and deserves to trade below 1.0x—possibly at 0.5x–0.65x.',
      misconceptionWatch:
        'Assuming any stock below 1.0x Book Value automatically offers a margin of safety.',
    },
  },

  // =========================================================================
  // CHAPTER 20 (Week 11 — Normal)
  // =========================================================================
  {
    chapterNumber: 20,
    decisionQuestion:
      'How do operating margins govern EV/Sales—and how do I explain a real gap between my DCF, peer multiples, and observed market price?',
    learningObjectives: [
      'Use EV/Sales (not Price/Sales) and anchor comparisons on its dominant companion variable: Pre-Tax Operating Margin.',
      'Reconcile a concrete per-share gap between DCF value, peer-implied multiples, and observed market price on the same date.',
      'Recognize when sector-specific multiples (e.g., EV/Subscriber, EV/ARR, EV/TPV in fintech) hide unit-economics differences.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 20: Revenue Multiples and Sector-Specific Multiples',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 613 (~44 pages est.). Mode: Normal.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 19 & 20',
        detail: 'Revenue multiples, controlling for margins, and closing pricing vs. intrinsic value.',
        url: 'https://youtu.be/oSSRcLhum1s',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Revenue-Multiple & Reconciliation Cases',
        detail: 'Original EV/Sales margin audit and DCF-vs-Peer-vs-Price reconciliation.',
      },
    ],
    lessons: [
      {
        id: 'ch20-l1',
        title: 'EV/Sales Lives and Dies on Operating Margin',
        summary:
          'Paying 3.0x EV/Sales for a 5% operating-margin business is wildly more expensive than paying 4.0x EV/Sales for a 20% operating-margin business.',
        body: [
          'Revenue multiples are popular for young or cyclical firms with volatile earnings because revenue is rarely negative and harder to manipulate than Net Income. But revenue has zero value unless it converts into after-tax operating profit!',
          'Deconstruct EV/Sales from stable FCFF: **`EV / Sales = [After-Tax Operating Margin × (1 − g / ROIC)] / (WACC − g)`**. Operating margin is the overwhelming driver. In fact, a stock trading at 2.0x EV/Sales with a 10% margin is priced identically per dollar of EBIT (20x EV/EBIT) to a 4.0x EV/Sales peer earning a 20% margin.',
          'Finally, Week 11 brings Intrinsic Value (DCF), Relative Pricing (Peers), and Market Price onto one dated per-share sheet. When all three disagree, never average them blindly! Ask WHICH specific assumption (margin, growth, WACC, or market pessimism) reconciles the gap.',
        ],
        formula: 'EV / Sales = [Operating Margin × (1 − t) × (1 − g / ROIC)] / (WACC − g)',
        keyRule:
          'Always pair EV/Sales with Operating Margin; never average DCF and peer multiples to split the difference—diagnose why they differ.',
      },
    ],
    workedCase: {
      title: 'Reconciling DCF ($66), Peer Multiples ($64), and Market Price ($54)',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'As of Dec 14, 2026, an industrial controls company (synthetic) trades at $54.00/share (1.75x EV/Sales, 16.0% current margin). Clean peers trade at 2.05x EV/Sales (17.5% avg margin -> $64.00 implied/sh), and your DCF models margin expanding to 18.0% ($66.00/sh).',
      table: {
        caption: 'Dated Per-Share Reconciliation Sheet (Dec 14, 2026 — Synthetic)',
        headers: ['Benchmark', 'Value / Share', 'Implied Operating Assumption'],
        rows: [
          ['Observed Market Price', '$54.00', 'Prices flat ~15.5% margins and ~5% cyclical growth'],
          ['Peer EV/Sales & EV/EBITDA Median', '$64.00', 'Assumes company deserves sector-median 17%–18% margin multiple'],
          ['Week 9 FCFF Intrinsic Value', '$66.00', 'Explicitly models recurring service mix lifting margin to 18.0%'],
        ],
      },
      steps: [
        {
          label: '1. Pinpoint the reconciling assumption',
          result: 'Operating margin trajectory (15.5% market-implied vs. 18.0% DCF)',
          interpretation: 'Now your research agenda is razor-sharp: verify whether aftermarket service mix really lifts margins to 18%. If yes, the $12/sh market gap is opportunity; if margins stall at 15.5%, the market is right.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch20-sales-margin-reconcile',
        chapterNumber: 20,
        weekNumber: 11,
        conceptId: 'multiples-ev-sales-reconciliation',
        conceptLabel: 'EV/Sales margin companion & DCF vs. peer vs. price gap',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Diagnose an EV/Sales Margin Mismatch & Reconcile DCF vs. Price',
        intro:
          'Two B2B fintech payment processors (synthetic, same 10% growth and 9% WACC) trade as follows: Processor X trades at 2.5x EV/Sales with an 8% operating margin; Processor Y trades at 4.5x EV/Sales with a 24% operating margin.',
        steps: [
          {
            id: 'ch20-s1',
            kind: 'choice',
            prompt:
              'Step 1: Which processor is actually cheaper per dollar of operating profit (EV/EBIT), and why does EV/Sales alone deceive?',
            options: [
              { id: 'a', label: 'Processor Y is far cheaper on operating profit (18.75x EV/EBIT vs. 31.25x for X); EV/Sales ignored Y’s 3x higher operating margin.' },
              { id: 'b', label: 'Processor X is cheaper because 2.5x EV/Sales is almost half of 4.5x EV/Sales.' },
              { id: 'c', label: 'Both are priced identically because they grow revenue at the same 10% rate.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Sharp! EV/EBIT = (EV/Sales) / Margin: Processor X = 2.5 / 0.08 = 31.25x, whereas Processor Y = 4.5 / 0.24 = 18.75x! Ignoring operating margin turns EV/Sales upside down.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Check EV/EBIT: X costs 31.25x EBIT while Y costs only 18.75x EBIT! A low EV/Sales ratio paired with thin margins is often expensive.',
                misconceptionTag: 'ev-sales-without-margin-check',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Revenue growth creates value only through operating profit margin—3x higher margin makes Y dramatically more cash-generative per revenue dollar.',
                misconceptionTag: 'revenue-growth-ignoring-margin',
              },
            },
            workedSolution: {
              explanation:
                'EV/Sales / Operating Margin = EV/EBIT. Processor X (2.5 / 8% = 31.25x) is 67% MORE expensive on operating earnings than Processor Y (4.5 / 24% = 18.75x).',
              keyTakeaway:
                'Never quote EV/Sales without printing Operating Margin right beside it.',
            },
          },
          {
            id: 'ch20-s2',
            kind: 'judgment',
            prompt:
              'Step 2 (Reconciliation): Suppose your running company’s DCF value is $68/sh, peer multiples imply $64/sh, and the market price today is $56/sh. Name ONE concrete operating assumption that could reconcile the $12/sh gap between your DCF and the market—and explain how you would test it.',
            minRationaleHint: 'Identify a specific assumption (margin, growth, WACC/country risk, reinvestment) that would bring DCF down to $56 if the market is right.',
            rubricCriteria: [
              'Identifies a specific numeric DCF lever (e.g., lower target operating margin, slower 5-year growth, or higher WACC/risk) implied by the $56 price.',
              'Does NOT recommend simply averaging $68 and $56.',
              'States a concrete research check (filings, channel checks, quarterly margins, backlog) to decide whether the analyst or the market is right.',
            ],
            modelRationale:
              'A $56 market price likely implies flat ~15.5% operating margins or ~5% cyclical revenue growth rather than my 18% target margin / 8% growth. Instead of averaging DCF and market price, I would reverse-engineer the exact margin/growth baked into $56 and track quarterly aftermarket service mix and gross margin over the next two earnings releases to see whose assumption is supported.',
            alternativeDefensibleAnswers: [
              'Also valid to examine whether the market applies a higher WACC (e.g., +100 bps for cyclicality or tariff exposure) or discounts a non-operating asset / litigation contingency.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'multiples-ev-sales-reconciliation',
      conceptLabel: 'EV/Sales margin companion & DCF vs. peer vs. price gap',
      prompt:
        'What is the primary companion variable for EV/Sales, and how should you reconcile a gap between your DCF, peer multiples, and observed share price?',
      idealAnswer:
        'Pre-tax operating margin is the companion variable for EV/Sales. To reconcile a gap, reverse-engineer which operating assumption (margin, growth, WACC, or peer comparability) explains the difference rather than blindly averaging them.',
      misconceptionWatch:
        'Comparing EV/Sales across companies with wildly different margins or averaging DCF and peer multiples to get a "blended target".',
    },
  },
];
