import type {
  CompanyModel,
  ModelInputKey,
  TrackedInput,
} from '../types';
import { calculateStableTerminalValue, calculateWacc, releverBeta } from './grader';

export interface ProjectionYearRow {
  year: number;
  revenueGrowth: number;
  revenue: number;
  operatingMargin: number;
  ebit: number;
  taxRate: number;
  ebitAfterTax: number;
  reinvestment: number;
  fcff: number;
  discountFactor: number;
  pvFcff: number;
}

export interface ScenarioOutput {
  name: 'Bear' | 'Base' | 'Bull';
  probability: number;
  highGrowthRate: number;
  targetOperatingMargin: number;
  waccDelta: number;
  effectiveWacc: number;
  valuePerShare: number;
  upsidePct: number;
}

export interface SensitivityCell {
  rowValue: number;
  colValue: number;
  valuePerShare: number | null; // null if invalid (e.g. g >= WACC)
}

export interface PeerImpliedEstimate {
  metric: 'Forward P/E' | 'EV / EBITDA' | 'EV / Sales' | 'P / B';
  peerMedian: number;
  companyMetricValue: number;
  impliedValuePerShare: number;
  includedPeerCount: number;
  consistencyNote: string;
}

export interface ModelValuationOutputs {
  valid: boolean;
  warnings: string[];
  // Week 3-4: Discount Rate
  marketCap: number;
  totalDebtInclLeases: number;
  debtToEquityMarket: number;
  leveredBeta: number;
  costOfEquity: number;
  afterTaxCostOfDebt: number;
  equityWeight: number;
  debtWeight: number;
  wacc: number;
  // Week 5: Base-Year Cash Flows
  reportedEbit: number;
  adjustedEbit: number;
  baseEbitAfterTax: number;
  baseNetCapex: number;
  baseReinvestment: number;
  baseFcff: number;
  baseReinvestmentRate: number;
  baseFcfe: number;
  // Week 6-7 & 9: Projections & Terminal Value
  projections: ProjectionYearRow[];
  pvExplicitFcff: number;
  terminalYearEbitAfterTax: number;
  terminalReinvestmentRate: number;
  terminalFcff: number;
  terminalValueUndiscounted: number;
  pvTerminalValue: number;
  terminalShareOfOperatingValue: number;
  // Week 9: Operating Assets to Equity Value per Share Bridge
  operatingAssetsValue: number;
  plusCash: number;
  plusCrossHoldings: number;
  firmValue: number;
  lessDebt: number;
  lessMinorityInterest: number;
  totalEquityValue: number;
  lessEmployeeOptions: number;
  commonEquityValue: number;
  fcffValuePerShare: number;
  marketGapPct: number;
  // Week 8: Equity-Side DCF (FCFE vs DDM)
  fcfeEquityValue: number;
  fcfeValuePerShare: number;
  ddmValuePerShare: number;
  payoutRatio: number;
  fcfeToDividendGap: number;
  week8VsWeek9Diff: number;
  // Week 11: Multiples Cross-Check
  peerEstimates: PeerImpliedEstimate[];
  peerMedianCompositePerShare: number;
  // Week 17: Scenarios & Sensitivities
  scenarios: ScenarioOutput[];
  expectedScenarioValuePerShare: number;
  waccVsGrowthGrid: {
    waccValues: number[];
    growthValues: number[];
    cells: SensitivityCell[][];
  };
  topDrivers: Array<{
    driver: string;
    lowAssumption: string;
    highAssumption: string;
    lowValuePerShare: number;
    highValuePerShare: number;
    swingPerShare: number;
  }>;
}

function makeInput(
  key: ModelInputKey,
  label: string,
  group: TrackedInput['group'],
  value: number,
  unit: TrackedInput['unit'],
  period: string,
  kind: 'observed' | 'estimate',
  source: string,
  rationale: string,
  updatedAt = '2026-12-14'
): TrackedInput {
  return {
    key,
    label,
    group,
    value,
    unit,
    period,
    kind,
    source,
    rationale,
    updatedAt,
    history: [{ value, timestamp: updatedAt, note: 'Initial baseline input' }],
  };
}

/**
 * Coherent Synthetic Sample Company: Northstar Industrial Controls Inc. (NSIC)
 * A traditional US industrial automation & precision flow-control manufacturer.
 * Reconciled end-to-end across Weeks 1-17 so the student can test the full
 * workflow before sourcing filings for their own company.
 */
export function createSampleCompany(): CompanyModel {
  const inputs: Record<ModelInputKey, TrackedInput> = {
    riskFreeRate: makeInput('riskFreeRate', 'US 10Y Risk-Free Rate (USD)', 'discount-rate', 4.25, '%', 'Dec 2026 spot', 'observed', 'US Treasury 10Y Constant Maturity (Synthetic Dec 2026)', 'Forecasts are in USD; US sovereign has minimal default spread.'),
    equityRiskPremium: makeInput('equityRiskPremium', 'Mature Market Implied ERP', 'discount-rate', 4.60, '%', 'Dec 2026 implied', 'estimate', 'Damodaran Implied ERP Methodology (Synthetic Dec 2026)', 'Forward-looking implied ERP preferred over noisy historical spreads.'),
    countryRiskPremium: makeInput('countryRiskPremium', 'Company-Weighted Country Risk Premium', 'discount-rate', 0.35, '%', 'FY2026 revenue mix', 'estimate', 'Revenue-weighted exposure (75% US/EU, 25% Mexico/LatAm/SE Asia)', 'Incorporation is US, but 25% of revenue comes from higher-risk industrial markets.'),
    unleveredBeta: makeInput('unleveredBeta', 'Bottom-Up Unlevered Beta (Peers)', 'discount-rate', 0.96, 'x', 'FY2026 peer median', 'estimate', 'Industrial Machinery & Controls peer group (cash-adjusted)', 'Replaces noisy single-stock regression beta with operating-peer business risk.'),
    preTaxCostOfDebt: makeInput('preTaxCostOfDebt', 'Pre-Tax Cost of Debt (Synthetic A-/BBB+)', 'discount-rate', 5.85, '%', 'Dec 2026', 'estimate', 'Interest coverage 9.2x -> synthetic A-/BBB+ spread +160 bps over 4.25% Rf', 'Reflects current marginal borrowing rate, not historical coupon.'),
    marginalTaxRate: makeInput('marginalTaxRate', 'Marginal Tax Rate', 'discount-rate', 25.0, '%', 'Statutory US Fed + State', 'observed', '21% Federal + ~4% blended state statutory rate', 'Used for after-tax cost of debt and terminal-year operating income.'),
    effectiveTaxRate: makeInput('effectiveTaxRate', 'Effective Tax Rate (Base Year)', 'cash-flows', 22.0, '%', 'FY2026', 'observed', 'Synthetic FY2026 10-K Note 11', 'Effective tax rate converges linearly toward marginal rate (25%) in stable state.'),

    baseRevenue: makeInput('baseRevenue', 'Base-Year Revenue', 'cash-flows', 1800, '$m', 'FY2026 LTM', 'observed', 'Synthetic FY2026 10-K Income Statement', 'Clean trailing 12-month revenue across valves, sensors and aftermarket service.'),
    baseOperatingMargin: makeInput('baseOperatingMargin', 'Reported Operating Margin (EBIT / Rev)', 'cash-flows', 16.0, '%', 'FY2026 LTM', 'observed', 'Synthetic FY2026 10-K ($288m EBIT / $1,800m Rev)', 'Includes $42m expensed engineering/R&D before capitalization adjustment.'),
    rdAdjustmentEbit: makeInput('rdAdjustmentEbit', 'R&D Capitalization EBIT Adjustment', 'cash-flows', 12.0, '$m', 'FY2026', 'estimate', '5-year amortization schedule on engineering R&D ($42m current - $30m amort)', 'Reclassifies multi-year product-platform R&D from operating expense to capital investment.'),
    leaseDebtAdjustment: makeInput('leaseDebtAdjustment', 'Capitalized Operating Lease Liability', 'equity-bridge', 65.0, '$m', 'FY2026 Balance Sheet', 'observed', 'Synthetic FY2026 10-K Note 8 (ASC 842 PV of lease obligations)', 'Included in debt so lease financing is treated consistently with borrowed debt.'),
    baseCapex: makeInput('baseCapex', 'Base-Year CapEx (incl. R&D adjustment)', 'cash-flows', 102.0, '$m', 'FY2026', 'observed', 'Synthetic FY2026 Cash Flow Statement ($90m PP&E + $12m net R&D)', 'Matches adjusted EBIT so reinvestment and operating income stay consistent.'),
    baseDa: makeInput('baseDa', 'Base-Year Depreciation & Amortization', 'cash-flows', 62.0, '$m', 'FY2026', 'observed', 'Synthetic FY2026 Cash Flow Statement', 'Net CapEx = $102m - $62m = $40m.'),
    baseDeltaWc: makeInput('baseDeltaWc', 'Base-Year Change in Non-Cash WC', 'cash-flows', 18.0, '$m', 'FY2026', 'observed', 'Receivables + Inventory - Payables increase as revenue grew 8%', 'Positive ΔWC is a cash outflow subtracted from EBIT(1-t).'),

    highGrowthRate: makeInput('highGrowthRate', 'Years 1–5 Annual Revenue Growth', 'growth-terminal', 8.0, '%', 'FY2027–FY2031', 'estimate', 'Industrial reshoring + aftermarket recurring attach rate', 'Backed by installed base expansion and mid-single-digit price/mix.'),
    targetOperatingMargin: makeInput('targetOperatingMargin', 'Target Pre-Tax Operating Margin (Yr 5)', 'growth-terminal', 18.0, '%', 'FY2031', 'estimate', 'Aftermarket mix rises from 28% to 35% of sales', 'Modest +133 bps expansion over adjusted base margin (16.67%).'),
    salesToCapitalRatio: makeInput('salesToCapitalRatio', 'Sales-to-Capital Ratio (Reinvestment Efficiency)', 'growth-terminal', 1.85, 'x', 'FY2027–FY2031', 'estimate', 'Historical 5-year incremental revenue / incremental invested capital', 'Each $1.85 of new revenue requires $1.00 of reinvestment.'),
    highGrowthYears: makeInput('highGrowthYears', 'Explicit High-Growth Horizon', 'growth-terminal', 5, 'years', 'FY2027–FY2031', 'estimate', 'Mature industrial moat duration before convergence', 'Five-year explicit fade into stable growth.'),
    stableGrowthRate: makeInput('stableGrowthRate', 'Perpetual Stable Growth Rate (g)', 'growth-terminal', 3.0, '%', 'Terminal (Yr 6+)', 'estimate', 'Capped below US nominal GDP / 10Y Treasury risk-free rate (4.25%)', 'A perpetual company cannot outgrow the nominal economy forever.'),
    stableRoic: makeInput('stableRoic', 'Stable Return on New Invested Capital', 'growth-terminal', 11.0, '%', 'Terminal (Yr 6+)', 'estimate', 'Modest +260 bps moat spread over stable WACC from installed-base switching costs', 'Implies stable reinvestment rate = 3.0% / 11.0% = 27.3%.'),
    stableWacc: makeInput('stableWacc', 'Stable-State WACC (Yr 6+)', 'growth-terminal', 8.20, '%', 'Terminal (Yr 6+)', 'estimate', 'Mature industrial beta converges slightly toward 1.00', 'Used strictly for terminal value capitalization; high-growth years use current WACC.'),

    cashAndMarketable: makeInput('cashAndMarketable', 'Cash & Marketable Securities', 'equity-bridge', 240.0, '$m', 'FY2026 Q4', 'observed', 'Synthetic FY2026 Balance Sheet', 'Added once at the end to operating assets; never double-counted inside cash flows.'),
    crossHoldings: makeInput('crossHoldings', 'Non-Operating Cross-Holdings (Fair Value)', 'equity-bridge', 45.0, '$m', 'FY2026 Q4', 'estimate', '15% minority equity stake in European sensor JV (market-adjusted)', 'Added separately because JV earnings are excluded from consolidated EBIT.'),
    bookDebt: makeInput('bookDebt', 'Book Value of Interest-Bearing Debt', 'equity-bridge', 520.0, '$m', 'FY2026 Q4', 'observed', 'Synthetic FY2026 Balance Sheet (short + long-term debt)', 'Reference only; market value of debt + leases is used in WACC and bridge.'),
    marketValueDebt: makeInput('marketValueDebt', 'Market Value of Debt (excl. leases)', 'equity-bridge', 505.0, '$m', 'Dec 2026', 'estimate', 'PV of fixed-rate senior notes discounted at 5.85% pre-tax Kd', 'Trading slightly below par because coupon (5.1%) is below current yield (5.85%).'),
    minorityInterest: makeInput('minorityInterest', 'Minority Interest (Estimated Market Value)', 'equity-bridge', 30.0, '$m', 'FY2026 Q4', 'estimate', 'Book $18m × 1.67x sector P/B', 'Subtracted because consolidated EBIT includes 100% of partially owned subsidiary.'),
    employeeOptionsValue: makeInput('employeeOptionsValue', 'Value of Employee Stock Options (BS-adjusted)', 'equity-bridge', 42.0, '$m', 'FY2026 Q4', 'estimate', 'Option-pricing valuation of 2.1m vested/unvested options (avg strike $46)', 'Subtracted from total equity before dividing by basic/RSU-adjusted share count.'),
    dilutedShares: makeInput('dilutedShares', 'Common Shares Outstanding (incl. RSUs)', 'equity-bridge', 48.0, 'm shares', 'FY2026 Q4', 'observed', 'Synthetic FY2026 10-K Cover Page + unvested RSUs (excluding options valued separately)', 'Avoids double-counting options via treasury stock method.'),
    currentSharePrice: makeInput('currentSharePrice', 'Observed Share Price', 'equity-bridge', 58.50, '$/share', 'Dec 14, 2026', 'observed', 'Synthetic Market Quote (NYSE: NSIC)', 'Market Cap = $58.50 × 48.0m = $2,808.0m.'),

    baseNetIncome: makeInput('baseNetIncome', 'Base-Year Net Income', 'equity-dcf', 201.0, '$m', 'FY2026', 'observed', 'Synthetic FY2026 10-K ($288m EBIT - $30m Int = $258m EBT; 22% tax)', 'Starting point for Week 8 equity-side FCFE model.'),
    baseDividends: makeInput('baseDividends', 'Base-Year Common Dividends Paid', 'equity-dcf', 62.0, '$m', 'FY2026', 'observed', 'Synthetic FY2026 Cash Flow Statement ($1.29/sh)', 'Payout is ~31% of Net Income—well below FCFE capacity because firm retains cash + buys back shares.'),
    baseNetBorrowing: makeInput('baseNetBorrowing', 'Base-Year Net New Debt Issued', 'equity-dcf', 10.0, '$m', 'FY2026', 'observed', 'New borrowings ($60m) minus repayments ($50m)', 'Maintains target ~17% debt ratio on incremental reinvestment.'),
    fcfeHighGrowthRate: makeInput('fcfeHighGrowthRate', 'FCFE Years 1–5 Annual Growth', 'equity-dcf', 8.5, '%', 'FY2027–FY2031', 'estimate', 'Modest operating leverage on stable debt ratio', 'Used in Week 8 equity-side valuation.'),
    fcfeStableGrowthRate: makeInput('fcfeStableGrowthRate', 'FCFE Perpetual Stable Growth', 'equity-dcf', 3.0, '%', 'Terminal (Yr 6+)', 'estimate', 'Consistent with FCFF stable growth rate', 'Must remain below nominal risk-free rate.'),
    fcfeStableRoe: makeInput('fcfeStableRoe', 'Stable Return on Equity (ROE)', 'equity-dcf', 13.5, '%', 'Terminal (Yr 6+)', 'estimate', 'Consistent with 11% ROIC + modest financial leverage', 'Implies stable equity retention = 3.0% / 13.5% = 22.2%.'),
  };

  return {
    id: 'sample-northstar',
    isSample: true,
    name: 'Northstar Industrial Controls Inc.',
    ticker: 'NSIC',
    sector: 'Industrial Automation & Flow Control',
    currency: 'USD',
    asOfDate: '2026-12-14',
    dataLabel: 'Synthetic Sample Company (Reconciled Teaching Model — Dec 2026)',
    filingSources: [
      { docType: 'Synthetic FY2026 10-K', period: 'FY2026 (ended Dec 31, 2026)', filedDate: '2026-12-14', note: 'Synthetic reconciled 5-year statements for practicing the workflow before sourcing live filings.' },
      { docType: 'Synthetic Q3 2026 10-Q', period: 'Q3 2026', filedDate: '2026-11-04', note: 'Share count, cash, debt and ASC 842 lease footnotes.' },
      { docType: 'Damodaran Datasets (Reference)', period: 'Annual Update', filedDate: '2026-01-05', url: 'https://pages.stern.nyu.edu/~adamodar/New_Home_Page/data.html', note: 'Reference methodology for implied ERP, country risk premiums, and industry betas.' },
    ],
    story: {
      thesis: 'Northstar is a disciplined industrial flow-control business transitioning from cyclical hardware sales toward higher-margin recurring aftermarket service and smart diagnostics.',
      growthNarrative: 'US/European factory reshoring and automated valve upgrades sustain 8% top-line growth for 5 years before fading to 3% GDP-like stability.',
      marginNarrative: 'Aftermarket service mix shifts from 28% to 35%, lifting adjusted operating margins from 16.7% to 18.0% without relying on heroic price increases.',
      reinvestmentNarrative: 'Moderate capital intensity (1.85x sales-to-capital) allows Northstar to fund organic growth internally while generating substantial free cash flow.',
      riskNarrative: 'Cyclical industrial capex pauses and 25% emerging-market revenue exposure warrant a 0.35% country risk premium and bottom-up beta near 1.0.',
      disconfirmingEvidence: 'If aftermarket attach rates stall below 30% or backlog book-to-bill stays under 0.95x for two consecutive quarters, target margin must drop to 15% and high growth to 4%.',
      optionalityNotes: 'Week 12 Flag: Northstar holds an early-stage predictive-maintenance software module (non-exclusive, early trials). Does NOT meet strict real-option exclusivity criteria yet—keep inside base DCF rather than adding option value.',
      specialCaseNotes: 'Week 13 Check: Profitable mature operating company—standard FCFF model holds cleanly; no bank/distress/young-firm model override required.',
    },
    historicalYears: [
      { year: 'FY2022', revenue: 1320, ebit: 198, da: 48, capex: 68, nonCashWc: 195, interestExpense: 26, netIncome: 134, dividends: 44, totalDebt: 490, cash: 155, leaseLiability: 52, dilutedShares: 50.2, isObserved: true },
      { year: 'FY2023', revenue: 1435, ebit: 221, da: 51, capex: 74, nonCashWc: 212, interestExpense: 28, netIncome: 150, dividends: 48, totalDebt: 510, cash: 178, leaseLiability: 56, dilutedShares: 49.6, isObserved: true },
      { year: 'FY2024', revenue: 1545, ebit: 241, da: 55, capex: 79, nonCashWc: 228, interestExpense: 29, netIncome: 165, dividends: 52, totalDebt: 515, cash: 198, leaseLiability: 60, dilutedShares: 49.0, isObserved: true },
      { year: 'FY2025', revenue: 1665, ebit: 263, da: 58, capex: 84, nonCashWc: 246, interestExpense: 30, netIncome: 182, dividends: 57, totalDebt: 525, cash: 218, leaseLiability: 63, dilutedShares: 48.5, isObserved: true },
      { year: 'FY2026', revenue: 1800, ebit: 288, da: 62, capex: 90, nonCashWc: 264, interestExpense: 30, netIncome: 201, dividends: 62, totalDebt: 520, cash: 240, leaseLiability: 65, dilutedShares: 48.0, isObserved: true },
    ],
    inputs,
    peers: [
      { id: 'p1', name: 'Apex Flow Systems', ticker: 'APXF', asOfDate: '2026-12-14', sharePrice: 74.0, forwardEps: 4.65, peForward: 15.9, evToEbitda: 10.6, evToSales: 1.95, pbRatio: 2.85, roe: 17.8, expectedGrowth: 7.5, operatingMargin: 16.8, included: true },
      { id: 'p2', name: 'Meridian Valve & Motion', ticker: 'MRVM', asOfDate: '2026-12-14', sharePrice: 48.2, forwardEps: 3.15, peForward: 15.3, evToEbitda: 10.1, evToSales: 1.82, pbRatio: 2.65, roe: 16.9, expectedGrowth: 7.0, operatingMargin: 16.2, included: true },
      { id: 'p3', name: 'Kestrel Process Tech', ticker: 'KSPT', asOfDate: '2026-12-14', sharePrice: 112.0, forwardEps: 6.45, peForward: 17.4, evToEbitda: 11.4, evToSales: 2.15, pbRatio: 3.20, roe: 19.2, expectedGrowth: 8.8, operatingMargin: 18.4, included: true },
      { id: 'p4', name: 'Vanguard Controls Group', ticker: 'VNCG', asOfDate: '2026-12-14', sharePrice: 63.5, forwardEps: 4.10, peForward: 15.5, evToEbitda: 10.3, evToSales: 1.88, pbRatio: 2.75, roe: 17.4, expectedGrowth: 7.8, operatingMargin: 16.5, included: true },
      {
        id: 'p5',
        name: 'Ironclad Heavy Pumps (Distorted Peer)',
        ticker: 'IRHP',
        asOfDate: '2026-12-14',
        sharePrice: 29.0,
        forwardEps: 0.78,
        peForward: 37.2,
        evToEbitda: 9.8,
        evToSales: 1.35,
        pbRatio: 1.45,
        roe: 4.1,
        expectedGrowth: 3.2,
        operatingMargin: 8.5,
        included: false,
        cautionNote: 'Misleading P/E (37.2x): depressed trough earnings + heavy leverage make P/E look high despite low margins (8.5%) and weak ROE (4.1%). Excluded from clean median.',
      },
    ],
    week11Reconciliation:
      'Northstar trades at $58.50 vs. our FCFF intrinsic value (~$65–68/sh) and clean peer multiples (~$64–67/sh). The market appears to discount Northstar as a purely cyclical hardware manufacturer (pricing ~15.5% flat margins and ~5% growth) rather than crediting its recurring aftermarket mix shift.',
    week17Conclusion:
      'Conclusion (Base-case Buy / Constructive): Intrinsic value sits above current market price with asymmetric upside if aftermarket mix hits 35%. Key thesis check over the next two quarters: aftermarket gross margin and industrial book-to-bill > 1.0x.',
    milestonesCompleted: {
      1: { completedAt: '2026-12-14', note: 'Sample company thesis & synthetic filings initialized.' },
    },
  };
}

export function createBlankUserCompany(name: string, ticker: string, sector: string): CompanyModel {
  const template = createSampleCompany();
  const today = new Date().toISOString().slice(0, 10);
  const resetInputs = {} as Record<ModelInputKey, TrackedInput>;
  (Object.keys(template.inputs) as ModelInputKey[]).forEach((k) => {
    const inp = template.inputs[k];
    resetInputs[k] = {
      ...inp,
      source: 'Pending filing / estimate entry',
      rationale: 'Replace starter placeholder with your company filing or estimate.',
      updatedAt: today,
      history: [{ value: inp.value, timestamp: today, note: 'Starter placeholder created' }],
    };
  });

  return {
    ...template,
    id: `user-${Date.now()}`,
    isSample: false,
    name: name.trim() || 'My Course Company',
    ticker: ticker.trim().toUpperCase() || 'TICK',
    sector: sector.trim() || 'Operating Business',
    asOfDate: today,
    dataLabel: 'My Running Company Model (User-Entered)',
    filingSources: [],
    story: {
      thesis: '',
      growthNarrative: '',
      marginNarrative: '',
      reinvestmentNarrative: '',
      riskNarrative: '',
      disconfirmingEvidence: '',
      optionalityNotes: '',
      specialCaseNotes: '',
    },
    inputs: resetInputs,
    week11Reconciliation: '',
    week17Conclusion: '',
    milestonesCompleted: {},
  };
}

function runFcffCore(params: {
  baseRevenue: number;
  baseOperatingMarginDec: number;
  rdAdjustmentEbit: number;
  effectiveTaxDec: number;
  marginalTaxDec: number;
  highGrowthDec: number;
  targetMarginDec: number;
  salesToCapital: number;
  highGrowthYears: number;
  waccDec: number;
  stableWaccDec: number;
  stableGrowthDec: number;
  stableRoicDec: number;
  cashAndMarketable: number;
  crossHoldings: number;
  totalDebtInclLeases: number;
  minorityInterest: number;
  employeeOptionsValue: number;
  dilutedShares: number;
}): {
  valid: boolean;
  warning?: string;
  projections: ProjectionYearRow[];
  pvExplicitFcff: number;
  terminalYearEbitAfterTax: number;
  terminalReinvestmentRate: number;
  terminalFcff: number;
  terminalValueUndiscounted: number;
  pvTerminalValue: number;
  operatingAssetsValue: number;
  commonEquityValue: number;
  valuePerShare: number | null;
} {
  const nYears = Math.max(1, Math.min(15, Math.round(params.highGrowthYears)));
  const baseAdjustedEbit = params.baseRevenue * params.baseOperatingMarginDec + params.rdAdjustmentEbit;
  const baseAdjMargin = params.baseRevenue > 0 ? baseAdjustedEbit / params.baseRevenue : params.baseOperatingMarginDec;

  const projections: ProjectionYearRow[] = [];
  let prevRev = params.baseRevenue;
  let pvExplicitFcff = 0;

  for (let yr = 1; yr <= nYears; yr++) {
    const rev = prevRev * (1 + params.highGrowthDec);
    const deltaRev = rev - prevRev;
    const progress = yr / nYears;
    const margin = baseAdjMargin + (params.targetMarginDec - baseAdjMargin) * progress;
    const taxRate = params.effectiveTaxDec + (params.marginalTaxDec - params.effectiveTaxDec) * progress;
    const ebit = rev * margin;
    const ebitAfterTax = ebit * (1 - taxRate);
    const reinvestment = params.salesToCapital > 0 ? deltaRev / params.salesToCapital : 0;
    const fcff = ebitAfterTax - reinvestment;
    const discountFactor = 1 / Math.pow(1 + params.waccDec, yr);
    const pvFcff = fcff * discountFactor;
    pvExplicitFcff += pvFcff;

    projections.push({
      year: yr,
      revenueGrowth: params.highGrowthDec,
      revenue: rev,
      operatingMargin: margin,
      ebit,
      taxRate,
      ebitAfterTax,
      reinvestment,
      fcff,
      discountFactor,
      pvFcff,
    });
    prevRev = rev;
  }

  const terminalRev = prevRev * (1 + params.stableGrowthDec);
  const terminalEbit = terminalRev * params.targetMarginDec;
  const terminalYearEbitAfterTax = terminalEbit * (1 - params.marginalTaxDec);

  const tvCalc = calculateStableTerminalValue({
    ebitAfterTax: terminalYearEbitAfterTax,
    roic: params.stableRoicDec,
    wacc: params.stableWaccDec,
    stableGrowth: params.stableGrowthDec,
  });

  if (!tvCalc.valid || tvCalc.terminalValue === undefined) {
    return {
      valid: false,
      warning: tvCalc.error,
      projections,
      pvExplicitFcff,
      terminalYearEbitAfterTax,
      terminalReinvestmentRate: 0,
      terminalFcff: 0,
      terminalValueUndiscounted: 0,
      pvTerminalValue: 0,
      operatingAssetsValue: pvExplicitFcff,
      commonEquityValue: 0,
      valuePerShare: null,
    };
  }

  const pvTerminalValue = tvCalc.terminalValue / Math.pow(1 + params.waccDec, nYears);
  const operatingAssetsValue = pvExplicitFcff + pvTerminalValue;
  const firmValue = operatingAssetsValue + params.cashAndMarketable + params.crossHoldings;
  const totalEquityValue = firmValue - params.totalDebtInclLeases - params.minorityInterest;
  const commonEquityValue = totalEquityValue - params.employeeOptionsValue;
  const valuePerShare = params.dilutedShares > 0 ? commonEquityValue / params.dilutedShares : 0;

  return {
    valid: true,
    projections,
    pvExplicitFcff,
    terminalYearEbitAfterTax,
    terminalReinvestmentRate: tvCalc.reinvestmentRate!,
    terminalFcff: tvCalc.fcff!,
    terminalValueUndiscounted: tvCalc.terminalValue,
    pvTerminalValue,
    operatingAssetsValue,
    commonEquityValue,
    valuePerShare,
  };
}

export function evaluateCompanyModel(model: CompanyModel): ModelValuationOutputs {
  const v = (k: ModelInputKey) => model.inputs[k].value;
  const warnings: string[] = [];

  const rf = v('riskFreeRate') / 100;
  const erp = v('equityRiskPremium') / 100;
  const crp = v('countryRiskPremium') / 100;
  const unlevBeta = v('unleveredBeta');
  const preTaxKd = v('preTaxCostOfDebt') / 100;
  const marginalTax = v('marginalTaxRate') / 100;
  const effectiveTax = v('effectiveTaxRate') / 100;

  const dilutedShares = Math.max(0.01, v('dilutedShares'));
  const sharePrice = v('currentSharePrice');
  const marketCap = sharePrice * dilutedShares;
  const totalDebtInclLeases = v('marketValueDebt') + v('leaseDebtAdjustment');
  const debtToEquityMarket = marketCap > 0 ? totalDebtInclLeases / marketCap : 0;

  const leveredBeta = releverBeta(unlevBeta, marginalTax, debtToEquityMarket);
  const costOfEquity = rf + leveredBeta * (erp + crp);
  const waccObj = calculateWacc({
    costOfEquity,
    preTaxCostOfDebt: preTaxKd,
    marginalTaxRate: marginalTax,
    marketEquity: marketCap,
    marketDebt: totalDebtInclLeases,
  });

  // Week 5 Base-Year Cash-Flow Bridge
  const baseRevenue = v('baseRevenue');
  const reportedEbit = baseRevenue * (v('baseOperatingMargin') / 100);
  const adjustedEbit = reportedEbit + v('rdAdjustmentEbit');
  const baseEbitAfterTax = adjustedEbit * (1 - effectiveTax);
  const baseNetCapex = v('baseCapex') - v('baseDa');
  const baseReinvestment = baseNetCapex + v('baseDeltaWc');
  const baseFcff = baseEbitAfterTax - baseReinvestment;
  const baseReinvestmentRate = baseEbitAfterTax > 0 ? baseReinvestment / baseEbitAfterTax : 0;
  const baseFcfe = v('baseNetIncome') - baseNetCapex - v('baseDeltaWc') + v('baseNetBorrowing');

  const stableGrowthDec = v('stableGrowthRate') / 100;
  const stableRoicDec = v('stableRoic') / 100;
  const stableWaccDec = v('stableWacc') / 100;
  const highGrowthDec = v('highGrowthRate') / 100;
  const targetMarginDec = v('targetOperatingMargin') / 100;

  if (stableGrowthDec > rf) {
    warnings.push(
      `Stable growth (${v('stableGrowthRate').toFixed(2)}%) exceeds the risk-free rate (${v('riskFreeRate').toFixed(2)}%). Damodaran caps perpetual growth at or below the risk-free rate.`
    );
  }

  const baseCore = runFcffCore({
    baseRevenue,
    baseOperatingMarginDec: v('baseOperatingMargin') / 100,
    rdAdjustmentEbit: v('rdAdjustmentEbit'),
    effectiveTaxDec: effectiveTax,
    marginalTaxDec: marginalTax,
    highGrowthDec,
    targetMarginDec,
    salesToCapital: v('salesToCapitalRatio'),
    highGrowthYears: v('highGrowthYears'),
    waccDec: waccObj.wacc,
    stableWaccDec,
    stableGrowthDec,
    stableRoicDec,
    cashAndMarketable: v('cashAndMarketable'),
    crossHoldings: v('crossHoldings'),
    totalDebtInclLeases,
    minorityInterest: v('minorityInterest'),
    employeeOptionsValue: v('employeeOptionsValue'),
    dilutedShares,
  });

  if (!baseCore.valid && baseCore.warning) {
    warnings.push(baseCore.warning);
  }

  const firmValue = baseCore.operatingAssetsValue + v('cashAndMarketable') + v('crossHoldings');
  const totalEquityValue = firmValue - totalDebtInclLeases - v('minorityInterest');
  const commonEquityValue = totalEquityValue - v('employeeOptionsValue');
  const fcffValuePerShare = baseCore.valuePerShare ?? 0;
  const marketGapPct = sharePrice > 0 ? (fcffValuePerShare - sharePrice) / sharePrice : 0;

  // Week 8: Equity-Side DCF (FCFE vs DDM)
  const nYears = Math.max(1, Math.min(15, Math.round(v('highGrowthYears'))));
  const fcfeHighG = v('fcfeHighGrowthRate') / 100;
  const fcfeStableG = v('fcfeStableGrowthRate') / 100;
  const fcfeStableRoe = Math.max(0.01, v('fcfeStableRoe') / 100);

  let pvFcfe = 0;
  let lastFcfe = baseFcfe;
  let pvDiv = 0;
  let lastDiv = v('baseDividends');
  for (let yr = 1; yr <= nYears; yr++) {
    lastFcfe = lastFcfe * (1 + fcfeHighG);
    pvFcfe += lastFcfe / Math.pow(1 + costOfEquity, yr);
    lastDiv = lastDiv * (1 + fcfeHighG);
    pvDiv += lastDiv / Math.pow(1 + costOfEquity, yr);
  }
  let fcfeEquityValue = pvFcfe;
  let ddmEquityValue = pvDiv;
  if (costOfEquity > fcfeStableG) {
    const termNetIncome = v('baseNetIncome') * Math.pow(1 + fcfeHighG, nYears) * (1 + fcfeStableG);
    const termEquityRetention = Math.min(0.95, fcfeStableG / fcfeStableRoe);
    const termFcfe = termNetIncome * (1 - termEquityRetention);
    const termFcfeVal = termFcfe / (costOfEquity - fcfeStableG);
    fcfeEquityValue = pvFcfe + termFcfeVal / Math.pow(1 + costOfEquity, nYears);

    const termDiv = lastDiv * (1 + fcfeStableG);
    const termDivVal = termDiv / (costOfEquity - fcfeStableG);
    ddmEquityValue = pvDiv + termDivVal / Math.pow(1 + costOfEquity, nYears);
  } else {
    warnings.push('FCFE stable growth rate must be below Cost of Equity (ke).');
  }
  const fcfeValuePerShare = (fcfeEquityValue - v('employeeOptionsValue')) / dilutedShares;
  const ddmValuePerShare = ddmEquityValue / dilutedShares;
  const payoutRatio = v('baseNetIncome') > 0 ? v('baseDividends') / v('baseNetIncome') : 0;

  // Week 11: Multiples Cross-Check (consistent numerator/denominator)
  const includedPeers = model.peers.filter((p) => p.included);
  const median = (arr: number[]) => {
    if (arr.length === 0) return 0;
    const sorted = [...arr].sort((a, b) => a - b);
    const mid = Math.floor(sorted.length / 2);
    return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
  };

  const forwardEps = (v('baseNetIncome') * (1 + highGrowthDec)) / dilutedShares;
  const baseEbitda = reportedEbit + v('baseDa');
  const bookEquityEst = Math.max(100, marketCap * 0.36); // Consistent synthetic book equity (~$1,010m -> ROE ~20%)
  const bvps = bookEquityEst / dilutedShares;

  const medPe = median(includedPeers.map((p) => p.peForward));
  const medEvEbitda = median(includedPeers.map((p) => p.evToEbitda));
  const medEvSales = median(includedPeers.map((p) => p.evToSales));
  const medPb = median(includedPeers.map((p) => p.pbRatio));

  const evEbitdaImpliedEq = medEvEbitda * baseEbitda + v('cashAndMarketable') + v('crossHoldings') - totalDebtInclLeases - v('minorityInterest') - v('employeeOptionsValue');
  const evSalesImpliedEq = medEvSales * baseRevenue + v('cashAndMarketable') + v('crossHoldings') - totalDebtInclLeases - v('minorityInterest') - v('employeeOptionsValue');

  const peerEstimates: PeerImpliedEstimate[] = [
    {
      metric: 'Forward P/E',
      peerMedian: medPe,
      companyMetricValue: forwardEps,
      impliedValuePerShare: medPe * forwardEps,
      includedPeerCount: includedPeers.length,
      consistencyNote: 'Equity numerator (Price) / Equity denominator (Forward EPS).',
    },
    {
      metric: 'EV / EBITDA',
      peerMedian: medEvEbitda,
      companyMetricValue: baseEbitda,
      impliedValuePerShare: evEbitdaImpliedEq / dilutedShares,
      includedPeerCount: includedPeers.length,
      consistencyNote: 'Firm numerator (EV) / Pre-debt denominator (EBITDA), bridged back to Equity/sh with cash, debt & options.',
    },
    {
      metric: 'EV / Sales',
      peerMedian: medEvSales,
      companyMetricValue: baseRevenue,
      impliedValuePerShare: evSalesImpliedEq / dilutedShares,
      includedPeerCount: includedPeers.length,
      consistencyNote: 'Firm numerator (EV) / Pre-debt denominator (Revenue), sensitive to operating margin differences.',
    },
    {
      metric: 'P / B',
      peerMedian: medPb,
      companyMetricValue: bvps,
      impliedValuePerShare: medPb * bvps,
      includedPeerCount: includedPeers.length,
      consistencyNote: 'Equity numerator (Price) / Book Equity per share, driven fundamentally by ROE vs. ke.',
    },
  ];
  const peerMedianCompositePerShare = median(peerEstimates.map((e) => e.impliedValuePerShare));

  // Week 17: Scenarios & Sensitivity Analysis
  const evalOverride = (overrides: {
    highGrowthDec?: number;
    targetMarginDec?: number;
    waccDelta?: number;
    stableGrowthDec?: number;
    salesToCapital?: number;
  }) => {
    const res = runFcffCore({
      baseRevenue,
      baseOperatingMarginDec: v('baseOperatingMargin') / 100,
      rdAdjustmentEbit: v('rdAdjustmentEbit'),
      effectiveTaxDec: effectiveTax,
      marginalTaxDec: marginalTax,
      highGrowthDec: overrides.highGrowthDec ?? highGrowthDec,
      targetMarginDec: overrides.targetMarginDec ?? targetMarginDec,
      salesToCapital: overrides.salesToCapital ?? v('salesToCapitalRatio'),
      highGrowthYears: v('highGrowthYears'),
      waccDec: waccObj.wacc + (overrides.waccDelta ?? 0),
      stableWaccDec: stableWaccDec + (overrides.waccDelta ?? 0),
      stableGrowthDec: overrides.stableGrowthDec ?? stableGrowthDec,
      stableRoicDec,
      cashAndMarketable: v('cashAndMarketable'),
      crossHoldings: v('crossHoldings'),
      totalDebtInclLeases,
      minorityInterest: v('minorityInterest'),
      employeeOptionsValue: v('employeeOptionsValue'),
      dilutedShares,
    });
    return res.valuePerShare;
  };

  const bearVal = evalOverride({ highGrowthDec: Math.max(0.01, highGrowthDec - 0.035), targetMarginDec: Math.max(0.08, targetMarginDec - 0.025), waccDelta: 0.008 }) ?? 0;
  const bullVal = evalOverride({ highGrowthDec: highGrowthDec + 0.03, targetMarginDec: targetMarginDec + 0.02, waccDelta: -0.006 }) ?? 0;

  const scenarios: ScenarioOutput[] = [
    {
      name: 'Bear',
      probability: 0.25,
      highGrowthRate: Math.max(0.01, highGrowthDec - 0.035),
      targetOperatingMargin: Math.max(0.08, targetMarginDec - 0.025),
      waccDelta: 0.008,
      effectiveWacc: waccObj.wacc + 0.008,
      valuePerShare: bearVal,
      upsidePct: sharePrice > 0 ? (bearVal - sharePrice) / sharePrice : 0,
    },
    {
      name: 'Base',
      probability: 0.50,
      highGrowthRate: highGrowthDec,
      targetOperatingMargin: targetMarginDec,
      waccDelta: 0,
      effectiveWacc: waccObj.wacc,
      valuePerShare: fcffValuePerShare,
      upsidePct: marketGapPct,
    },
    {
      name: 'Bull',
      probability: 0.25,
      highGrowthRate: highGrowthDec + 0.03,
      targetOperatingMargin: targetMarginDec + 0.02,
      waccDelta: -0.006,
      effectiveWacc: waccObj.wacc - 0.006,
      valuePerShare: bullVal,
      upsidePct: sharePrice > 0 ? (bullVal - sharePrice) / sharePrice : 0,
    },
  ];
  const expectedScenarioValuePerShare = scenarios.reduce(
    (acc, sc) => acc + sc.probability * sc.valuePerShare,
    0
  );

  // Sensitivity Grid: Stable WACC vs Stable Growth
  const waccValues = [stableWaccDec - 0.01, stableWaccDec - 0.005, stableWaccDec, stableWaccDec + 0.005, stableWaccDec + 0.01];
  const growthValues = [Math.max(0.01, stableGrowthDec - 0.01), Math.max(0.015, stableGrowthDec - 0.005), stableGrowthDec, stableGrowthDec + 0.005, stableGrowthDec + 0.01];
  const cells: SensitivityCell[][] = waccValues.map((wVal) =>
    growthValues.map((gVal) => ({
      rowValue: wVal,
      colValue: gVal,
      valuePerShare: evalOverride({ waccDelta: wVal - stableWaccDec, stableGrowthDec: gVal }),
    }))
  );

  // Ranked Value Drivers (Tornado equivalent in tabular form)
  const driverSpecs = [
    {
      driver: 'Target Operating Margin (±200 bps)',
      lowAssumption: `${((targetMarginDec - 0.02) * 100).toFixed(1)}%`,
      highAssumption: `${((targetMarginDec + 0.02) * 100).toFixed(1)}%`,
      lowValuePerShare: evalOverride({ targetMarginDec: Math.max(0.05, targetMarginDec - 0.02) }) ?? 0,
      highValuePerShare: evalOverride({ targetMarginDec: targetMarginDec + 0.02 }) ?? 0,
    },
    {
      driver: 'Cost of Capital / WACC (±100 bps)',
      lowAssumption: `${((waccObj.wacc + 0.01) * 100).toFixed(2)}%`,
      highAssumption: `${((waccObj.wacc - 0.01) * 100).toFixed(2)}%`,
      lowValuePerShare: evalOverride({ waccDelta: 0.01 }) ?? 0,
      highValuePerShare: evalOverride({ waccDelta: -0.01 }) ?? 0,
    },
    {
      driver: 'Years 1–5 Revenue Growth (±250 bps)',
      lowAssumption: `${((highGrowthDec - 0.025) * 100).toFixed(1)}%`,
      highAssumption: `${((highGrowthDec + 0.025) * 100).toFixed(1)}%`,
      lowValuePerShare: evalOverride({ highGrowthDec: Math.max(0.01, highGrowthDec - 0.025) }) ?? 0,
      highValuePerShare: evalOverride({ highGrowthDec: highGrowthDec + 0.025 }) ?? 0,
    },
    {
      driver: 'Sales-to-Capital Ratio (±0.40x)',
      lowAssumption: `${Math.max(0.5, v('salesToCapitalRatio') - 0.4).toFixed(2)}x`,
      highAssumption: `${(v('salesToCapitalRatio') + 0.4).toFixed(2)}x`,
      lowValuePerShare: evalOverride({ salesToCapital: Math.max(0.5, v('salesToCapitalRatio') - 0.4) }) ?? 0,
      highValuePerShare: evalOverride({ salesToCapital: v('salesToCapitalRatio') + 0.4 }) ?? 0,
    },
  ];
  const topDrivers = driverSpecs
    .map((d) => ({
      ...d,
      swingPerShare: Math.abs(d.highValuePerShare - d.lowValuePerShare),
    }))
    .sort((a, b) => b.swingPerShare - a.swingPerShare);

  return {
    valid: baseCore.valid,
    warnings,
    marketCap,
    totalDebtInclLeases,
    debtToEquityMarket,
    leveredBeta,
    costOfEquity,
    afterTaxCostOfDebt: waccObj.afterTaxCostOfDebt,
    equityWeight: waccObj.equityWeight,
    debtWeight: waccObj.debtWeight,
    wacc: waccObj.wacc,
    reportedEbit,
    adjustedEbit,
    baseEbitAfterTax,
    baseNetCapex,
    baseReinvestment,
    baseFcff,
    baseReinvestmentRate,
    baseFcfe,
    projections: baseCore.projections,
    pvExplicitFcff: baseCore.pvExplicitFcff,
    terminalYearEbitAfterTax: baseCore.terminalYearEbitAfterTax,
    terminalReinvestmentRate: baseCore.terminalReinvestmentRate,
    terminalFcff: baseCore.terminalFcff,
    terminalValueUndiscounted: baseCore.terminalValueUndiscounted,
    pvTerminalValue: baseCore.pvTerminalValue,
    terminalShareOfOperatingValue:
      baseCore.operatingAssetsValue > 0
        ? baseCore.pvTerminalValue / baseCore.operatingAssetsValue
        : 0,
    operatingAssetsValue: baseCore.operatingAssetsValue,
    plusCash: v('cashAndMarketable'),
    plusCrossHoldings: v('crossHoldings'),
    firmValue,
    lessDebt: totalDebtInclLeases,
    lessMinorityInterest: v('minorityInterest'),
    totalEquityValue,
    lessEmployeeOptions: v('employeeOptionsValue'),
    commonEquityValue,
    fcffValuePerShare,
    marketGapPct,
    fcfeEquityValue,
    fcfeValuePerShare,
    ddmValuePerShare,
    payoutRatio,
    fcfeToDividendGap: baseFcfe - v('baseDividends'),
    week8VsWeek9Diff: fcffValuePerShare - fcfeValuePerShare,
    peerEstimates,
    peerMedianCompositePerShare,
    scenarios,
    expectedScenarioValuePerShare,
    waccVsGrowthGrid: { waccValues, growthValues, cells },
    topDrivers,
  };
}

export function exportModelToCsv(model: CompanyModel, out: ModelValuationOutputs): string {
  const esc = (s: string | number) => {
    const str = String(s);
    return str.includes(',') || str.includes('"') || str.includes('\n')
      ? `"${str.replace(/"/g, '""')}"`
      : str;
  };
  const lines: string[] = [];
  lines.push(['Section', 'Item', 'Value', 'Unit', 'Kind', 'Period', 'Source', 'Rationale'].map(esc).join(','));
  lines.push(['Header', 'Company', model.name, model.ticker, model.isSample ? 'Synthetic Sample' : 'User Company', model.asOfDate, model.dataLabel, ''].map(esc).join(','));

  Object.values(model.inputs).forEach((inp) => {
    lines.push([
      `Input:${inp.group}`,
      inp.label,
      inp.value,
      inp.unit,
      inp.kind,
      inp.period,
      inp.source,
      inp.rationale,
    ].map(esc).join(','));
  });

  lines.push(['Output:W4', 'Bottom-Up Levered Beta', out.leveredBeta.toFixed(3), 'x', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W4', 'Cost of Equity (ke)', (out.costOfEquity * 100).toFixed(2), '%', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W4', 'After-Tax Cost of Debt', (out.afterTaxCostOfDebt * 100).toFixed(2), '%', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W4', 'WACC (Market Weights)', (out.wacc * 100).toFixed(2), '%', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W5', 'Base FCFF', out.baseFcff.toFixed(1), '$m', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W5', 'Base FCFE', out.baseFcfe.toFixed(1), '$m', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W8', 'Equity-Side DCF (FCFE) Value / Share', out.fcfeValuePerShare.toFixed(2), '$/share', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W9', 'Operating Assets Value', out.operatingAssetsValue.toFixed(1), '$m', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W9', 'Common Equity Value', out.commonEquityValue.toFixed(1), '$m', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W9', 'FCFF Intrinsic Value / Share', out.fcffValuePerShare.toFixed(2), '$/share', 'calculated', '', '', ''].map(esc).join(','));
  lines.push(['Output:W11', 'Peer Multiples Median / Share', out.peerMedianCompositePerShare.toFixed(2), '$/share', 'calculated', model.asOfDate, '', ''].map(esc).join(','));
  lines.push(['Output:W17', 'Expected Scenario Value / Share', out.expectedScenarioValuePerShare.toFixed(2), '$/share', 'calculated', model.asOfDate, '', ''].map(esc).join(','));

  out.projections.forEach((p) => {
    lines.push([
      `Projection:Yr${p.year}`,
      `Rev $${p.revenue.toFixed(1)}m | Margin ${(p.operatingMargin * 100).toFixed(1)}% | EBIT(1-t) $${p.ebitAfterTax.toFixed(1)}m | Reinv $${p.reinvestment.toFixed(1)}m`,
      p.fcff.toFixed(1),
      '$m FCFF',
      'calculated',
      `Year ${p.year}`,
      `PV=$${p.pvFcff.toFixed(1)}m`,
      '',
    ].map(esc).join(','));
  });

  return lines.join('\n') + '\n';
}
