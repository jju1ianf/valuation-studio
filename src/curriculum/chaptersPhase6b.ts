import type { ChapterContent } from '../types';

/**
 * Phase 6 (Part B): Skim and Flag for Revisit — Weeks 15 & 16
 * Week 15 (Lecture-free reading & practice path): Ch 26 (Real Estate), Ch 27 (Other Assets).
 * Week 16: Ch 28 (Option to Delay), Ch 29 (Expand/Abandon), Ch 30 (Distressed Equity).
 */
export const CHAPTERS_PHASE_6B: ChapterContent[] = [
  // =========================================================================
  // CHAPTER 26 (Week 15 — Skim, Revisit, Lecture-Free Week)
  // =========================================================================
  {
    chapterNumber: 26,
    decisionQuestion:
      'How do I value an income-producing property from Net Operating Income (NOI) and cap rates—and keep financing, CapEx reserves, and valuation consistent?',
    learningObjectives: [
      'Derive Net Operating Income (NOI) from gross rental income minus vacancy and operating expenses—and distinguish NOI from true free cash flow after capital/leasing reserves.',
      'Connect a property’s capitalization rate (Cap Rate = r − g) directly to DCF fundamentals rather than treating it as an opaque market label.',
      'Keep pre-debt property cash flows matched to property WACC and post-mortgage cash flows matched to levered equity return.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 26: Valuing Real Estate',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 837 (~30 pages est.). Mode: Skim (revisit later; no matching MBA lecture).',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Week 15 Lecture-Free Study Path',
        detail: 'Self-contained real estate briefing, NOI/cap-rate worked example, and rent-based property exercise.',
      },
    ],
    mostConsequentialTrap:
      'Ignoring recurring capital expenditures (roof/HVAC replacement, tenant improvements, leasing commissions) when capitalizing raw NOI—overstating true free cash flow of an aging property.',
    revisitReason:
      'Revisit when evaluating REITs, commercial property acquisitions, or real-asset heavy industrial/retail balance sheets.',
    lessons: [
      {
        id: 'ch26-l1',
        title: 'Compact Briefing (Lecture-Free Week 15): NOI, Cap Rates & Real-Estate DCF',
        summary:
          'A real-estate cap rate is simply a perpetuity denominator (r − g) dressed in property-market terminology.',
        body: [
          'Income-producing real estate obeys the exact same intrinsic valuation logic as an operating firm. Start with **Potential Gross Rent**, subtract **Vacancy & Collection Loss** to get Effective Gross Income, and subtract **Operating Expenses** (property tax, insurance, utilities, management, maintenance) to obtain **Net Operating Income (NOI)**.',
          'Crucially, NOI is BEFORE capital expenditures (tenant improvements, leasing commissions, roof/structural replacement) and BEFORE mortgage debt service. In a perpetuity, `Property Value = Next-Year Cash Flow / (r − g)` — meaning the market **Cap Rate** equals `(r − g)` only if NOI approximates distributable cash flow! When comparing properties via cap rates, verify whether leases are triple-net (tenant pays expenses/maintenance) vs. gross leases, and whether recurring CapEx reserves have been deducted.',
        ],
        formula: 'NOI = Effective Gross Rent − Operating Expenses   |   Property Value = (NOI − CapEx Reserves) / (r_property − g)',
        keyRule:
          'A lower cap rate means a HIGHER price—driven by lower property risk (r), higher expected rent growth (g), or lower hidden CapEx burden.',
      },
    ],
    workedCase: {
      title: 'Rent-Based Valuation of a Multi-Tenant Industrial Warehouse',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A 100,000 sq ft logistics warehouse (synthetic) rents at $18/sq ft gross ($1.80m potential rent), 5% stabilized vacancy, $360k operating expenses, and $150k/yr normalized CapEx/leasing reserve. Unlevered property discount rate r = 8.5%, expected net rent growth g = 2.5%.',
      table: {
        caption: 'Industrial Warehouse — NOI to Property Value (Synthetic)',
        headers: ['Line Item', 'Amount ($k)', 'Note'],
        rows: [
          ['Potential Gross Rent (100k sf × $18)', '$1,800k', 'Market lease rate'],
          ['Less: Stabilized Vacancy (5%)', '($90k)', 'Effective Gross Income = $1,710k'],
          ['Less: Operating Expenses', '($360k)', 'Taxes, insurance, management, upkeep'],
          ['Net Operating Income (NOI)', '$1,350k', 'Before CapEx reserves & debt service'],
          ['Less: Normalized CapEx / TI Reserve', '($150k)', 'Recurring roof/leasing spend'],
          ['Property Free Cash Flow (Year 1)', '$1,200k', 'True pre-debt distributable cash flow'],
          ['Property Value at r=8.5%, g=2.5%', '$20,000k ($20.0m)', '$1,200k / (8.5% − 2.5%) = $1,200k / 6.0%'],
        ],
      },
      steps: [
        {
          label: '1. Compare true cash-flow value vs. raw NOI capitalization',
          result: '$20.0m (true FCF) vs. $22.5m (if you forgot the $150k CapEx reserve!)',
          interpretation: 'Notice that ignoring $150k of annual capital reserves inflates property value by +$2.5m (+12.5%)—and the implied headline NOI cap rate is $1.35m / $20.0m = 6.75% (higher than 6.0% FCF yield specifically to compensate for CapEx!).',
        },
      ],
    },
    exercises: [
      {
        id: 'ch26-noi-caprate-case',
        chapterNumber: 26,
        weekNumber: 15,
        conceptId: 'realestate-noi-caprate',
        conceptLabel: 'Real estate NOI, CapEx reserves & cap-rate valuation',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Week 15 Property Case: Rent-Based Valuation & Evidence Check',
        intro:
          'A suburban medical-office building (synthetic) generates $2.00m potential gross rent, 10% stabilized vacancy, $500k annual operating expenses, and $100k annual normalized CapEx/tenant-improvement reserve. Unlevered property discount rate is 8.0%, and stabilized net cash flows grow at 2.0% per year.',
        steps: [
          {
            id: 'ch26-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Compute stabilized Year-1 Property Free Cash Flow (NOI minus CapEx Reserve) and the Intrinsic Property Value (in $ millions).',
            unit: '$m',
            timingLabel: 'Present value today (t = 0)',
            inputConvention: 'Enter value in $ millions (e.g., 20.0)',
            expectedValue: 20.0,
            toleranceAbs: 0.2,
            diagnostics: [
              {
                id: 'forgot-capex-reserve',
                matchValue: 21.67,
                matchTolerance: 0.25,
                message: 'Diagnostic ($21.67m): You capitalized raw NOI ($1.30m / 6%) without deducting the $100k recurring CapEx/TI reserve!',
                hintToFix: 'Effective Rent = $1.80m − $0.50m OpEx = $1.30m NOI − $0.10m CapEx = $1.20m FCF. Value = $1.20m / (8% − 2%) = $20.0m.',
                misconceptionTag: 'realestate-omitted-capex-reserve',
              },
              {
                id: 'forgot-vacancy',
                matchValue: 23.33,
                matchTolerance: 0.3,
                message: 'Diagnostic ($23.33m): You forgot to deduct the 10% vacancy loss ($200k) from potential gross rent.',
                hintToFix: 'Effective Gross Income = $2.00m × (1 − 10%) = $1.80m.',
                misconceptionTag: 'realestate-omitted-vacancy',
              },
            ],
            workedSolution: {
              formula: 'FCF_prop = [Potential Rent × (1 − Vacancy)] − OpEx − CapEx Reserve; Value = FCF_prop / (r − g)',
              substitution: 'EGI = $2.00m × 0.90 = $1.80m → NOI = $1.80m − $0.50m = $1.30m → FCF = $1.30m − $0.10m = $1.20m → Value = $1.20m / (8% − 2%)',
              result: '$20.0m',
              units: '$m',
              timing: 'Present value today (t = 0)',
              interpretation: 'Verified rent rolls, local vacancy comps, lease expense structures, and historical CapEx records are the concrete evidence backing this $20.0m estimate.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'realestate-noi-caprate',
      conceptLabel: 'Real estate NOI, CapEx reserves & cap-rate valuation',
      prompt:
        'Why can two office buildings with the exact same $1.5m NOI deserve very different market cap rates?',
      idealAnswer:
        'Differences in tenant credit/lease duration (risk r), local rent growth prospects (g), and recurring CapEx/tenant-improvement burdens (NOI vs. true distributable cash flow) shift the fair cap rate.',
      misconceptionWatch:
        'Capitalizing raw NOI without subtracting recurring CapEx and leasing commissions.',
    },
  },

  // =========================================================================
  // CHAPTER 27 (Week 15 — Skim, Revisit, Lecture-Free Week)
  // =========================================================================
  {
    chapterNumber: 27,
    decisionQuestion:
      'How do I avoid fake DCFs when an asset generates NO contractual cash flows—and what evidence actually supports a price estimate for commodities, currencies, collectibles, or crypto?',
    learningObjectives: [
      'Classify non-corporate assets cleanly into four buckets: Cash-Flow Assets, Commodities, Currencies, and Collectibles.',
      'Recognize why assets with zero contractual cash flows (gold, fine art, non-yielding Bitcoin) CANNOT be valued with a DCF and must instead be PRICED.',
      'Identify the concrete evidence that supports a price estimate for a non-cash-flow asset (supply/demand curves, monetary/store-of-value benchmarks, liquidity, and narrative adoption).',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 27: Valuing Other Assets',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 867 (~40 pages est.). Mode: Skim (revisit later; no matching MBA lecture).',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Week 15 Non-Cash-Flow Asset Case',
        detail: 'Self-contained taxonomy and gold/crypto/collectible evidence exercise.',
      },
    ],
    mostConsequentialTrap:
      'Forcing a DCF onto an asset with no cash flows (like gold, art, or non-cash-flow crypto)—or conversely refusing to analyze its supply/demand and relative pricing benchmarks just because DCF does not apply.',
    revisitReason:
      'Revisit whenever evaluating gold, commodities, FX, collectibles, or non-cash-flow digital assets alongside traditional equities.',
    lessons: [
      {
        id: 'ch27-l1',
        title: 'Compact Briefing (Lecture-Free Week 15): The Four Asset Families',
        summary:
          'You can VALUE a cash-flow-generating asset; you can only PRICE a currency or collectible.',
        body: [
          'Damodaran divides all assets into four economic buckets: (1) **Cash-Flow Assets** (operating firms, rented real estate, bonds, or fee-distributing protocols) → intrinsically valued via DCF; (2) **Commodities** (oil, copper, wheat) → anchored by marginal production cost, supply elasticity, and industrial demand cycles; (3) **Currencies** (USD, EUR, BTC as transactional/monetary unit) → priced relatively against other currencies via purchasing power, monetary credibility, and network acceptance; (4) **Collectibles / Pure Stores of Value** (fine art, rare watches, gold, digital gold) → zero cash flows, priced purely by scarcity, prestige/trust, and what the next buyer will pay.',
          'Crucial distinction for buy-side analysts covering both equities and crypto: a **protocol that collects verifiable fees and directs net cash flows/burns to token holders** belongs in Bucket 1 (Cash-Flow Asset, with regulatory & dilution adjustments), whereas **Bitcoin or gold** belongs in Bucket 3/4 (Currency / Collectible—priced via monetary share, supply schedule, real rates, and adoption, NOT DCF).',
        ],
        keyRule:
          'Never invent imaginary cash flows to force a DCF on a collectible or currency; be explicit that you are PRICING it and name the supply/demand evidence.',
      },
    ],
    workedCase: {
      title: 'Comparing Evidence for a Rented Warehouse vs. Gold / Digital Store-of-Value',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'An allocator compares buying the $20m rented warehouse from Ch 26 against buying $20m of physical gold (or Bitcoin as a non-cash-flow digital store of value).',
      table: {
        caption: 'Evidence Standard: Cash-Flow Asset vs. Non-Cash-Flow Asset',
        headers: ['Dimension', 'Rented Warehouse (Ch 26)', 'Gold / Non-Cash-Flow Crypto (Ch 27)'],
        rows: [
          ['Contractual Cash Flows', 'Yes ($1.2m/yr net rent)', 'None ($0 contractual cash flow)'],
          ['Valid Framework', 'Intrinsic Valuation (DCF) + Comps', 'Pricing ONLY (relative monetary / scarcity benchmarks)'],
          ['Supporting Evidence', 'Signed leases, vacancy, OpEx, CapEx, cap rates', 'Fixed/predictable supply, real interest rates, sovereign trust, share of global store-of-value wealth, liquidity'],
        ],
      },
      steps: [
        {
          label: '1. Match evidence to asset class',
          result: 'Valuation demands cash flows; pricing demands scarcity, demand drivers, and comparable benchmarks.',
          interpretation: 'Admitting an asset can only be priced—not valued via DCF—makes your buy-side analysis MORE rigorous, not less.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch27-no-cashflow-evidence',
        chapterNumber: 27,
        weekNumber: 15,
        conceptId: 'otherassets-pricing-vs-valuation',
        conceptLabel: 'Assets without contractual cash flows (gold/collectibles/crypto)',
        role: 'judgment',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Week 15 Asset Case: Defend What Evidence Supports Pricing a Zero-Cash-Flow Asset',
        intro:
          'Contrast two assets side-by-side: (A) an income-producing logistics warehouse generating $1.2m/year net cash flow, and (B) a non-cash-flow store-of-value asset (such as physical gold or Bitcoin, paying $0 contractual cash flow).',
        steps: [
          {
            id: 'ch27-s1',
            kind: 'choice',
            prompt:
              'Step 1: Why does a standard DCF break on Asset B (gold / non-cash-flow Bitcoin), and what replaces it?',
            options: [
              { id: 'a', label: 'Without contractual or claimable cash flows, DCF has a $0 numerator; Asset B must be PRICED using supply dynamics, real-rate sensitivity, and relative store-of-value / monetary benchmarks.' },
              { id: 'b', label: 'You can still run a DCF on gold or Bitcoin by projecting its price 10 years out and discounting that future price back at WACC.' },
              { id: 'c', label: 'Any asset without contractual cash flows automatically has $0 fair market price.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Discounting an assumed future resale price is circular pricing disguised as DCF. Be honest that zero-cash-flow assets are priced via scarcity, monetary demand, and relative benchmarks.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Assuming a Year-10 resale price and discounting it back is NOT an intrinsic DCF—it begs the exact question of what the asset is worth!',
                misconceptionTag: 'circular-resale-price-dcf',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Gold, fine art, and Bitcoin command huge real market prices despite zero cash flows—they simply live in Pricing rather than Intrinsic Valuation.',
                misconceptionTag: 'no-cashflow-means-zero-price',
              },
            },
            workedSolution: {
              explanation:
                'Only cash-flow assets have an intrinsic DCF value. Currencies, gold, collectibles, and non-cash-flow digital assets are priced by relative scarcity, monetary/network adoption, and demand elasticity.',
              keyTakeaway:
                'Calling a resale-price guess a "DCF" is intellectual sleight of hand; keep valuation and pricing cleanly separated.',
            },
          },
          {
            id: 'ch27-s2',
            kind: 'judgment',
            prompt:
              'Step 2 (Buy-Side Evidence): State two concrete, observable pieces of evidence you would present to a PM to defend a price target for a non-cash-flow store-of-value asset (gold or Bitcoin) AND one observation that would make you cut your estimate.',
            minRationaleHint: 'Cite supply schedule/scarcity, share of global monetary/gold market cap, ETF/custody adoption or real yields, plus a clear falsification trigger.',
            rubricCriteria: [
              'Explicitly frames the estimate as Pricing (not DCF).',
              'Cites concrete measurable pricing evidence (e.g., supply issuance/stock-to-flow, share of gold/offshore store-of-value TAM, real interest rates, institutional liquidity/flows).',
              'Names a concrete disconfirming trigger (e.g., sustained loss of monetary credibility/security, regulatory custody ban, or rising real yields eroding non-yielding asset demand).',
            ],
            modelRationale:
              'Because Bitcoin/gold has no contractual cash flows, I frame it strictly as Pricing: (1) relative monetary penetration (e.g., capturing X% of global gold/store-of-value wealth) backed by verifiable fixed supply issuance, and (2) observable adoption/liquidity trends (institutional custody, sovereign/ETF flows, and real-yield sensitivity). I would cut my estimate if real yields rose sharply alongside sustained net outflows or if a protocol-security or regulatory custody shock impaired its store-of-value credibility.',
            alternativeDefensibleAnswers: [
              'For a commodity (e.g., copper): citing global cost-curve 90th-percentile marginal production cost and mine-supply lead times as pricing anchors.',
            ],
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'otherassets-pricing-vs-valuation',
      conceptLabel: 'Assets without contractual cash flows (gold/collectibles/crypto)',
      prompt:
        'Why is projecting a Year-10 price for gold or Bitcoin and discounting it back NOT an intrinsic DCF?',
      idealAnswer:
        'Because there are no intermediate cash flows generated by the asset—assuming a Year-10 resale price simply assumes the answer (circular pricing). Such assets must be priced via supply/demand and relative monetary/store-of-value benchmarks.',
      misconceptionWatch:
        'Inventing fake cash flows for collectibles/currencies or confusing network transaction volume with claimable cash flows.',
    },
  },

  // =========================================================================
  // CHAPTER 28 (Week 16 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 28,
    decisionQuestion:
      'When is waiting to invest (the option to delay) actually worth more than building today—and what cost erodes the value of waiting?',
    learningObjectives: [
      'Map an exclusive patent or natural resource reserve into call-option inputs (S = PV of project cash flows, K = development CapEx, T = patent/lease life, y = cost of delay).',
      'Explain why an out-of-the-money exclusive patent or oil reserve can still carry substantial market value.',
      'Identify the cost of delay (forfeited cash-flow year / expiring patent life) that prevents waiting forever.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 28: The Option to Delay and Valuation Implications',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 907 (~28 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Session 23',
        detail: 'Black-Scholes modifications; valuing patents and undeveloped natural resource reserves.',
        url: 'https://youtu.be/brwQ8urELjg',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Delay-Option Case',
        detail: 'Compact briefing and natural-resource / patent mapping drill.',
      },
    ],
    mostConsequentialTrap:
      'Forgetting the cost of delay (dividend yield = 1 / remaining patent or lease life) or valuing a non-exclusive project as a delay option when rivals can preempt you while you wait.',
    revisitReason:
      'Revisit when valuing pharma/biotech patent pipelines or upstream energy/mining reserves.',
    lessons: [
      {
        id: 'ch28-l1',
        title: 'Compact Briefing: Patents & Reserves as Call Options to Delay',
        summary:
          'When you own an exclusive right to build a project, negative static NPV today does not mean the right is worthless.',
        body: [
          'An exclusive drug patent or leased oil reserve lets the owner wait until commodity prices or trial outcomes make PV(cash flows) > Development Cost (K). Its call-option mapping: **S** = PV of expected cash flows if developed today; **K** = upfront CapEx to develop; **T** = remaining patent/lease life; **σ** = volatility of underlying project value; **y** = cost of delay (~1/T per year lost by waiting).',
          'Because waiting forfeits a year of protected cash flows, you exercise early once the project is deeply in-the-money (when lost cash flow y·S exceeds remaining time value).',
        ],
        keyRule:
          'Delay options apply cleanly to exclusive patents and leased reserves—always include the cost of delay (y ≈ 1/T).',
      },
    ],
    workedCase: {
      title: 'Mapping an Undeveloped Copper Reserve into a Call Option',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A miner holds an exclusive 10-year lease on a copper deposit requiring $500m CapEx (K) to open. At today’s copper price, PV of cash flows if mined today is $460m (S) — static NPV = −$40m. Copper-value volatility is 35%.',
      table: {
        caption: 'Copper Reserve Option-Input Mapping (Synthetic)',
        headers: ['Option Input', 'Economic Counterpart', 'Value'],
        rows: [
          ['Underlying S', 'PV of net mining cash flows at spot copper', '$460m'],
          ['Strike K', 'Upfront mine development CapEx', '$500m'],
          ['Life T', 'Remaining exclusive lease life', '10 years'],
          ['Cost of Delay y', 'Annual cash flow forfeited by waiting (~1/T or net yield)', '~10% (or net cash yield)'],
          ['Implication', 'Static NPV = −$40m, yet Call Option Value > $0', 'Wait; mine if copper rallies!'],
        ],
      },
      steps: [
        {
          label: '1. Explain why static DCF undervalues the lease',
          result: 'Static DCF says $0 (don’t build); Option model captures positive upside over 10 years.',
          interpretation: 'That explains why oil and mining stocks often trade above static spot-price NAV.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch28-delay-option-mapping',
        chapterNumber: 28,
        weekNumber: 16,
        conceptId: 'options-delay-patent-reserve',
        conceptLabel: 'Option to delay mapping & cost of delay',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Map a Drug Patent into a Delay Option & Identify the Cost of Waiting',
        intro:
          'A biotech firm owns an exclusive 12-year patent on a specialty therapy. Commercial launch requires $300m plant/marketing CapEx; PV of expected cash flows if launched today is $280m (static NPV = −$20m).',
        steps: [
          {
            id: 'ch28-s1',
            kind: 'choice',
            prompt:
              'Which statement correctly maps the patent as a call option to delay?',
            options: [
              { id: 'a', label: 'S = $280m, K = $300m, T = 12 yrs; each year of waiting forfeits a year of patent-protected cash flows (cost of delay ≈ 1/12 per year), yet the patent still has positive option value.' },
              { id: 'b', label: 'Because static NPV is −$20m, the patent is worth exactly $0.' },
              { id: 'c', label: 'There is zero cost of delay as long as the company pays no stock dividends.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! The expiration clock on a 12-year patent creates a real cost of delay (~1/12 per year) analogous to a dividend yield on a stock option.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'With 12 years of patent exclusivity and volatile demand/pricing, the call option on S > $300m is worth well above $0.',
                misconceptionTag: 'static-npv-ignores-delay-option',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Even if the company pays no stock dividend, waiting 1 year permanently shrinks protected patent cash-flow life from 12 to 11 years.',
                misconceptionTag: 'omitted-cost-of-delay',
              },
            },
            workedSolution: {
              explanation:
                'An exclusive patent is a call option to delay with S = PV(cash flows), K = launch CapEx, T = patent life, and cost of delay = lost year of protected cash flows.',
              keyTakeaway:
                'Delay options explain why undeveloped reserves and early patents command positive market value even below today’s break-even price.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'options-delay-patent-reserve',
      conceptLabel: 'Option to delay mapping & cost of delay',
      prompt:
        'In a patent delay option, what are S, K, and the cost of delay (dividend yield)?',
      idealAnswer:
        'S = PV of expected cash flows if commercialized today; K = upfront commercialization CapEx; cost of delay = 1 / remaining patent life (each year waiting forfeits a year of exclusive sales).',
      misconceptionWatch:
        'Ignoring the cost of delay or treating non-exclusive projects as delay options.',
    },
  },

  // =========================================================================
  // CHAPTER 29 (Week 16 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 29,
    decisionQuestion:
      'How do I distinguish an option to EXPAND (call) from an option to ABANDON (put)—and keep expansion options from becoming a blank check for bad acquisitions?',
    learningObjectives: [
      'Distinguish the option to expand (call option requiring an initial foothold investment) from the option to abandon (put option capping downside at salvage value).',
      'Verify exclusivity before paying for an expansion option.',
      'Explain why flexibility to scale down or exit raises project value when uncertainty is high.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 29: The Options to Expand and to Abandon: Valuation Implications',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 935 (~24 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 23 & 24',
        detail: 'The option to expand and closing thoughts on option pricing.',
        url: 'https://youtu.be/brwQ8urELjg',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Expand vs. Abandon Recognition Case',
        detail: 'Compact briefing distinguishing delay, expand, and abandon options.',
      },
    ],
    mostConsequentialTrap:
      'Using "the option to expand into adjacent markets" to justify a negative-NPV acquisition when you have zero exclusivity over that adjacent market.',
    revisitReason:
      'Revisit when evaluating phased capex projects, modular plant builds, or cancelable lease/contract structures.',
    lessons: [
      {
        id: 'ch29-l1',
        title: 'Compact Briefing: Delay vs. Expand (Calls) vs. Abandon (Put)',
        summary:
          'Expanding is a call option unlocked by a pilot project; abandoning is a put option letting you sell assets for salvage value if demand flops.',
        body: [
          'Keep the three real options sharply distinct: (1) **Option to Delay** (call): wait before spending CapEx on an exclusive asset; (2) **Option to Expand** (call): invest in a small initial project that uniquely unlocks a much larger follow-on market (ONLY valid when the first investment grants exclusivity or proprietary customer/data lock-in); (3) **Option to Abandon** (put): if a project performs below salvage/liquidation value (K = salvage value), shut it down and recover K instead of absorbing endless operating losses.',
        ],
        formula: 'Abandonment Put Payoff = max(Salvage Value − PV(Continuing Cash Flows), 0)',
        keyRule:
          'Modular, exitable contracts carry real abandonment-put value; non-exclusive "strategic beachheads" rarely justify expansion-option premiums.',
      },
    ],
    workedCase: {
      title: 'Classifying Delay, Expand, and Abandon Across Three Capital Decisions',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'An industrial operator reviews three clauses: (1) an exclusive 10-year mineral lease held idle, (2) a flexible 2-year equipment lease with a zero-penalty walk-away clause and $40m resale value, and (3) a proprietary regulatory license in one EU country that legally qualifies the firm to bid on pan-EU grid upgrades.',
      table: {
        caption: 'Real-Option Classification (Synthetic)',
        headers: ['Clause', 'Option Type', 'Call or Put?'],
        rows: [
          ['Idle 10-yr exclusive mineral lease', 'Option to Delay', 'Call Option'],
          ['Zero-penalty walk-away & $40m resale floor', 'Option to Abandon', 'Put Option'],
          ['Proprietary license unlocking pan-EU bids', 'Option to Expand', 'Call Option'],
        ],
      },
      steps: [
        {
          label: '1. Verify why flexibility has measurable value',
          result: 'Abandonment caps downside (put); exclusive foothold unlocks upside (call).',
          interpretation: 'Notice how signing rigid 15-year non-cancelable leases DESTROYS the abandonment put option compared to modular cancelable leases.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch29-delay-expand-abandon',
        chapterNumber: 29,
        weekNumber: 16,
        conceptId: 'options-expand-abandon-taxonomy',
        conceptLabel: 'Distinguishing delay, expand (call) & abandon (put) options',
        role: 'recognition',
        commuteEligible: true,
        estimatedMinutes: 3,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Distinguish Delay, Expand, and Abandon—and Spot the Expansion Trap',
        intro:
          'A logistics firm signs a warehouse contract giving it the right to terminate after Year 2 and recover $15m in sublease/equipment salvage if regional volume disappoints. Separately, its CEO pitches overpaying by $200m for a small retailer as an "option to expand into e-commerce."',
        steps: [
          {
            id: 'ch29-s1',
            kind: 'choice',
            prompt:
              'How should you classify the Year-2 termination clause AND evaluate the CEO’s $200m "expansion option" claim?',
            options: [
              { id: 'a', label: 'The termination clause is a genuine Option to Abandon (a put option capping downside); the e-commerce acquisition fails the Option to Expand test because e-commerce is non-exclusive.' },
              { id: 'b', label: 'Both are call options to delay.' },
              { id: 'c', label: 'The termination clause has zero value, while the $200m e-commerce premium is a classic expansion option.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Spot on! Exiting a losing site early is a genuine abandonment put option, while paying $200m for non-exclusive e-commerce entry is the classic M&A expansion-option trap.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Walking away to recover salvage value is a PUT option (abandonment), not a delay call option.',
                misconceptionTag: 'confused-abandon-with-delay',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Reversed! Contractual walk-away flexibility genuinely caps losses, whereas non-exclusive "strategic entry" rarely justifies paying an option premium.',
                misconceptionTag: 'expansion-option-without-exclusivity',
              },
            },
            workedSolution: {
              explanation:
                'Abandonment options act like puts (floor = salvage value); expansion options act like calls and require genuine exclusivity to merit paying above static NPV.',
              keyTakeaway:
                'Always ask: "Could we enter the follow-on market without paying this upfront premium?" If yes, there is no expansion option.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'options-expand-abandon-taxonomy',
      conceptLabel: 'Distinguishing delay, expand (call) & abandon (put) options',
      prompt:
        'Why is an Option to Abandon structurally a PUT option rather than a call option?',
      idealAnswer:
        'Because it gives the owner the right to "sell" (liquidate/exit) the project for its salvage value K whenever continuing operating value S drops below K: payoff = max(K − S, 0).',
      misconceptionWatch:
        'Paying huge premiums for non-exclusive "strategic expansion options" in M&A.',
    },
  },

  // =========================================================================
  // CHAPTER 30 (Week 16 — Skim, Revisit)
  // =========================================================================
  {
    chapterNumber: 30,
    decisionQuestion:
      'Why can equity in a deeply distressed firm whose debt exceeds its asset value STILL trade at a positive price—and how do debt face value, maturity, and volatility drive its payoff?',
    learningObjectives: [
      'Map distressed equity cleanly into a European Call Option on firm assets: S = Firm Asset Value, K = Debt Face Value, T = Weighted Debt Maturity, σ = Asset Volatility.',
      'Explain how limited liability truncates equity’s loss at $0 when Firm Value < Debt Face Value.',
      'Explain why rising asset volatility or extending debt maturity TRANSFERS value from bondholders to distressed equity holders.',
    ],
    sourceCitations: [
      {
        kind: 'reading',
        label: 'Reading Assignment — Ch 30: Valuing Equity in Distressed Firms',
        detail: 'Investment Valuation (4th ed., Wiley), starts p. 959 (~18 pages est.). Mode: Skim (revisit later).',
      },
      {
        kind: 'official-resource',
        label: 'NYU Stern Spring 2025 — Sessions 16 & 24 (+ Tools #14)',
        detail: 'Distressed equity as an option; limited liability payoff asymmetry.',
        url: 'https://youtu.be/H_MCn5J0jfg',
      },
      {
        kind: 'app-authored',
        label: 'App-Authored Distressed-Equity Call-Option Case',
        detail: 'Compact briefing, payoff mapping, and debt-maturity/volatility case.',
      },
    ],
    mostConsequentialTrap:
      'Concluding that equity is worth literally $0 the moment Firm Operating Value dips below Debt Face Value—ignoring remaining time to debt maturity and asset volatility under limited liability.',
    revisitReason:
      'Revisit whenever analyzing distressed equities, high-yield restructurings, or deeply levered turnarounds.',
    lessons: [
      {
        id: 'ch30-l1',
        title: 'Compact Briefing: Limited Liability Turns Distressed Equity into a Call Option',
        summary:
          'When Firm Value < Debt Face Value, standard DCF says Equity < $0—yet real distressed stocks trade above $0 because shareholders cannot be forced to pay off bondholders.',
        body: [
          'Corporate shareholders enjoy **limited liability**: when debt matures in T years, if Firm Asset Value (V) exceeds Debt Face Value (K), shareholders pay off lenders and keep `V − K`. If `V < K`, shareholders walk away, hand the keys to bondholders, and receive `$0` (never negative!).',
          'That exact payoff—`max(V − K, 0)`—is a **Call Option on the Firm’s Assets** with strike price `K = Face Value of Debt` and expiration `T = Duration/Maturity of Debt`. Two striking buy-side consequences follow: (1) distressed equity trades at a positive option value even when `V < K` as long as `T > 0`; and (2) **higher asset volatility (σ) and longer debt maturity (T) INCREASE distressed equity value at the direct expense of bondholders** (the classic asset-substitution conflict!).',
        ],
        formula: 'Equity Payoff at Debt Maturity T = max(V_T − Face Value of Debt, 0)',
        keyRule:
          'Under limited liability, distressed equity is an out-of-the-money call option on firm assets; volatility and maturity help equity and hurt lenders.',
      },
    ],
    workedCase: {
      title: 'Distressed Airline Equity When Asset Value < Debt Face Value',
      sourceLabel: 'App-Authored Synthetic Case',
      context:
        'A distressed carrier (synthetic) has Operating Asset Value S = $750m, zero-coupon Debt Face Value K = $900m maturing in T = 4 years, and asset volatility σ = 45%.',
      table: {
        caption: 'Distressed Equity Option Mapping (Synthetic)',
        headers: ['Payoff Case at Year 4', 'Firm Value V_4', 'Bondholders Receive', 'Equity Receives'],
        rows: [
          ['Downside (V_4 < $900m)', '$600m', '$600m (take keys)', '$0m (limited liability floor!)'],
          ['Break-Even (V_4 = $900m)', '$900m', '$900m (paid in full)', '$0m'],
          ['Upside Recovery (V_4 > $900m)', '$1,250m', '$900m (capped at par)', '$350m (keeps 100% of upside!)'],
        ],
      },
      steps: [
        {
          label: '1. Contrast static DCF vs. Option Value',
          result: 'Static DCF: $750m − $900m = −$150m → $0; Option Model: strictly positive (> $100m+ depending on σ and r)!',
          interpretation: 'And because Firm Value = Debt Market Value + Equity Option Value, any jump in asset volatility transfers dollar-for-dollar value from bondholders to equity.',
        },
      ],
    },
    exercises: [
      {
        id: 'ch30-distressed-equity-option',
        chapterNumber: 30,
        weekNumber: 16,
        conceptId: 'options-distressed-equity-call',
        conceptLabel: 'Distressed equity as a call option under limited liability',
        role: 'application',
        commuteEligible: true,
        estimatedMinutes: 4,
        sourceLabel: 'App-Authored Exercise (Synthetic)',
        title: 'Distressed Equity Payoff: Debt Maturity, Limited Liability & Volatility',
        intro:
          'A deeply distressed shipping company (synthetic) has current Firm Asset Value = $650m, a single Debt maturity of $800m face value due in 5 years, and high asset volatility (σ = 50%).',
        steps: [
          {
            id: 'ch30-s1',
            kind: 'numeric',
            prompt:
              'Step 1: Suppose at the 5-year debt maturity date, shipping rates collapse and Firm Asset Value is $450m. Under limited liability, what is Equity’s payoff (in $m)?',
            unit: '$m',
            timingLabel: 'At Year-5 debt maturity',
            inputConvention: 'Enter payoff in $ millions (e.g., 0)',
            expectedValue: 0,
            toleranceAbs: 0.1,
            diagnostics: [
              {
                id: 'negative-equity-payoff',
                matchValue: -350,
                matchTolerance: 10,
                message: 'Diagnostic (−$350m): Limited liability means equity holders NEVER write a $350m check to make bondholders whole—their payoff is truncated at $0!',
                hintToFix: 'Payoff = max($450m − $800m, 0) = $0.',
                misconceptionTag: 'ignored-limited-liability-floor',
              },
            ],
            workedSolution: {
              formula: 'Equity Payoff = max(V_T − K, 0)',
              substitution: 'max($450m − $800m, 0)',
              result: '$0m',
              units: '$m',
              timing: 'At Year-5 debt maturity',
              interpretation: 'Bondholders absorb the $350m shortfall; limited liability creates the asymmetric call-option kink at $800m.',
            },
          },
          {
            id: 'ch30-s2',
            kind: 'choice',
            prompt:
              'Step 2: Holding current Firm Value ($650m) fixed, what happens to Equity’s market value AND Bondholders’ market value if asset volatility jumps from 50% to 70% (or if debt maturity is extended from 5 years to 8 years)?',
            options: [
              { id: 'a', label: 'Equity value RISES (more time/volatility to finish above $800m), while Bondholders’ market value FALLS by the exact same dollar amount.' },
              { id: 'b', label: 'Both Equity and Debt values fall because higher risk always hurts every security.' },
              { id: 'c', label: 'Equity stays at $0 because $650m is still below $800m.' },
            ],
            correctOptionId: 'a',
            optionDiagnostics: {
              a: {
                verdict: 'correct',
                feedback: 'Exact! Because V = Market Debt + Equity, raising the call-option value of Equity transfers wealth directly from Bondholders—which is why distressed debt covenants restrict risky bets and asset sales.',
              },
              b: {
                verdict: 'misconception',
                feedback: 'Higher volatility hurts bondholders (who bear the bigger downside tail while upside is capped at $800m), but HELPS distressed equity holders (whose downside is already $0)!',
                misconceptionTag: 'volatility-hurts-distressed-equity-myth',
              },
              c: {
                verdict: 'misconception',
                feedback: 'Out-of-the-money call options with 5–8 years left carry substantial positive time value even when S < K today.',
                misconceptionTag: 'out-of-money-equity-worth-zero',
              },
            },
            workedSolution: {
              explanation:
                'Distressed equity behaves like an out-of-the-money call option: longer debt maturity and higher asset volatility increase Equity’s option value and reduce Debt’s market value.',
              keyTakeaway:
                'In distressed credit/equity, check debt maturity walls and covenants—equity value lives on time and volatility.',
            },
          },
        ],
      },
    ],
    retrievalPrompt: {
      conceptId: 'options-distressed-equity-call',
      conceptLabel: 'Distressed equity as a call option under limited liability',
      prompt:
        'Why does an increase in operating risk (asset volatility) often INCREASE the stock price of a deeply distressed company while hurting its bonds?',
      idealAnswer:
        'Because limited liability turns distressed equity into a call option on firm assets (strike = debt face value). Higher volatility increases upside tail payoff for equity while bondholders absorb the wider downside.',
      misconceptionWatch:
        'Using static (Firm Value − Debt) = $0 and missing option time value when debt matures several years out.',
    },
  },
];
