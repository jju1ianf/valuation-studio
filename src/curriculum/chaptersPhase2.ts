import type { ChapterContent } from '../types';

/**
 * Phase 2: Discount Rates (Weeks 3 & 4)
 * Chapters 7 (Close) and 8 (Close).
 */
export const CHAPTERS_PHASE_2: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 7 (Week 3 — Close)
  // =========================================================================
  {
    chapterNumber: 7,
    decisionQuestion:
      'What is the true default-free risk-free rate in my forecast currency, how do I measure company-level country risk exposure, and how do I defend a dated equity risk premium?',
    learningObjectives: [
      'Derive a default-adjusted risk-free rate for any forecast currency by stripping sovereign default spread from local government bond yields.',
      'Compare two companies incorporated in the exact same country whose revenue geographies imply very different country risk premiums.',
      'Contrast historical ERPs with forward-looking implied ERPs and document a dated, defensible ERP source.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 7: Riskless Rates and Risk Premiums',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 157 (~32 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 4 (review), 5 & 6',
        detail: 'Risk-free rates across currencies, historical vs. implied ERP, company exposure to country risk.',
        url: 'https://youtu.be/1wyr2R471Dc',
      },
      {
        kind: 'official-resource',
        label: 'Damodaran Datasets: ERP & Country Risk Premiums',
        detail: 'Annual & monthly implied ERP and sovereign default spread tables (updated each January).',
        url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Discount-Rate Cases',
        detail: 'Original currency Rf exercise, dual-firm country-risk comparison, and implied ERP defense.',
      },
    ],
    lessons: [
      {
        id: 'ch7-l1',
        title: 'Building a True Risk-Free Rate in Any Currency',
        summary:
          'A risk-free asset must have zero default risk AND zero reinvestment risk—so not every government bond qualifies.',
        body: [
          'Your risk-free rate depends on the CURRENCY of your cash-flow forecast, NOT the country where the company is headquartered. If you value a Mexican or Brazilian company in US Dollars, you start with the US 10-year Treasury yield (assuming negligible sovereign default risk).',
          'If you value that same company in local currency (say Brazilian Reais, BRL) where the 10-year local sovereign bond yields 12.2% and Brazil’s sovereign default spread (from sovereign rating or CDS) is 2.4%, the bond yield is NOT risk-free—it includes 2.4% of sovereign default compensation. Strip the default spread out: BRL Risk-Free Rate = 12.2% − 2.4% = 9.8%.',
        ],
        formula: 'Rf(local currency) = Local 10Y Sovereign Bond Yield − Sovereign Default Spread',
        keyRule:
          'Never double-count sovereign default risk by leaving it inside Rf AND adding a country risk premium inside ERP.',
      },
      {
        id: 'ch7-l2',
        title: 'Country Risk Follows Operations & Revenue, Not Corporate Domicile',
        summary:
          'Two firms incorporated on the exact same street can have radically different country risk exposures.',
        body: [
          'A lazy shortcut in emerging-market valuation is assigning a company the country risk premium of its country of incorporation. Consider two firms incorporated in Brazil: Firm A is a domestic Brazilian electric utility earning 100% of revenue in Brazil; Firm B is an iron-ore exporter earning 85% of its revenue in USD/EUR global markets and only 15% domestically.',
          'Damodaran computes a company’s Country Risk Premium (CRP) by weighting each operating region’s CRP by the share of revenue (or operating assets/production risk where supply disruption dominates). Meanwhile, for the base Mature Market Equity Risk Premium, forward-looking **Implied ERP** (backing out the IRR that equates current S&P 500 market level to expected dividends + buybacks) beats backward-looking historical spreads because it adapts dynamically to crises and rate regimes—and must ALWAYS be dated.',
        ],
        formula: 'Company ERP = Mature Market ERP + Σ (Region Revenue Share_j × Country Risk Premium_j)',
        keyRule:
          'Always date your ERP and cite its methodology (implied vs. historical); weight country risk by where the business actually earns revenue and operates.',
      },
    ],
    workedCase: {
      title: 'Two Firms Incorporated in the Same Country, Different Risk Premiums',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'Suppose Mature Market (US) Implied ERP = 4.6% (dated Dec 2026) and Country X’s Country Risk Premium = 3.2% (built from 2.2% sovereign default spread × 1.45 relative equity-to-bond volatility). Compare two firms both incorporated in Country X (valued in USD, US 10Y Rf = 4.2%): Domestic Grid Utility (100% Country X revenue) vs. Global Precision Castings (20% Country X, 80% US/Germany revenue).',
      table: {
        caption: 'Same Country of Incorporation, Divergent Revenue Exposure (Synthetic)',
        headers: ['Company', 'Country X Rev %', 'Weighted CRP', 'Total Company ERP'],
        rows: [
          ['Domestic Grid Utility', '100%', '1.00 × 3.20% = 3.20%', '4.60% + 3.20% = 7.80%'],
          ['Global Precision Castings', '20%', '0.20 × 3.20% = 0.64%', '4.60% + 0.64% = 5.24%'],
        ],
      },
      steps: [
        {
          label: '1. Contrast total ERP by revenue geography',
          formula: 'Total ERP = Mature ERP + Revenue-Weighted CRP',
          substitution: '7.80% vs. 5.24% (a 256 bps gap despite identical corporate headquarters)',
          result: '256 bps lower ERP for the global exporter',
          interpretation: 'Check production risk too: if Global Precision Castings has 100% of its factories in Country X and faces expropriation or power-grid risk, revenue weight alone may understate exposure.',
        },
        {
          label: '2. Translate the ERP gap into Cost of Equity (at β = 1.0)',
          formula: 'ke = US Rf (4.20%) + 1.0 × Total ERP',
          substitution: 'Domestic Grid: 12.00% vs. Global Castings: 9.44%',
          result: '256 bps lower USD discount rate for global revenue base',
          interpretation: 'Using corporate domicile blindly would have penalized Global Castings by 256 bps on every future cash flow.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch7-rf-currency-country',
        chapterNumber: 7,
        weekNumber: 3,
        conceptId: 'discount-rf-crp-erp',
        conceptLabel: 'Currency risk-free rate, revenue-weighted CRP & dated ERP',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Choose Default-Adjusted Rf & Revenue-Weighted ERP',
        intro:
          'You are valuing two manufacturing companies incorporated in Brazil (synthetic teaching figures, dated Dec 2026): (1) Local Cement Co. (100% Brazil revenue) and (2) Global Aircraft Parts Co. (30% Brazil revenue, 70% US/Europe revenue). Brazil’s 10-year BRL government bond yields 11.8%, Brazil’s sovereign default spread is 2.3%, US 10-year Treasury yields 4.2%, Mature Market Implied ERP is 4.5%, and Brazil’s Country Risk Premium (CRP) is 3.0%.',
        contextTable: {
          caption: 'Sovereign & Market Inputs (Synthetic, Dated Dec 2026)',
          headers: ['Input', 'Value'],
          rows: [
            ['Brazil 10Y BRL Gov Bond Yield', '11.8%'],
            ['Brazil Sovereign Default Spread', '2.3%'],
            ['US 10Y Treasury Yield (USD)', '4.2%'],
            ['Mature Market Implied ERP', '4.5%'],
            ['Brazil Country Risk Premium (CRP)', '3.0%'],
          ],
        },
        steps: [
          {
            id: 'ch7-s1',
            kind: 'numeric',
            prompt:
              'Step 1: If you build your cash-flow forecast in Brazilian Reais (BRL), what is the default-adjusted BRL risk-free rate (in %)?',
            unit: '%',
            timingLabel: 'Spot Dec 2026 (BRL)',
            inputConvention: 'Enter percentage (e.g., 9.5)',
            expectedValue: 9.5,
            toleranceAbs: 0.05,
            acceptDecimalForPercent: true,
            diagnostics: [
              {
                id: 'raw-sovereign-yield',
                matchValue: 11.8,
                matchTolerance: 0.1,
                message: 'Diagnostic (11.8%): You used the raw Brazilian government bond yield without stripping out the 2.3% sovereign default spread.',
                hintToFix: 'Rf(BRL) = 11.8% − 2.3% = 9.5%.',
                misconceptionTag: 'unadjusted-sovereign-rf',
              },
              {
                id: 'used-usd-rf-for-brl',
                matchValue: 4.2,
                matchTolerance: 0.1,
                message: 'Diagnostic (4.2%): That is the USD risk-free rate! A BRL forecast needs a BRL risk-free rate reflecting BRL expected inflation.',
                hintToFix: 'Use Brazil 10Y yield minus sovereign default spread: 11.8% − 2.3% = 9.5%.',
                misconceptionTag: 'wrong-currency-rf',
              },
            ],
            workedSolution: {
              formula: 'Rf(BRL) = BRL 10Y Sovereign Yield − Sovereign Default Spread',
              substitution: '11.8% − 2.3%',
              result: '9.50%',
              units: '%',
              timing: 'Spot Dec 2026 (BRL nominal)',
              interpretation: 'Stripping the 2.3% default spread isolates pure BRL time value + inflation expectation without double-counting default risk.',
            },
          },
          {
            id: 'ch7-s2',
            kind: 'numeric',
            prompt:
              'Step 2: What is the revenue-weighted Total Equity Risk Premium (Mature ERP + Company CRP, in %) for Global Aircraft Parts Co. (30% Brazil, 70% US/Europe)?',
            unit: '%',
            timingLabel: 'Spot Dec 2026',
            inputConvention: 'Enter percentage (e.g., 5.4)',
            expectedValue: 5.4,
            toleranceAbs: 0.05,
            acceptDecimalForPercent: true,
            diagnostics: [
              {
                id: 'assigned-100pct-domicile-crp',
                matchValue: 7.5,
                matchTolerance: 0.1,
                message: 'Diagnostic (7.5%): You assigned 100% of Brazil’s 3.0% CRP based on incorporation domicile instead of weighting by its 30% Brazil revenue share.',
                hintToFix: 'Company CRP = 30% × 3.0% = 0.9%. Add to Mature ERP (4.5%) -> 5.4%.',
                misconceptionTag: 'domicile-instead-of-revenue-crp',
              },
              {
                id: 'crp-only-omitted-mature-erp',
                matchValue: 0.9,
                matchTolerance: 0.05,
                message: 'Diagnostic (0.9%): That is only the incremental Country Risk Premium (30% × 3.0%); add the 4.5% Mature Market ERP.',
                hintToFix: 'Total ERP = 4.5% + 0.9% = 5.4%.',
                misconceptionTag: 'omitted-mature-erp',
              },
            ],
            workedSolution: {
              formula: 'Total ERP = Mature ERP + (Brazil Rev Share × Brazil CRP)',
              substitution: '4.5% + (0.30 × 3.0%) = 4.5% + 0.9%',
              result: '5.40%',
              units: '%',
              timing: 'Dec 2026 forward ERP',
              interpretation: 'Global Aircraft Parts Co. carries a 5.4% ERP versus 7.5% for Local Cement Co., despite identical Brazilian incorporation.',
            },
          },
          {
            id: 'ch7-s3',
            kind: 'judgment',
            prompt:
              'Step 3 (PM Defense): Why should you prefer a dated forward-looking Implied ERP over a 100-year historical arithmetic average ERP—and what one detail about Global Aircraft Parts Co.’s operations could make 30% revenue weighting too low?',
            minRationaleHint: 'Address backward-looking noise/regime shift in historical ERP + manufacturing/supply-chain concentration risk in Brazil.',
            rubricCriteria: [
              'Explains that historical ERPs have large standard errors, depend heavily on time window/geometric vs. arithmetic choice, and lag market crises, whereas Implied ERP is forward-looking and reflects current prices.',
              'Notes that ERP must be explicitly dated because market risk aversion shifts over time.',
              'Identifies production/factory concentration risk: if 100% of plants/labor/export infrastructure sit inside Brazil, local operational/political risk exceeds its 30% revenue weight.',
            ],
            modelRationale:
              'Historical ERPs suffer from wide estimation noise and look backward (actually FALLING after a market crash, when investors demand MORE risk premium), whereas a dated Implied ERP reflects forward-looking risk pricing right now. For Global Aircraft Parts, revenue weighting (30%) could understate country risk if 100% of its factories sit in Brazil and face local taxation, labor, or export-control disruption.',
            alternativeDefensibleAnswers: [
              'Valid to also mention checking sovereign-bond-spread lambda or using a blended revenue + operating-asset geographic weight.',
            ],
          },
        ],
      },
      {
        id: 'ch7-diag-double-sovereign',
        chapterNumber: 7,
        weekNumber: 3,
        conceptId: 'discount-sovereign-double-count',
        conceptLabel: 'Diagnosing sovereign default double-counting & fintech currency transfer',
        role: 'diagnosis',
        commuteEligible: false,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Error Diagnosis & Transfer: Sovereign Double-Counting in a LatAm Fintech',
        intro:
          'An analyst values a Mexican digital payments fintech in Mexican Pesos (MXN). They set Rf = 9.8% (raw Mexican 10Y sovereign bond yield, which includes a 1.5% sovereign default spread) AND add Mexico’s 2.2% Country Risk Premium on top of the 4.5% US ERP (using β = 1.1).',
        steps: [
          {
            id: 'ch7-diag-s1',
            kind: 'choice',
            prompt:
              'What exact error did the analyst commit in this MXN cost of equity—and how does it bias the valuation?',
            options: [
              { id: 'a', label: 'They DOUBLE-COUNTED Mexico’s sovereign default risk—once inside the raw 9.8% bond yield and again inside the 2.2% CRP—pushing ke too high and undervaluing the fintech.' },
              { id: 'b', label: 'They omitted inflation from the MXN risk-free rate.' },
              { id: 'c', label: 'No error: sovereign bond yields are always risk-free in local currency because governments can print money.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Sharp catch! Strip the 1.5% sovereign default spread out first (true MXN Rf = 8.3%), THEN add company-weighted CRP through ERP.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'The 9.8% MXN bond yield ALREADY embeds expected Mexican inflation; the problem is it ALSO embeds 1.5% default spread.',
                misconceptionTag: 'confused-inflation-with-default-spread',
              },
              c: {
                verdict: 'misconception',
                feedback: 'History shows governments DO default or restructure local-currency debt (or trigger hyperinflation); Damodaran always strips sovereign default spread from non-Aaa bond yields.',
                misconceptionTag: 'local-sovereign-always-riskfree-myth',
              },
            },
            workedSolution: {
              explanation:
                'True MXN Rf = 9.8% − 1.5% = 8.3%. Leaving the 1.5% spread inside Rf while also adding CRP into ERP penalizes the company twice for country risk.',
              keyTakeaway:
                'Always strip sovereign default spread from local bond yields BEFORE adding CRP.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'discount-rf-crp-erp',
      conceptLabel: 'Currency risk-free rate, revenue-weighted CRP & dated ERP',
      prompt:
        'How do you estimate a local-currency risk-free rate when the sovereign has default risk, and why do you weight CRP by revenue/operations rather than headquarters?',
      idealAnswer:
        'Subtract the sovereign’s local-currency default spread from the 10-year local government bond yield. Weight CRP by revenue/operating geography because a firm’s cash-flow exposure comes from where it sells and produces, not where its corporate charter is filed.',
      misconceptionWatch:
        'Using USD Rf for a local-currency DCF, or leaving sovereign default spread inside Rf while also adding CRP to ERP.',
    },
  },

  // =========================================================================
  // CHAPTER 8 (Week 4 — Close)
  // =========================================================================
  {
    chapterNumber: 8,
    decisionQuestion:
      'How do I build a bottom-up levered beta, estimate marginal after-tax cost of debt, and compute WACC with market-value weights—without falling for book-weight or pre-tax traps?',
    learningObjectives: [
      'Unlever peer equity betas to isolate operating business risk and relever using the target company’s market-value D/E ratio.',
      'Estimate pre-tax cost of debt via bond yields or synthetic interest-coverage ratings, and convert to after-tax cost of debt using the marginal tax rate.',
      'Calculate WACC with market-value weights (including lease liabilities in debt) and diagnose book-weight or pre-tax cost-of-debt errors.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 8: Estimating Risk Parameters and Costs of Financing',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 189 (~52 pages est.). Mode: Close.',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 7 & 8',
        detail: 'Bottom-up betas, synthetic credit ratings, cost of debt, and WACC.',
        url: 'https://youtu.be/FT7ZfG6Abzg',
      },
      {
        kind: 'official-resource',
        label: 'Damodaran Spreadsheets: levbeta.xls, ratings.xls, wacccalc.xls',
        detail: 'Official templates for bottom-up betas, synthetic ratings, and cost of capital.',
        url: 'https://pages.stern.nyu.edu/~adamodar/pc/wacccalc.xls',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Beta & WACC Cases',
        detail: 'Original unlever/relever problem, book-weight/pre-tax WACC error diagnosis, and multi-segment transfer.',
      },
    ],
    lessons: [
      {
        id: 'ch8-l1',
        title: 'Bottom-Up Betas: Unlever Peers, Relever to Your Company',
        summary:
          'Single-stock regression betas are noisy and backward-looking; bottom-up peer betas average out noise and reflect today’s leverage.',
        body: [
          'Take a comparable group of publicly traded peers in the same operating business. Compute their average/median equity beta and average/median market Debt-to-Equity ratio, then strip out peer financial leverage using the Hamada formula: β_unlevered = β_levered / [1 + (1 − t) × (D/E)_peers]. (If peers hold large cash piles, divide by (1 − Cash/Firm Value) to obtain pure-play operating beta.)',
          'Next, apply your target company’s OWN market-value Debt-to-Equity ratio (with leases included in debt!) and marginal tax rate: β_levered = β_unlevered × [1 + (1 − t) × (D/E)_company]. For a multi-segment conglomerate, take a value-weighted average of each division’s unlevered beta before relevering.',
        ],
        formula: 'β_U = β_L / [1 + (1 − t)(D/E)]    |    β_L(target) = β_U × [1 + (1 − t)(D/E)_target]',
        keyRule:
          'Always use MARKET values of debt and equity—both when unlevering peers and when relevering your target company.',
      },
      {
        id: 'ch8-l2',
        title: 'Cost of Debt & Market-Value WACC: Three Common Breakdowns',
        summary:
          'Book weights, historical coupon rates, and pre-tax cost of debt silently corrupt WACC in thousands of real analyst models.',
        body: [
          'First, cost of debt is the marginal rate the firm would pay to borrow long-term TODAY—never the historical coupon printed on old bonds. If the company lacks liquid traded bonds or an agency rating, compute its Interest Coverage Ratio (EBIT / Interest Expense), map it to a synthetic credit rating spread, and add that spread to the risk-free rate.',
          'Second, interest is tax-deductible, so multiply pre-tax cost of debt by (1 − marginal tax rate)—provided the firm actually has positive EBIT to absorb the tax shield! Third, weight equity and debt by MARKET VALUES (Market Cap and Market Value of Debt + Leases). Book equity reflects historical accounting accumulation and almost always understates true equity weight, artificially dragging WACC too low.',
        ],
        formula: 'WACC = [E / (D + E)] × ke + [D / (D + E)] × kd × (1 − t_marginal)',
        keyRule:
          'Market weights + marginal current kd + marginal tax rate. If EBIT < Interest Expense, the tax shield shrinks proportionally!',
      },
    ],
    workedCase: {
      title: 'Full Bottom-Up Beta & Market-Value WACC Walkthrough',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A US industrial valve manufacturer (synthetic) has Market Cap = $1,200m (Book Equity = $450m), Market Value of Debt (incl. leases) = $300m, Marginal Tax Rate = 25%, US Rf = 4.2%, ERP = 4.8%. Four operating peers average a levered beta of 1.24 at an average D/E of 40% (25% tax). The company’s EBIT/Interest coverage of 8.5x maps to a synthetic A− spread of +1.6% over Rf.',
      table: {
        caption: 'Bottom-Up WACC Build vs. Common Errors (Synthetic)',
        headers: ['Step / Comparison', 'Calculation', 'Result'],
        rows: [
          ['1. Peer Unlevered Beta', '1.24 / [1 + (1 − 0.25)(0.40)] = 1.24 / 1.30', '0.954'],
          ['2. Target Levered Beta (D/E = 300/1200 = 0.25)', '0.954 × [1 + 0.75 × 0.25] = 0.954 × 1.1875', '1.133'],
          ['3. Cost of Equity (ke)', '4.20% + 1.133 × 4.80%', '9.64%'],
          ['4. After-Tax Cost of Debt', '(4.20% + 1.60%) × (1 − 0.25) = 5.80% × 0.75', '4.35%'],
          ['5. Market-Weighted WACC (80% E / 20% D)', '0.80 × 9.64% + 0.20 × 4.35%', '8.58%'],
          ['Error Check A: Book Weights (60% E / 40% D)', '0.60 × 9.64% + 0.40 × 4.35%', '7.52% (−106 bps too low!)'],
          ['Error Check B: Pre-Tax Kd (5.80%)', '0.80 × 9.64% + 0.20 × 5.80%', '8.87% (+29 bps too high!)'],
        ],
      },
      steps: [
        {
          label: '1. Verify why book weights distort WACC downward',
          result: '7.52% (book) vs. 8.58% (market)',
          interpretation: 'Because market equity ($1,200m) is far above book equity ($450m), book weights falsely treat the firm as 40% debt-funded instead of 20%, artificially lowering WACC by 106 bps and inflating DCF value!',
        },
        {
          label: '2. Verify why pre-tax Kd distorts WACC upward',
          result: '8.87% (pre-tax Kd) vs. 8.58% (after-tax Kd)',
          interpretation: 'Omitting the marginal interest tax shield overstates WACC by 29 bps, penalizing profitable levered firms.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch8-bottomup-wacc',
        chapterNumber: 8,
        weekNumber: 4,
        conceptId: 'discount-bottomup-beta-wacc',
        conceptLabel: 'Bottom-up beta, synthetic Kd & market-weight WACC',
        role: 'calculation',
        commuteEligible: true,
        estimatedMinutes: 5,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Unlever Peer Beta, Relever & Compute Market-Value WACC',
        intro:
          'You are valuing Granite Filtration Systems (synthetic). Operating peers have an average levered beta of 1.30 and an average D/E ratio of 0.40 (tax rate = 25%). Granite has Market Equity = $1,600m (Book Equity = $600m), Market Debt (incl. leases) = $400m (so market D/E = 0.25), Marginal Tax Rate = 25%, US Rf = 4.0%, ERP = 5.0%. Granite’s interest coverage implies a synthetic BBB+ borrowing spread of +2.0% over Rf (pre-tax Kd = 6.0%).',
        contextTable: {
          caption: 'Granite Filtration Systems — Capital Structure & Risk Inputs (Synthetic)',
          headers: ['Input', 'Value'],
          rows: [
            ['Peer Avg Levered Beta / Peer D/E', '1.30 / 0.40'],
            ['Granite Market Equity / Book Equity', '$1,600m / $600m'],
            ['Granite Market Debt (incl. leases)', '$400m (Market D/E = 0.25)'],
            ['Marginal Tax Rate', '25%'],
            ['US 10Y Rf / Implied ERP', '4.0% / 5.0%'],
            ['Pre-Tax Cost of Debt (Rf + 2.0% spread)', '6.0%'],
          ],
        },
        variantTemplateId: 'w4-wacc-market-weights',
        steps: [
          {
            id: 'ch8-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Unlever the peer beta (1.30 at D/E = 0.40, tax = 25%) to obtain the pure operating unlevered beta.',
            unit: 'x',
            timingLabel: 'Operating business risk',
            inputConvention: 'Enter beta to 2 decimals (e.g., 1.00)',
            expectedValue: 1.0,
            toleranceAbs: 0.02,
            diagnostics: [
              {
                id: 'forgot-tax-shield-unlever',
                matchValue: 0.93,
                matchTolerance: 0.02,
                message: 'Diagnostic (0.93): You divided by (1 + D/E = 1.40) without multiplying D/E by (1 − tax rate = 0.75).',
                hintToFix: 'β_U = 1.30 / [1 + (1 − 0.25) × 0.40] = 1.30 / 1.30 = 1.00.',
                misconceptionTag: 'beta-omitted-tax-shield',
              },
            ],
            workedSolution: {
              formula: 'β_U = β_L / [1 + (1 − t)(D/E)]',
              substitution: '1.30 / [1 + (0.75 × 0.40)] = 1.30 / 1.30',
              result: '1.00',
              units: 'beta (dimensionless)',
              timing: 'Current operating risk',
              interpretation: 'Stripping out peer leverage reveals an unlevered business beta of exactly 1.00.',
            },
          },
          {
            id: 'ch8-s2',
            kind: 'numeric',
            prompt:
              'Step 2: Relever β_U = 1.00 to Granite’s market D/E (0.25, tax = 25%), compute Cost of Equity (ke), and calculate Granite’s Market-Value WACC (in %).',
            unit: '%',
            timingLabel: 'Forward annual WACC',
            inputConvention: 'Enter percentage to 2 decimals (e.g., 8.85)',
            expectedValue: 8.85,
            toleranceAbs: 0.06,
            acceptDecimalForPercent: true,
            diagnostics: [
              {
                id: 'used-book-weights',
                matchValue: 7.76,
                matchTolerance: 0.08,
                message: 'Diagnostic (~7.76%): You weighted WACC using Book Equity ($600m, 60% E / 40% D) instead of Market Equity ($1,600m, 80% E / 20% D)!',
                hintToFix: 'Use market weights: E/(D+E) = 1600/2000 = 80%, D/(D+E) = 400/2000 = 20%.',
                misconceptionTag: 'wacc-book-weights',
              },
              {
                id: 'used-pretax-kd',
                matchValue: 9.15,
                matchTolerance: 0.08,
                message: 'Diagnostic (9.15%): You used the 6.0% pre-tax cost of debt instead of after-tax Kd = 6.0% × (1 − 25%) = 4.50%.',
                hintToFix: 'WACC = 0.80 × 9.9375% + 0.20 × 4.50% = 8.85%.',
                misconceptionTag: 'wacc-pretax-debt',
              },
            ],
            workedSolution: {
              formula: 'β_L = β_U[1 + (1−t)(D/E)]; ke = Rf + β_L·ERP; WACC = w_E·ke + w_D·kd(1−t)',
              substitution: 'β_L = 1.00 × [1 + 0.75 × 0.25] = 1.1875; ke = 4.0% + 1.1875 × 5.0% = 9.9375%; kd(1−t) = 6.0% × 0.75 = 4.50%; WACC = 0.80(9.9375%) + 0.20(4.50%) = 7.95% + 0.90%',
              result: '8.85%',
              units: '%',
              timing: 'Forward annual WACC',
              interpretation: 'Market-value weights (80% equity / 20% debt) and the marginal 25% interest tax shield give a clean 8.85% WACC.',
            },
          },
        ],
      },
      {
        id: 'ch8-diag-broken-wacc',
        chapterNumber: 8,
        weekNumber: 4,
        conceptId: 'discount-wacc-error-diagnosis',
        conceptLabel: 'Diagnosing book weights & pre-tax Kd in an analyst WACC',
        role: 'diagnosis',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Diagnose Two Errors in a Colleague’s WACC Sheet',
        intro:
          'A junior analyst hands you a WACC calculation for a software-enabled industrial firm (Market Cap $4.0B, Book Equity $0.8B, Debt $1.0B, Pre-tax Kd 6.0%, Marginal Tax 25%, ke 10.0%). Their spreadsheet reports WACC = 7.78% using weights 44.4% Equity / 55.6% Debt and 6.0% cost of debt.',
        steps: [
          {
            id: 'ch8-diag-s1',
            kind: 'choice',
            prompt: 'Which two errors explain why the colleague’s 7.78% WACC is wrong—and which direction is the net bias?',
            options: [
              {
                id: 'a',
                label: 'They used Book Equity weights ($0.8B vs $1.0B debt) AND pre-tax Kd (6.0% instead of 4.5%). The book-weight error dominates, making 7.78% far TOO LOW vs. true market-weight WACC (8.90%).',
              },
              {
                id: 'b',
                label: 'The two errors cancel out, so 7.78% is close enough to use.',
              },
              {
                id: 'c',
                label: 'Book weights are preferred for mature firms because stock prices fluctuate.',
              },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Sharp diagnosis! True market weights are 80% E / 20% D with after-tax Kd = 4.5%, giving WACC = 0.80(10%) + 0.20(4.5%) = 8.90%. The colleague’s 7.78% understates WACC by 112 bps, severely inflating DCF value.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Check the numbers: true WACC is 8.90%, not 7.78%—a 112 bps error moves terminal value by ~20%!',
                misconceptionTag: 'underestimating-wacc-error-magnitude',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Cost of capital measures the opportunity cost of raising capital at TODAY’S market prices, never historical book accounting balances.',
                misconceptionTag: 'wacc-book-weights',
              },
            },
            workedSolution: {
              explanation:
                'True WACC = (4.0/5.0) × 10.0% + (1.0/5.0) × 6.0%(1−0.25) = 8.00% + 0.90% = 8.90%. Book weights over-weighted cheap debt (55.6% vs 20%), swamps the pre-tax error, and drags WACC down by 112 bps.',
              keyTakeaway:
                'Always audit weights (market vs. book) and debt tax shield (marginal tax rate) first when reviewing anyone’s WACC.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'discount-bottomup-beta-wacc',
      conceptLabel: 'Bottom-up beta, synthetic Kd & market-weight WACC',
      prompt:
        'Why do book-value weights almost always understate WACC for a profitable public company, and what happens to after-tax Kd if EBIT is negative?',
      idealAnswer:
        'Because Market Cap usually far exceeds Book Equity, book weights over-weight lower-cost debt and pull WACC down. If EBIT is negative (or below interest expense), interest cannot immediately shield taxes, so after-tax Kd approaches pre-tax Kd until earnings turn positive.',
      misconceptionWatch:
        'Using book equity weights or applying (1 − t) automatically when a distressed firm has no taxable operating income.',
    },
  },
];
