import type { ChapterContent } from '../types';

/**
 * Phase 1: Foundations (Weeks 1 & 2)
 * Chapters 1 (Close), 2 (Close), 3 (Skim — revisit), 4 (Close).
 */
export const CHAPTERS_PHASE_1: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 1 (Week 1 — Close)
  // =========================================================================
  {
    chapterNumber: 1,
    decisionQuestion:
      'What does a valuation actually prove—and how do I separate genuine economic evidence from analyst bias, false precision, and market narrative?',
    learningObjectives: [
      'Identify the three core sources of error in valuation: analyst bias, fundamental uncertainty, and model complexity.',
      'Distinguish intrinsic value arguments from relative pricing arguments and contingent-claim (optionality) arguments.',
      'State what concrete evidence is required to support or falsify each valuation approach before touching a spreadsheet.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 1: Introduction to Valuation',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 1 (~12 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 1 & Session 2',
        detail: 'Valuation priors and preconceptions; the Bermuda Triangle of valuation.',
        url: 'https://youtu.be/eIcyARH3FiM',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Foundations Cases',
        detail: 'Original buy-side pitch classification, bias diagnosis, and digital-asset transfer problem.',
      },
    ],
    lessons: [
      {
        id: 'ch1-l1',
        title: 'Valuation Is Not an Objective Science—It Is Disciplined Evidence',
        summary:
          'Every analyst brings priors to a stock; the purpose of a valuation model is to force those priors into testable numbers.',
        body: [
          'A classic mistake on both the buy side and sell side is pretending that a 20-tab Excel model is "objective" because it uses Greek letters and carries four decimal places. Damodaran opens the course by demolishing three myths: (1) valuation is objective, (2) a good valuation provides a precise point estimate, and (3) more quantitative detail makes a valuation better.',
          'In practice, three forces—the "Bermuda Triangle" of valuation—sink models: preconception/bias (deciding you like a stock before valuing it), irreducible uncertainty (macro and competitive outcomes you cannot know in advance), and unnecessary complexity (adding line items that obscure the three or four levers that actually move intrinsic value).',
        ],
        keyRule:
          'Write down your prior bias before building the model, keep the model parsimonious, and focus on the 3–4 assumptions that move value most.',
      },
      {
        id: 'ch1-l2',
        title: 'Value vs. Price: The Fundamental Fork in Investing',
        summary:
          'Valuing an asset means estimating what its cash flows are worth; pricing an asset means estimating what the market will pay for it today.',
        body: [
          'Intrinsic valuation asks: given the cash flows this business will generate, their expected growth, and their risk, what is the asset worth to an owner who holds it? Pricing (relative valuation) asks: given what similar assets trade for today per dollar of earnings, EBITDA, or revenue, what will another buyer pay?',
          'A third distinct lens—contingent claim valuation (real options)—applies ONLY when payoff is asymmetric and contingent on an uncertain future event (such as an exclusive patent, undeveloped mineral reserve, or equity in a deeply distressed firm). Mixing these three lenses carelessly—like justifying a high DCF terminal value with a peer multiple—leaves you unable to tell a PM whether you are betting on cash flows or sentiment.',
        ],
        keyRule:
          'Always declare whether your thesis rests on intrinsic value (cash flows), pricing (peer gap + catalyst), or optionality (asymmetric exclusive claim).',
        transferNote:
          'Crypto & Fintech Transfer: A fee-generating payments network or protocol that distributes cash/fee streams to holders can be anchored by intrinsic valuation; a non-cash-flow digital store-of-value (like Bitcoin or gold) cannot be valued via DCF—it can only be priced via supply/demand, network adoption, and relative monetary benchmarks.',
      },
    ],
    workedCase: {
      title: 'Deconstructing Three Bull Cases on One Industrial Business',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Three analysts pitch the same synthetic industrial HVAC manufacturer, Ridgeway Thermal Corp. (trading at $50/share), at a morning investment committee meeting:',
      table: {
        caption: 'Three Pitches on Ridgeway Thermal Corp. — Taxonomy & Required Evidence',
        headers: ['Analyst Pitch', 'Approach', 'Core Evidence Required to Defend'],
        rows: [
          ['"Normalized FCFF grows 7% at 14% ROIC; discounted at 8.5% WACC, equity is worth $64/sh."', 'Intrinsic Value (DCF)', 'Verified base FCFF, sustainable ROIC > WACC evidence, and market-weight WACC.'],
          ['"Peers with similar 16% margins trade at 12x EV/EBITDA while Ridgeway trades at 9.5x -> $63/sh."', 'Pricing (Relative)', 'Clean peer comparability (growth, risk, margins) + reason market gap will close.'],
          ['"Even if core HVAC stalls, Ridgeway’s patented heat-pump compressor unlocks a $5B market if EU rules pass."', 'Optionality (Real Option)', 'Proof of patent exclusivity, development CapEx (strike), timeline, and volatility—NOT already double-counted in base DCF.'],
        ],
      },
      steps: [
        {
          label: '1. Classify each argument and isolate required evidence',
          result: 'DCF requires cash flows/ROIC/WACC; Pricing requires peer comparability + catalyst; Optionality requires legal exclusivity + asymmetry.',
          interpretation: 'Knowing which framework you are in tells you immediately which evidence matters and prevents muddled investment memos.',
        },
        {
          label: '2. Ask what single fact would flip each pitch',
          result: 'DCF flips if ROIC drops to WACC; Pricing flips if peers earn higher margins; Optionality flips if rivals copy the compressor.',
          interpretation: 'Pre-committing to disconfirming evidence stops confirmation bias before you size a position.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch1-three-arguments',
        chapterNumber: 1,
        weekNumber: 1,
        conceptId: 'foundations-three-approaches',
        conceptLabel: 'Intrinsic value vs. pricing vs. optionality taxonomy',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Week 1 Core Drill: Classify Three Arguments on One Business',
        intro:
          'You are reviewing three pitches on Meridian Logistics Equipment (synthetic traditional operating business, trading at $42/share). Identify which framework each argument uses and what evidence it requires.',
        contextTable: {
          caption: 'Three Investment Arguments on Meridian Logistics Equipment (Synthetic)',
          headers: ['Pitch', 'Summary Claim'],
          rows: [
            ['Argument A', '"Meridian trades at 11.0x forward P/E while four freight-equipment peers average 15.0x. Rerating to 14.0x puts the stock at $53."'],
            ['Argument B', '"Meridian’s base-year FCFF of $145m growing 6% for 5 years (13% ROIC) and 3% forever at an 8.4% WACC yields $54/share after cash and debt."'],
            ['Argument C', '"Meridian holds an exclusive 10-year municipal lease on an unbuilt rail-intermodal yard; it is unprofitable today, but if port tariffs shift, Meridian can build it for $80m and capture $160m PV."'],
          ],
        },
        steps: [
          {
            id: 'ch1-s1',
            kind: 'choice',
            prompt:
              'Step 1: Match Arguments A, B, and C to the exact valuation framework each one relies on.',
            options: [
              { id: 'a', label: 'A = Pricing (Relative), B = Intrinsic Value (DCF), C = Optionality (Real Option)' },
              { id: 'b', label: 'A = Intrinsic Value, B = Pricing, C = Optionality' },
              { id: 'c', label: 'A = Pricing, B = Optionality, C = Intrinsic Value' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! A benchmarks Meridian to peer P/E multiples (Pricing), B discounts cash flows generated by the business (Intrinsic Value), and C values an exclusive right-but-not-obligation to build only if economics turn favorable (Optionality).',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Comparing a stock’s P/E against peers is Pricing (relative valuation), not Intrinsic Value. Discounting FCFF at WACC is Intrinsic Value.',
                misconceptionTag: 'confusing-pricing-with-intrinsic-value',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Argument B is a standard discounted cash-flow (Intrinsic Value) model; Argument C has an asymmetric contingent payoff (build only if NPV > 0), which is Optionality.',
                misconceptionTag: 'confusing-dcf-with-optionality',
              },
            },
            workedSolution: {
              explanation:
                'Every valuation claim falls into Intrinsic Value (cash flows, growth, risk), Pricing (what comparable assets trade for), or Optionality (contingent asymmetric payoffs).',
              keyTakeaway:
                'Never blur pricing and intrinsic value in a PM discussion; they rely on completely different assumptions and fail in different ways.',
            },
          },
          {
            id: 'ch1-s2',
            kind: 'choice',
            prompt:
              'Step 2: What is the single most critical piece of missing evidence required to validate Argument A (11.0x vs. 15.0x P/E) before acting on it?',
            options: [
              {
                id: 'a',
                label: 'Whether Meridian’s lower P/E is simply justified by lower expected growth, higher leverage/risk, or lower ROE than those four peers.',
              },
              {
                id: 'b',
                label: 'Whether Meridian’s rail-yard lease has a 10-year maturity.',
              },
              {
                id: 'c',
                label: 'Whether the S&P 500 historical average P/E is above 15x.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Spot on! A stock trading at a lower P/E than peers is only "cheap" if its fundamentals (growth, risk, ROE/payout) are comparable—otherwise the discount is rational.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Lease maturity is relevant to Argument C (optionality), not to explaining a peer P/E gap.',
                misconceptionTag: 'mismatched-evidence-to-framework',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Broad market historical averages do not establish whether Meridian is mispriced relative to its freight-equipment peers.',
                misconceptionTag: 'irrelevant-benchmark-evidence',
              },
            },
            workedSolution: {
              explanation:
                'Pricing arguments require controlling for fundamental differences across peers (growth, risk, cash-flow generation) plus identifying why the market is mispricing the gap.',
              keyTakeaway:
                'A low multiple is a hypothesis, never proof of undervaluation.',
            },
          },
          {
            id: 'ch1-s3',
            kind: 'judgment',
            prompt:
              'Step 3 (Transfer): Suppose a colleague pitches a non-cash-flow cryptocurrency token using a "DCF based on future network transaction volume." Explain in 2 sentences why that violates valuation taxonomy and what evidence is actually usable.',
            minRationaleHint: 'Distinguish cash flows accruing to holders vs. transaction volume passing through, and identify pricing/currency evidence.',
            rubricCriteria: [
              'Points out that transaction volume passing through a network is NOT cash flow accruing to token holders unless fees/burns flow to the token.',
              'Identifies that without claimable cash flows, the asset must be priced (demand/supply, monetary/store-of-value benchmarks, network adoption), not valued via DCF.',
            ],
            modelRationale:
              'Transaction volume is not cash flow to the asset owner unless a enforceable fee-capture or burn mechanism routes economic cash flows to token holders. Without claimable cash flows, a DCF is invalid—you must treat the asset under Pricing (comparing monetary/network adoption metrics, supply issuance, and liquidity against peer stores of value).',
            alternativeDefensibleAnswers: [
              'If a protocol genuinely distributes verifiable fee revenue to token holders (like a payment rail or fee-sharing exchange token), then you CAN run an intrinsic cash-flow model on those net protocol fees—explicitly modeling regulatory and token-dilution risk.',
            ],
          },
        ],
      },
      {
        id: 'ch1-bias-diagnosis',
        chapterNumber: 1,
        weekNumber: 1,
        conceptId: 'foundations-bias-complexity',
        conceptLabel: 'Diagnosing analyst bias & false precision',
        role: 'diagnosis',
        commuteEligible: false,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Error Diagnosis: Spotting Hidden Bias Inside a "Detailed" Model',
        intro:
          'An equity research team is bullish on a consumer appliance brand after meeting its CEO. Their 15-tab model outputs a target price of $78.43 (current price $64). To reach $78.43, they bumped terminal growth from 2.5% to 3.8%, shaved WACC by 50 bps for "management quality", and added a 15% "brand premium" at the end.',
        steps: [
          {
            id: 'ch1-bias-s1',
            kind: 'choice',
            prompt:
              'Which diagnosis best explains the two structural flaws in this valuation?',
            options: [
              {
                id: 'a',
                label: 'Post-hoc bias is double-counting "brand/management quality" (already in margins/growth) via ad-hoc WACC cuts and an arbitrary 15% premium, masked by false precision ($78.43).',
              },
              {
                id: 'b',
                label: 'The model needs more forecast tabs and quarterly seasonality to eliminate bias.',
              },
              {
                id: 'c',
                label: 'Adding a 15% brand premium is standard DCF practice whenever ROIC exceeds 10%.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Good management and strong brands show up inside higher margins, higher sales-to-capital, and longer competitive advantage—never as arbitrary post-hoc percentage premiums.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'More tabs increase complexity without reducing bias; bias usually hides inside terminal growth, WACC, and add-on premiums.',
                misconceptionTag: 'complexity-as-objectivity-illusion',
              },
              c: {
                verdict: 'misconception',
                feedback: 'A strong brand’s value is ALREADY captured inside operating margins and ROIC. Adding a 15% premium on top double-counts it.',
                misconceptionTag: 'double-counting-qualitative-premiums',
              },
            },
            workedSolution: {
              explanation:
                'Every qualitative advantage (brand, management, moat) must enter through explicit operating cash-flow levers—never as an ad-hoc discount-rate haircut or end-of-model percentage premium.',
              keyTakeaway:
                'Treat arbitrary "quality premiums" or "management haircuts" as red flags for confirmation bias.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'foundations-three-approaches',
      conceptLabel: 'Intrinsic value vs. pricing vs. optionality taxonomy',
      prompt:
        'Name the three approaches to valuation and give one concrete piece of evidence that can falsify each one.',
      idealAnswer:
        '1) Intrinsic Value (DCF): falsified if cash flows, reinvestment efficiency (ROIC), or risk diverge from assumptions. 2) Pricing (Relative): falsified if peers differ materially on growth/margins/risk or no catalyst closes the gap. 3) Optionality (Real Options): falsified if the firm lacks exclusivity or the payoff is symmetric rather than contingent.',
      misconceptionWatch:
        'Treating a low P/E multiple as intrinsic valuation, or calling every uncertain growth project a "real option".',
    },
  },

  // =========================================================================
  // CHAPTER 2 (Week 1 — Close)
  // =========================================================================
  {
    chapterNumber: 2,
    decisionQuestion:
      'Which valuation model fits my company—and how do I keep cash flows, discount rates, currency, and inflation 100% consistent?',
    learningObjectives: [
      'Enforce the four consistency rules of DCF: equity vs. firm alignment, currency alignment, nominal vs. real alignment, and pre- vs. post-tax alignment.',
      'Explain why discounting FCFF at Cost of Equity (or FCFE at WACC) systematically misvalues equity.',
      'Choose between Equity (DDM/FCFE), Firm (FCFF/APV), Relative, and Real-Option models based on business characteristics.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 2: Approaches to Valuation',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 13 (~16 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 2 & Session 3',
        detail: 'Big picture on approaches; cash-flow consistency rules.',
        url: 'https://youtu.be/Hf4niCYe1R8',
      },
      {
        kind: 'official-resource',
        label: 'Damodaran Spreadsheet: "Right Model" Chooser',
        detail: 'Official model.xls chooser for matching firm traits to DDM, FCFE, or FCFF.',
        url: 'https://pages.stern.nyu.edu/~adamodar/pc/model.xls',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Consistency Diagnostics',
        detail: 'Original mismatch calculation, currency/inflation check, and model-selection drill.',
      },
    ],
    lessons: [
      {
        id: 'ch2-l1',
        title: 'The Cardinal Rule of DCF: Matching Cash Flows to Discount Rates',
        summary:
          'Mismatching numerator and denominator is the fastest way to produce a wildly wrong valuation that still looks neat in Excel.',
        body: [
          'Intrinsic valuation rests on a strict pairing rule: Cash flows to EQUITY (dividends or FCFE, which are AFTER debt payments) must be discounted at the Cost of Equity (ke). Cash flows to the FIRM (FCFF, which are BEFORE debt payments) must be discounted at the Cost of Capital (WACC).',
          'What happens if you break the rule? If you discount FCFF (pre-debt cash flow) at Cost of Equity (higher than WACC), you undervalue the firm’s operating assets. If you discount FCFE (post-debt cash flow) at WACC (lower than Cost of Equity), you systematically OVERVALUE equity!',
        ],
        formula: 'Equity Value = PV(FCFE at ke)   |   Operating Assets = PV(FCFF at WACC)',
        keyRule:
          'Never discount FCFE at WACC, and never discount FCFF at Cost of Equity.',
      },
      {
        id: 'ch2-l2',
        title: 'Currency, Inflation & Going-Concern vs. Liquidation Consistency',
        summary:
          'Nominal cash flows require nominal discount rates in the exact same currency; changing currencies never creates real value.',
        body: [
          'If you forecast cash flows in Mexican Pesos (MXN), you MUST discount them with an MXN discount rate built from an MXN risk-free rate (which embeds Mexican expected inflation). If you discount MXN cash flows at a USD WACC, you mix high-inflation cash-flow growth with a low-inflation discount rate—massively overvaluing the asset.',
          'Similarly, choose going-concern valuation when assets are worth more operating together than broken up, and liquidation valuation only when operating return permanently trails cost of capital and assets can be sold off.',
        ],
        formula: '(1 + r_nominal) = (1 + r_real) × (1 + E[inflation])',
        keyRule:
          'Switching a DCF from EUR to USD (or nominal to real) must yield the exact same value today if inflation expectations are consistent.',
      },
    ],
    workedCase: {
      title: 'Quantifying the Cost of a Cash-Flow / Discount-Rate Mismatch',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A mature utility-services business (synthetic) generates perpetual FCFE of $60m growing at 2% per year. Its Cost of Equity (ke) is 9.0%, and its WACC is 7.0%. A rushed analyst discounts FCFE at WACC (7.0%) instead of ke (9.0%).',
      table: {
        caption: 'Effect of Discounting FCFE at WACC Instead of Cost of Equity (Synthetic)',
        headers: ['Calculation', 'Formula', 'Result', 'Error'],
        rows: [
          ['Correct Equity Value (FCFE at ke)', '$60m / (9.0% − 2.0%)', '$857.1m', 'Consistent'],
          ['Mismatched Equity Value (FCFE at WACC)', '$60m / (7.0% − 2.0%)', '$1,200.0m', '+$342.9m (+40% overvaluation!)'],
        ],
      },
      steps: [
        {
          label: '1. Compute consistent vs. mismatched equity value',
          formula: 'Consistent = $60m / (9% − 2%) vs. Mismatched = $60m / (7% − 2%)',
          substitution: '$857.1m vs. $1,200.0m',
          result: '+$342.9m (+40.0%) overstatement of equity value',
          interpretation: 'Using WACC on post-debt cash flows gives equity holders the cheap cost of debt without deducting debt’s claim properly.',
        },
        {
          label: '2. Verify the opposite mismatch (FCFF at Cost of Equity)',
          formula: 'If pre-debt FCFF of $85m is discounted at ke (9%) instead of WACC (7%)',
          substitution: '$85m / (9% − 2%) = $1,214m vs. $85m / (7% − 2%) = $1,700m',
          result: '−28.6% understatement of operating assets',
          interpretation: 'Always lock numerator claimants and denominator discount rate together.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch2-consistency-calc',
        chapterNumber: 2,
        weekNumber: 1,
        conceptId: 'approaches-consistency',
        conceptLabel: 'Cash-flow, discount-rate & currency consistency',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Catch & Quantify a Discount-Rate Mismatch',
        intro:
          'A steady-state consumer staples firm (synthetic) expects next-year FCFE of $80m growing at 3% perpetually. Its Cost of Equity (ke) is 11%, and its WACC is 8%.',
        steps: [
          {
            id: 'ch2-s1',
            kind: 'numeric',
            prompt:
              'Calculate the consistent intrinsic Equity Value (in $ millions) using the proper discount rate for FCFE.',
            unit: '$m',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 1000,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'used-wacc-on-fcfe',
                matchValue: 1600,
                matchTolerance: 5,
                message: 'Diagnostic ($1,600m): You discounted FCFE at WACC (8%) instead of Cost of Equity (11%), overvaluing equity by 60%!',
                hintToFix: 'FCFE belongs strictly to equity holders -> discount at ke (11%): $80m / (11% − 3%).',
                misconceptionTag: 'fcfe-discounted-at-wacc',
              },
            ],
            workedSolution: {
              formula: 'Equity Value = FCFE_1 / (ke − g)',
              substitution: '$80m / (11% − 3%) = $80m / 0.08',
              result: '$1,000m',
              units: '$m',
              timing: 'Present value today (t = 0)',
              interpretation: 'Using WACC (8%) would have inflated equity value to $1,600m—a classic consistency breach.',
            },
          },
          {
            id: 'ch2-s2',
            kind: 'choice',
            prompt:
              'Transfer (Currency Consistency): A colleague values a Mexican bottling company by forecasting cash flows in nominal Mexican Pesos (8% inflation embedded) and discounting them at a 7.5% USD WACC. What is the direction of the valuation error?',
            options: [
              { id: 'a', label: 'Massive OVERVALUATION — high nominal Peso growth is paired with a low-inflation USD discount rate.' },
              { id: 'b', label: 'Massive UNDERVALUATION — USD rates are always too high for emerging markets.' },
              { id: 'c', label: 'Zero error because you can convert the final number at today’s spot FX rate.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! High-inflation MXN cash flows look artificially huge when discounted at a low-inflation USD rate. Either convert cash flows using forward FX rates to USD, OR discount MXN cash flows at an MXN WACC.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Lower-inflation USD discount rates are LOWER than MXN nominal rates, so pairing MXN cash flows with USD WACC inflates present value.',
                misconceptionTag: 'currency-inflation-mismatch-direction',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Converting at the spot rate at the end does not undo discounting high-inflation future pesos at a low-inflation dollar rate.',
                misconceptionTag: 'spot-fx-fixes-mismatch-myth',
              },
            },
            workedSolution: {
              explanation:
                'Consistency requires matching currency and expected inflation in both numerator and denominator. High-inflation cash flows discounted at a low-inflation rate always overstate value.',
              keyTakeaway:
                'Always check: Currency(Cash Flows) == Currency(Discount Rate).',
            },
          },
        ],
      },
      {
        id: 'ch2-model-choice-diag',
        chapterNumber: 2,
        weekNumber: 1,
        conceptId: 'approaches-model-selection',
        conceptLabel: 'Choosing FCFF vs. FCFE vs. DDM by leverage stability',
        role: 'diagnosis',
        commuteEligible: false,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Choose the Right DCF Model for a De-Leveraging Industrial Firm',
        intro:
          'A recently spun-off industrial supplier currently carries 55% Debt-to-Capital and plans to pay down debt steadily to 25% Debt-to-Capital over the next 5 years. Should you use FCFE or FCFF as your primary intrinsic model?',
        steps: [
          {
            id: 'ch2-mc-s1',
            kind: 'choice',
            prompt: 'Which model handles shifting leverage cleanly with fewer fragile debt-schedule assumptions?',
            options: [
              { id: 'a', label: 'FCFF (Firm Valuation) — cash flows are pre-debt and you can step WACC as leverage shifts cleanly.' },
              { id: 'b', label: 'Dividend Discount Model — dividends are unaffected by debt paydown.' },
              { id: 'c', label: 'FCFE — because debt repayments do not appear in FCFE.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Correct! When debt ratios are changing sharply, FCFE requires forecasting exact annual net debt repayments and re-estimating levered ke every year; FCFF is far cleaner and less error-prone.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Heavy debt paydown directly constrains dividends, making DDM unrepresentative of cash-flow capacity.',
                misconceptionTag: 'ddm-under-deleveraging',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Net debt repayments DO appear directly in FCFE—often turning FCFE deeply negative during deleveraging.',
                misconceptionTag: 'debt-repayments-excluded-from-fcfe-myth',
              },
            },
            workedSolution: {
              explanation:
                'Use FCFF whenever leverage is high or changing significantly (like LBOs, spin-offs, or turnarounds). Use FCFE primarily when leverage is stable or for financial firms where debt is raw material.',
              keyTakeaway:
                'Changing capital structure -> default to FCFF.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'approaches-consistency',
      conceptLabel: 'Cash-flow, discount-rate & currency consistency',
      prompt:
        'What are the two most common DCF consistency errors—and which way does each bias your valuation?',
      idealAnswer:
        '(1) Discounting FCFE at WACC instead of ke overvalues equity. (2) Discounting high-inflation foreign-currency cash flows at a lower-inflation USD discount rate severely overvalues the firm.',
      misconceptionWatch:
        'Thinking you can fix a currency mismatch simply by dividing the final PV by today’s spot FX rate.',
    },
  },

  // =========================================================================
  // CHAPTER 3 (Week 2 — Skim, Flagged for Revisit)
  // =========================================================================
  {
    chapterNumber: 3,
    decisionQuestion:
      'Which accounting line items and footnotes must I inspect immediately so I do not misstate working capital, true debt, cash, or diluted share count?',
    learningObjectives: [
      'Trace a working-capital increase across the balance sheet and statement of cash flows.',
      'Locate total debt (including operating lease liabilities), cash & marketable securities, and diluted share count in a 10-K/10-Q.',
      'Spot the difference between book accounting values and economic valuation claims.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 3: Understanding Financial Statements',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 29 (~32 pages est.). Mode: Skim (flagged for revisit).',
      },
      {
        kind: 'official-resource',
        label: 'Valuation Tools Webcast #1 (Optional)',
        detail: 'Reading a 10-K efficiently for valuation inputs.',
        url: 'https://youtu.be/UzUJzdn7c2w',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Skim Briefing & WC Trace',
        detail: 'Compact accounting refresher focused strictly on valuation-critical footnotes.',
      },
    ],
    mostConsequentialTrap:
      'Using total Current Assets minus Current Liabilities (which mixes Cash and Short-Term Debt into working capital) instead of Non-Cash Working Capital, OR forgetting to include operating lease liabilities inside total debt.',
    revisitReason:
      'Revisit when you encounter complex multi-currency deferred tax assets, pension deficits, unconsolidated JVs, or convertible debt in a live 10-K.',
    lessons: [
      {
        id: 'ch3-l1',
        title: 'Compact Skim Briefing: The Four Valuation-Critical Statement Checks',
        summary:
          'You do not need an exhaustive GAAP audit in Week 2—you need four clean building blocks from the 10-K/10-Q.',
        body: [
          'For valuation, read financial statements with an economic lens: (1) Non-Cash Working Capital = (Accounts Receivable + Inventory + Other Operating Current Assets) − (Accounts Payable + Accrued Operating Liabilities), strictly excluding Cash and Short-Term Debt; (2) True Debt = Short-Term Debt + Long-Term Debt + Capitalized Operating & Finance Lease Liabilities; (3) Cash = Cash & Cash Equivalents + Short-Term Marketable Securities (noting any restricted cash); (4) Shares = Actual common shares from the 10-K/10-Q cover page (not stale weighted averages), tracking RSUs and employee options separately.',
          'Keep this chapter light on your first pass and use the 3-statement working-capital trace below to lock in the cash-flow mechanics.',
        ],
        formula: 'Non-Cash WC = (CA − Cash) − (CL − Short-Term Debt & Current Leases)',
        keyRule:
          'Asset increase = cash outflow; liability increase = cash inflow. Always strip Cash and Short-Term Debt out of Working Capital.',
      },
    ],
    workedCase: {
      title: 'Tracing a Working-Capital Shift Across All Three Statements',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'At year-end, a distributor (synthetic) extends customer payment terms from 30 to 45 days. Accounts Receivable rises by +$18m, Inventory falls by −$6m, Accounts Payable rises by +$5m, and Cash sits at $40m (up $2m).',
      table: {
        caption: 'Working-Capital Cash Impact Trace (Synthetic, $m)',
        headers: ['Working-Capital Component', 'Balance Sheet Δ', 'Cash-Flow Impact', 'Included in Non-Cash WC?'],
        rows: [
          ['Accounts Receivable', '+$18m', '−$18m (outflow)', 'Yes'],
          ['Inventory', '−$6m', '+$6m (inflow)', 'Yes'],
          ['Accounts Payable', '+$5m', '+$5m (inflow)', 'Yes'],
          ['Cash', '+$2m', 'Excluded (outcome, not driver)', 'No'],
          ['Net ΔNon-Cash WC', '+$7m', '−$7m net cash outflow', 'Total'],
        ],
      },
      steps: [
        {
          label: '1. Net change in Non-Cash WC',
          formula: 'ΔNon-Cash WC = ΔAR + ΔInv − ΔAP',
          substitution: '+$18m + (−$6m) − (+$5m) = +$7m',
          result: '+$7m WC build → −$7m cash outflow',
          interpretation: 'Even though Inventory fell and Payables rose, the $18m jump in receivables drained $7m of cash from operating cash flow.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch3-wc-statement-trace',
        chapterNumber: 3,
        weekNumber: 2,
        conceptId: 'accounting-wc-debt-trace',
        conceptLabel: 'Non-cash working capital & lease debt recognition',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Trace Non-Cash Working Capital & Identify True Debt',
        intro:
          'Inspect a manufacturing firm’s balance-sheet changes (synthetic): Accounts Receivable +$14m, Inventory +$6m, Accounts Payable +$8m, Cash +$10m, Short-Term Debt +$5m. Separately, the balance sheet lists Long-Term Debt of $300m, Short-Term Debt of $45m, and ASC 842 Operating Lease Liabilities of $55m.',
        steps: [
          {
            id: 'ch3-s1',
            kind: 'numeric',
            prompt:
              'Step 1: What is the Change in Non-Cash Working Capital (ΔNon-Cash WC) in $ millions? (Positive = cash outflow / WC increase).',
            unit: '$m',
            timingLabel: 'Annual balance-sheet change',
            inputConvention: 'Enter value in $ millions (e.g., 12)',
            expectedValue: 12,
            toleranceAbs: 0.5,
            diagnostics: [
              {
                id: 'included-cash-and-st-debt',
                matchValue: 17,
                matchTolerance: 1,
                message: 'Diagnostic ($17m): You included Cash (+$10m) and Short-Term Debt (+$5m) inside working capital!',
                hintToFix: 'Strip out Cash and Short-Term Debt: ΔNon-Cash WC = ΔAR ($14m) + ΔInv ($6m) − ΔAP ($8m).',
                misconceptionTag: 'included-cash-debt-in-wc',
              },
              {
                id: 'added-payables-instead-of-subtract',
                matchValue: 28,
                matchTolerance: 1,
                message: 'Diagnostic ($28m): You added Accounts Payable (+$8m) instead of subtracting it.',
                hintToFix: 'Higher payables are supplier credit (a cash inflow) that REDUCES working capital needed.',
                misconceptionTag: 'payables-sign-error',
              },
            ],
            workedSolution: {
              formula: 'ΔNon-Cash WC = ΔAR + ΔInventory − ΔAP',
              substitution: '$14m + $6m − $8m',
              result: '+$12m (meaning −$12m cash-flow impact)',
              units: '$m',
              timing: 'Annual period',
              interpretation: 'Cash and Short-Term Debt are financing/non-operating items and never enter Non-Cash WC.',
            },
          },
          {
            id: 'ch3-s2',
            kind: 'numeric',
            prompt:
              'Step 2: What is Total Debt (including operating leases) in $ millions for your valuation model?',
            unit: '$m',
            timingLabel: 'Latest Balance Sheet',
            inputConvention: 'Enter value in $ millions',
            expectedValue: 400,
            toleranceAbs: 1,
            diagnostics: [
              {
                id: 'omitted-leases',
                matchValue: 345,
                matchTolerance: 2,
                message: 'Diagnostic ($345m): You summed Short-Term ($45m) and Long-Term Debt ($300m), but omitted the $55m Operating Lease Liabilities.',
                hintToFix: 'Contractual lease commitments are fixed debt-like claims: $300m + $45m + $55m = $400m.',
                misconceptionTag: 'omitted-lease-debt',
              },
            ],
            workedSolution: {
              formula: 'Total Debt = ST Debt + LT Debt + Lease Liabilities',
              substitution: '$45m + $300m + $55m',
              result: '$400m',
              units: '$m',
              timing: 'Latest Balance Sheet',
              interpretation: 'Treating lease obligations consistently as debt prevents leased retailers/industrials from looking artificially unlevered.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'accounting-wc-debt-trace',
      conceptLabel: 'Non-cash working capital & lease debt recognition',
      prompt:
        'Why do you exclude Cash and Short-Term Debt from Non-Cash Working Capital, and why do Operating Lease Liabilities belong inside Total Debt?',
      idealAnswer:
        'Cash is a non-operating asset added separately at the end; short-term debt is financing handled in WACC and the debt bridge. Operating leases are contractual fixed claims just like borrowed debt.',
      misconceptionWatch:
        'Taking raw Current Assets − Current Liabilities straight off the balance sheet.',
    },
  },

  // =========================================================================
  // CHAPTER 4 (Week 2 — Close)
  // =========================================================================
  {
    chapterNumber: 4,
    decisionQuestion:
      'Which business risks belong in the discount rate (beta) for a diversified marginal investor—and which risks must be modeled in expected cash flows instead?',
    learningObjectives: [
      'Distinguish firm-specific (diversifiable) risk from market-wide (systematic) risk through the eyes of the marginal investor.',
      'Explain why CAPM prices only non-diversifiable covariance risk (beta) and contrast CAPM with multi-factor/APM models.',
      'Diagnose the mistake of adding arbitrary "risk premiums" to WACC for idiosyncratic company hazards.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 4: The Basics of Risk',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 61 (~30 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 4 & Session 7',
        detail: 'Risk: what matters and what does not; measuring relative risk (betas and alternatives).',
        url: 'https://youtu.be/oFz94rZbc4c',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Risk & CAPM Exercises',
        detail: 'Original diversifiable vs. systematic classification, CAPM calculation, and distressed/biotech transfer.',
      },
    ],
    lessons: [
      {
        id: 'ch4-l1',
        title: 'The Marginal Investor and Why Diversification Changes What Gets Priced',
        summary:
          'Risk in a discount rate is NOT total volatility—it is the risk that remains AFTER the marginal investor diversifies.',
        body: [
          'In public equity markets, the marginal investor—the investor who trades enough volume to set the market price—is an institutional or diversified portfolio holder. When a diversified investor adds one stock to a 50-stock portfolio, company-specific surprises (a single factory fire, a CEO departure, a drug trial failure) average out across holdings.',
          'What CANNOT be diversified away is macroeconomic sensitivity—exposure to recessions, interest-rate shocks, and broad market drawdowns. Therefore, risk-return models (CAPM, Arbitrage Pricing Model, Fama-French multi-factor models) reward investors in the discount rate ONLY for systematic risk.',
        ],
        formula: 'E(R_i) = R_f + β_i × (E(R_m) − R_f)    where β_i = Cov(R_i, R_m) / Var(R_m)',
        keyRule:
          'Put systematic market exposure in beta (discount rate). Put company-specific binary hazards in expected cash flows (probability-weighted outcomes).',
      },
      {
        id: 'ch4-l2',
        title: 'Why Stuffing Firm-Specific Risk Into WACC Breaks Valuation',
        summary:
          'Adding "+4% for execution risk" to WACC is lazy, arbitrary, and compounds exponentially against distant cash flows in ways that rarely match the actual hazard.',
        body: [
          'Suppose a single-product medtech company faces a 30% chance of FDA denial next year, after which it survives and grows steadily if approved. If you hike its discount rate by +5% forever, you punish Year 10 cash flows massively while barely reflecting the 30% Year-1 wipeout—and you cannot tell a PM what probability of failure your number implies.',
          'The disciplined buy-side approach: use a clean systematic discount rate for the going-concern cash flows, and multiply by the 70% approval probability (or build explicit scenarios / decision tree). Now both your risk-free assumption and your binary odds are transparent and testable!',
        ],
        keyRule:
          'Never hide a discrete operational probability inside an arbitrary WACC fudge factor.',
      },
    ],
    workedCase: {
      title: 'Separating Systematic Risk from Diversifiable Risk in a Specialty Manufacturer',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A US aerospace parts supplier (synthetic) faces four distinct risks: (1) global recession cutting airline passenger miles, (2) a pending lawsuit over one defective valve batch, (3) rising US interest rates slowing commercial aircraft orders, and (4) dependence on one aging foundry in Ohio.',
      table: {
        caption: 'Risk Routing Table — Discount Rate vs. Expected Cash Flows (Synthetic)',
        headers: ['Risk Factor', 'Type', 'Where It Belongs in DCF'],
        rows: [
          ['Global recession cutting airline demand', 'Systematic (Market)', 'Beta / Discount Rate (affects broad economy)'],
          ['Pending single-batch valve lawsuit', 'Firm-Specific (Diversifiable)', 'Expected Cash Flows (deduct expected settlement PV)'],
          ['Macro rate hike slowing aircraft orders', 'Systematic (Market)', 'Beta / Discount Rate (broad cyclical exposure)'],
          ['Single Ohio foundry outage risk', 'Firm-Specific (Diversifiable)', 'Expected Cash Flows (insurance / contingency CapEx / scenario)'],
        ],
      },
      steps: [
        {
          label: '1. Route systematic vs. firm-specific risks cleanly',
          result: 'Items 1 & 3 drive operating beta; Items 2 & 4 enter expected cash flows or scenarios.',
          interpretation: 'This keeps WACC grounded in market pricing while explicitly accounting for real company hazards in cash flows.',
        },
        {
          label: '2. Quantify the lawsuit in expected cash flows instead of WACC',
          formula: 'Expected Settlement Deduction = P(Lose) × Settlement PV',
          substitution: 'If 40% probability of $50m settlement → deduct $20m expected PV directly from equity/firm value',
          result: '−$20m transparent expected cash-flow hit',
          interpretation: 'A PM can directly challenge the 40% odds or $50m severity—unlike an opaque "+150 bps WACC bump".',
        },
      ],
    },
    exercises: [
      {
        id: 'ch4-diversifiable-vs-market',
        chapterNumber: 4,
        weekNumber: 2,
        conceptId: 'risk-diversifiable-vs-systematic',
        conceptLabel: 'Diversifiable vs. systematic risk routing',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Route Company-Specific vs. Market Risk Correctly',
        intro:
          'A publicly traded US regional logistics company (synthetic, owned 82% by diversified institutional funds) faces two major uncertainties: (1) a 25% chance of losing its single largest retail contract next year, and (2) high sensitivity of freight volumes to US GDP recessions.',
        steps: [
          {
            id: 'ch4-s1',
            kind: 'choice',
            prompt:
              'Step 1: How should a buy-side analyst incorporate BOTH risks into a DCF valuation?',
            options: [
              {
                id: 'a',
                label: 'Reflect freight cyclicality in the operating Beta (discount rate), and reflect the 25% contract-loss hazard in expected cash flows / scenarios.',
              },
              {
                id: 'b',
                label: 'Add +3.0% to WACC for the contract-loss risk AND leave expected revenues at 100% contract retention.',
              },
              {
                id: 'c',
                label: 'Ignore the 25% contract-loss risk completely because diversified investors can diversify it away.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Diversifiable risk does NOT vanish from EXPECTED cash flows—it simply does not earn an extra risk premium in the discount rate. Model the 25% hit in expected cash flows, and capture GDP cyclicality in beta.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Stuffing a binary 25% customer-loss risk into WACC distorts multi-year discounting and hides the true expected revenue drop.',
                misconceptionTag: 'stuffing-idiosyncratic-risk-into-wacc',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Crucial subtlety! Diversification eliminates the EXTRA DISCOUNT-RATE PENALTY for firm-specific variance, NOT the downward drag on expected cash flows from a 25% loss probability!',
                misconceptionTag: 'ignoring-expected-cashflow-loss',
              },
            },
            workedSolution: {
              explanation:
                'Diversification removes firm-specific risk from the discount rate, never from expected cash flows. A 25% chance of losing $40m reduces expected cash flow by $10m even for a fully diversified investor.',
              keyTakeaway:
                'Diversifiable downside STILL lowers expected cash flows—it just does not raise beta.',
            },
          },
          {
            id: 'ch4-s2',
            kind: 'numeric',
            prompt:
              'Step 2 (CAPM Calculation): If the US 10-year risk-free rate is 4.2%, the equity risk premium is 4.8%, and the logistics firm’s equity beta is 1.25, what is its CAPM Cost of Equity (in %)?',
            unit: '%',
            timingLabel: 'Forward annual required equity return',
            inputConvention: 'Enter percentage (e.g., 10.2)',
            expectedValue: 10.2,
            toleranceAbs: 0.05,
            acceptDecimalForPercent: true,
            diagnostics: [
              {
                id: 'forgot-rf',
                matchValue: 6.0,
                matchTolerance: 0.1,
                message: 'Diagnostic (6.0%): You computed Beta × ERP (1.25 × 4.8%) but forgot to add the 4.2% Risk-Free Rate.',
                hintToFix: 'ke = Rf + β × ERP = 4.2% + 6.0% = 10.2%.',
                misconceptionTag: 'capm-omitted-rf',
              },
              {
                id: 'subtracted-rf-from-erp',
                matchValue: 4.95,
                matchTolerance: 0.1,
                message: 'Diagnostic (4.95%): You subtracted Rf from ERP (4.8% − 4.2%) as if 4.8% were the total market return E(Rm). ERP is ALREADY (E(Rm) − Rf)!',
                hintToFix: 'Do not subtract Rf from an Equity Risk Premium: ke = 4.2% + 1.25 × 4.8% = 10.2%.',
                misconceptionTag: 'subtracted-rf-from-erp',
              },
            ],
            workedSolution: {
              formula: 'ke = Rf + β × ERP',
              substitution: '4.2% + 1.25 × 4.8% = 4.2% + 6.0%',
              result: '10.20%',
              units: '%',
              timing: 'Annual forward cost of equity',
              interpretation: 'Because beta > 1.0, diversified equity holders demand 1.25x the market risk premium above the risk-free rate.',
            },
          },
        ],
      },
      {
        id: 'ch4-transfer-private-owner',
        chapterNumber: 4,
        weekNumber: 2,
        conceptId: 'risk-marginal-investor-transfer',
        conceptLabel: 'When the marginal investor is NOT diversified (transfer)',
        role: 'transfer',
        commuteEligible: false,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Transfer: Public Institutional Stock vs. Concentrated Private Founder',
        intro:
          'A biotech/fintech company has high total stock volatility (σ = 60%) but low correlation with the S&P 500 (R = 0.25, market σ = 15%, so market beta β = 0.25 × 60/15 = 1.00). Compare how a diversified public fund versus an undiversified private buyer holding 100% of their net worth in this business views its risk.',
        steps: [
          {
            id: 'ch4-tr-s1',
            kind: 'judgment',
            prompt:
              'Explain in 2–3 sentences why the diversified public marginal investor prices β = 1.00 while the undiversified private buyer demands a much higher discount rate (Total Beta = β / R = 4.00).',
            minRationaleHint: 'Contrast diversified portfolio marginal risk (market beta) vs. stand-alone total variance borne by a concentrated owner.',
            rubricCriteria: [
              'Explains that a diversified fund diversifies away the 75% idiosyncratic variance, pricing only market beta (1.00).',
              'Explains that a concentrated private buyer bears 100% of stand-alone volatility, scaling beta up by 1/R (Total Beta = 1.00 / 0.25 = 4.00).',
              'Connects this to why the exact same business can be worth more to a public diversified acquirer than to a solo private buyer (foreshadowing Ch 24).',
            ],
            modelRationale:
              'A diversified institutional investor eliminates the idiosyncratic 75% of variance across their portfolio and cares only about market covariance (β = 1.00). A solo private buyer whose entire net worth sits inside the company cannot diversify, so they bear full stand-alone volatility—effectively requiring Total Beta = β / R = 4.00 and paying a significantly lower price.',
            alternativeDefensibleAnswers: [
              'Also valid to note the crypto-founder parallel: a concentrated token founder holding 90% of net worth in one protocol bears total variance rather than market beta alone.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'risk-diversifiable-vs-systematic',
      conceptLabel: 'Diversifiable vs. systematic risk routing',
      prompt:
        'A colleague says, "Since an FDA clinical-trial failure is diversifiable risk, we don’t need to reflect it in our valuation." What is right and what is dangerously wrong about that statement?',
      idealAnswer:
        'Right: it does NOT belong in the discount rate (beta/WACC) for a diversified marginal investor. Wrong: it MUST still be reflected in EXPECTED cash flows (weighting approval vs. failure outcomes), because a 50% chance of $0 cuts expected value in half!',
      misconceptionWatch:
        'Either stuffing binary company risk into WACC, or omitting it from expected cash flows altogether.',
    },
  },
];
