import type {
  ChoiceExerciseStep,
  NumericExerciseStep,
  Exercise,
} from '../types';

export interface ParsedNumericInput {
  value: number | null;
  wasPercent: boolean;
  wasBillions: boolean;
  rawCleaned: string;
  error?: string;
}

export interface NumericGradeResult {
  status: 'correct' | 'diagnostic' | 'incorrect' | 'invalid';
  parsedValue: number | null;
  diagnosticId?: string;
  misconceptionTag?: string;
  feedback: string;
  hintToFix?: string;
  showWorkedSolution: boolean;
}

export interface ChoiceGradeResult {
  status: 'correct' | 'incorrect';
  feedback: string;
  misconceptionTag?: string;
}

export interface TerminalValueCalc {
  valid: boolean;
  error?: string;
  reinvestmentRate?: number; // decimal e.g. 0.30
  reinvestmentAmount?: number;
  fcff?: number;
  terminalValue?: number;
}

/**
 * Deterministic Gordon Growth / Stable-State Terminal Value calculation.
 * Explicitly enforces g < WACC and ROIC > 0.
 */
export function calculateStableTerminalValue(params: {
  ebitAfterTax: number; // in $m
  roic: number;         // decimal e.g. 0.10
  wacc: number;         // decimal e.g. 0.08
  stableGrowth: number; // decimal e.g. 0.03
}): TerminalValueCalc {
  const { ebitAfterTax, roic, wacc, stableGrowth } = params;
  if (roic <= 0) {
    return {
      valid: false,
      error: 'Return on new invested capital (ROIC) must be positive to compute sustainable reinvestment.',
    };
  }
  if (stableGrowth >= wacc) {
    return {
      valid: false,
      error: `Invalid perpetual growth assumption: stable growth (${(stableGrowth * 100).toFixed(2)}%) must be strictly less than WACC (${(wacc * 100).toFixed(2)}%). When g >= WACC, the perpetuity formula diverges and implies infinite or negative terminal value.`,
    };
  }
  const reinvestmentRate = stableGrowth / roic;
  if (reinvestmentRate >= 1) {
    return {
      valid: false,
      error: `Reinvestment rate (${(reinvestmentRate * 100).toFixed(1)}%) is 100% or higher; a perpetual firm reinvesting all operating income produces zero or negative free cash flow.`,
    };
  }
  const reinvestmentAmount = ebitAfterTax * reinvestmentRate;
  const fcff = ebitAfterTax * (1 - reinvestmentRate);
  const terminalValue = fcff / (wacc - stableGrowth);
  return {
    valid: true,
    reinvestmentRate,
    reinvestmentAmount,
    fcff,
    terminalValue,
  };
}

/**
 * Deterministic Bottom-Up Beta unlevering and relevering.
 */
export function unleverBeta(leveredBeta: number, taxRate: number, debtToEquity: number): number {
  return leveredBeta / (1 + (1 - taxRate) * debtToEquity);
}

export function releverBeta(unleveredBeta: number, taxRate: number, debtToEquity: number): number {
  return unleveredBeta * (1 + (1 - taxRate) * debtToEquity);
}

/**
 * Deterministic Market-Value WACC.
 */
export function calculateWacc(params: {
  costOfEquity: number;     // decimal
  preTaxCostOfDebt: number; // decimal
  marginalTaxRate: number;  // decimal
  marketEquity: number;     // $m
  marketDebt: number;       // $m
}): {
  afterTaxCostOfDebt: number;
  equityWeight: number;
  debtWeight: number;
  wacc: number;
} {
  const total = params.marketEquity + params.marketDebt;
  const equityWeight = total > 0 ? params.marketEquity / total : 1;
  const debtWeight = total > 0 ? params.marketDebt / total : 0;
  const afterTaxCostOfDebt = params.preTaxCostOfDebt * (1 - params.marginalTaxRate);
  const wacc = equityWeight * params.costOfEquity + debtWeight * afterTaxCostOfDebt;
  return { afterTaxCostOfDebt, equityWeight, debtWeight, wacc };
}

/**
 * Parses analyst-friendly numeric inputs:
 * - "$1,400m", "1400", "1.4b" (auto-scaled to 1400 when unit is $m)
 * - "30%", "30", "0.30" (when unit is % and acceptDecimalForPercent is true)
 * - "(45)" -> -45, "−12.5" -> -12.5, "14.2x" -> 14.2
 */
export function parseNumericInput(raw: string, unit: string): ParsedNumericInput {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { value: null, wasPercent: false, wasBillions: false, rawCleaned: '', error: 'Enter a number before submitting.' };
  }

  let s = trimmed
    .replace(/\u2212/g, '-') // Unicode minus
    .replace(/,/g, '')
    .trim();

  // Accounting parentheses e.g. (120) -> -120
  if (s.startsWith('(') && s.endsWith(')')) {
    s = '-' + s.slice(1, -1).trim();
  }

  const wasPercent = s.includes('%');
  s = s.replace(/%/g, '').replace(/\$/g, '').replace(/\/share/gi, '').trim();

  let wasBillions = false;
  const lower = s.toLowerCase();
  if (unit.toLowerCase().includes('m') && (lower.endsWith('bn') || lower.endsWith('b'))) {
    wasBillions = true;
    s = s.replace(/bn$/i, '').replace(/b$/i, '').trim();
  } else {
    s = s.replace(/(mm|mn|m|x|yrs|years|yr|shares)$/i, '').trim();
  }

  const parsed = Number(s);
  if (!Number.isFinite(parsed)) {
    return {
      value: null,
      wasPercent,
      wasBillions,
      rawCleaned: s,
      error: `Could not read "${trimmed}" as a number. Try digits with an optional decimal (e.g. 1400 or 8.5).`,
    };
  }

  const scaled = wasBillions ? parsed * 1000 : parsed;
  return {
    value: scaled,
    wasPercent,
    wasBillions,
    rawCleaned: s,
  };
}

export function gradeNumericStep(
  step: NumericExerciseStep,
  rawAnswer: string
): NumericGradeResult {
  const parsed = parseNumericInput(rawAnswer, step.unit);
  if (parsed.value === null) {
    return {
      status: 'invalid',
      parsedValue: null,
      feedback: parsed.error || 'Enter a numeric value.',
      showWorkedSolution: false,
    };
  }

  let candidate = parsed.value;

  // Accept decimal form for percentages when appropriate (e.g., 0.30 for 30%)
  if (
    step.unit === '%' &&
    step.acceptDecimalForPercent !== false &&
    !parsed.wasPercent &&
    Math.abs(candidate) > 0 &&
    Math.abs(candidate) <= 1 &&
    Math.abs(step.expectedValue) > 1
  ) {
    const asPercent = candidate * 100;
    const tolDec = Math.max(
      step.toleranceAbs,
      (step.toleranceRel ?? 0) * Math.abs(step.expectedValue)
    );
    if (Math.abs(asPercent - step.expectedValue) <= tolDec) {
      candidate = asPercent;
    }
  }

  const tolerance = Math.max(
    step.toleranceAbs,
    (step.toleranceRel ?? 0) * Math.abs(step.expectedValue)
  );

  if (Math.abs(candidate - step.expectedValue) <= tolerance) {
    return {
      status: 'correct',
      parsedValue: candidate,
      feedback: `Correct (${step.workedSolution.result}). ${step.workedSolution.interpretation}`,
      showWorkedSolution: true,
    };
  }

  // Check recognizable diagnostics first
  for (const diag of step.diagnostics) {
    if (diag.matchValue !== undefined) {
      const dTol = diag.matchTolerance ?? Math.max(step.toleranceAbs, Math.abs(diag.matchValue) * 0.015);
      if (Math.abs(candidate - diag.matchValue) <= dTol) {
        return {
          status: 'diagnostic',
          parsedValue: candidate,
          diagnosticId: diag.id,
          misconceptionTag: diag.misconceptionTag,
          feedback: diag.message,
          hintToFix: diag.hintToFix,
          showWorkedSolution: false,
        };
      }
    }
    if (diag.condition === 'negative' && candidate < 0 && step.expectedValue >= 0) {
      return {
        status: 'diagnostic',
        parsedValue: candidate,
        diagnosticId: diag.id,
        misconceptionTag: diag.misconceptionTag,
        feedback: diag.message,
        hintToFix: diag.hintToFix,
        showWorkedSolution: false,
      };
    }
    if (diag.condition === 'g_ge_wacc' && candidate < 0) {
      return {
        status: 'diagnostic',
        parsedValue: candidate,
        diagnosticId: diag.id,
        misconceptionTag: diag.misconceptionTag,
        feedback: diag.message,
        hintToFix: diag.hintToFix,
        showWorkedSolution: false,
      };
    }
  }

  return {
    status: 'incorrect',
    parsedValue: candidate,
    feedback: `Your entry (${rawAnswer.trim()}) is outside the expected range for ${step.unit} (${step.timingLabel}). Check your units, timing, and formula inputs, then retry or reveal the worked solution.`,
    hintToFix: `Formula check: ${step.workedSolution.formula}. Timing: ${step.timingLabel}.`,
    showWorkedSolution: false,
  };
}

export function gradeChoiceStep(
  step: ChoiceExerciseStep,
  selectedOptionId: string
): ChoiceGradeResult {
  const diag = step.optionDiagnostics[selectedOptionId];
  if (selectedOptionId === step.correctOptionId) {
    return {
      status: 'correct',
      feedback: diag?.feedback || step.workedSolution.explanation,
    };
  }
  return {
    status: 'incorrect',
    feedback:
      diag?.feedback ||
      'Re-check the underlying valuation mechanism and try again.',
    misconceptionTag: diag?.misconceptionTag,
  };
}

/**
 * Generates deterministic fresh numeric variants for spaced retrieval and post-diagnostic retries.
 */
export function buildFreshVariantExercise(
  baseExercise: Exercise,
  seed: number
): Exercise {
  const s = Math.abs(seed) % 5;
  if (baseExercise.variantTemplateId === 'w7-terminal-reinvestment') {
    const scenarios = [
      { ebit: 120, roic: 0.12, wacc: 0.09, g1: 0.03, g2: 0.045 },
      { ebit: 80, roic: 0.10, wacc: 0.085, g1: 0.025, g2: 0.04 },
      { ebit: 150, roic: 0.15, wacc: 0.09, g1: 0.03, g2: 0.045 },
      { ebit: 90, roic: 0.12, wacc: 0.08, g1: 0.024, g2: 0.036 },
      { ebit: 200, roic: 0.10, wacc: 0.08, g1: 0.02, g2: 0.03 },
    ];
    const p = scenarios[s];
    const tv1 = calculateStableTerminalValue({
      ebitAfterTax: p.ebit,
      roic: p.roic,
      wacc: p.wacc,
      stableGrowth: p.g1,
    });
    const tv2 = calculateStableTerminalValue({
      ebitAfterTax: p.ebit,
      roic: p.roic,
      wacc: p.wacc,
      stableGrowth: p.g2,
    });
    const tvZeroSpread = calculateStableTerminalValue({
      ebitAfterTax: p.ebit,
      roic: p.wacc,
      wacc: p.wacc,
      stableGrowth: p.g1,
    });
    const wrongUnadjusted = Number(((tv1.fcff! / (p.wacc - p.g2))).toFixed(1));
    const g1Pct = (p.g1 * 100).toFixed(1).replace(/\.0$/, '');
    const g2Pct = (p.g2 * 100).toFixed(1).replace(/\.0$/, '');
    const roicPct = (p.roic * 100).toFixed(1).replace(/\.0$/, '');
    const waccPct = (p.wacc * 100).toFixed(1).replace(/\.0$/, '');

    return {
      ...baseExercise,
      id: `${baseExercise.id}-v${s + 1}`,
      title: `${baseExercise.title} — Fresh Variant #${s + 1}`,
      intro: `Synthetic mature firm (Variant #${s + 1}): Year N+1 expected EBIT(1 − t) = $${p.ebit}m, sustainable ROIC on new capital = ${roicPct}%, WACC = ${waccPct}%, initial perpetual growth = ${g1Pct}%. All values are terminal-date values at end of Year N (undiscounted to today).`,
      contextTable: {
        caption: `Fresh Variant #${s + 1} — Stable-State Inputs (Synthetic)`,
        headers: ['Input', 'Base Case', 'Higher Growth Case', 'Zero-Spread Transfer'],
        rows: [
          ['First Stable Year EBIT(1−t)', `$${p.ebit}m`, `$${p.ebit}m`, `$${p.ebit}m`],
          ['Sustainable ROIC', `${roicPct}%`, `${roicPct}%`, `${waccPct}% (= WACC)`],
          ['WACC', `${waccPct}%`, `${waccPct}%`, `${waccPct}%`],
          ['Perpetual Growth (g)', `${g1Pct}%`, `${g2Pct}%`, `${g1Pct}% or ${g2Pct}%`],
        ],
      },
      steps: [
        baseExercise.steps[0],
        {
          id: `${baseExercise.id}-v${s + 1}-s2`,
          kind: 'numeric',
          prompt: `At ${g1Pct}% perpetual growth and ${roicPct}% ROIC, calculate the terminal-date value of operating assets (end of Year N, undiscounted).`,
          unit: '$m',
          timingLabel: 'Terminal date (end of Year N, undiscounted)',
          inputConvention: 'Enter value in $ millions (e.g., 1500)',
          expectedValue: Number(tv1.terminalValue!.toFixed(1)),
          toleranceAbs: Math.max(2, tv1.terminalValue! * 0.005),
          diagnostics: [
            {
              id: 'forgot-reinvestment',
              matchValue: Number((p.ebit / (p.wacc - p.g1)).toFixed(1)),
              matchTolerance: 5,
              message: `You capitalized full EBIT(1 − t) ($${p.ebit}m) without subtracting reinvestment required to sustain ${g1Pct}% growth.`,
              hintToFix: `Reinvestment rate = g / ROIC = ${g1Pct}% / ${roicPct}% = ${(tv1.reinvestmentRate! * 100).toFixed(1)}%. Multiply EBIT(1 − t) by (1 − reinvestment rate) first.`,
              misconceptionTag: 'tv-omitted-reinvestment',
            },
          ],
          workedSolution: {
            formula: 'TV_N = [EBIT(1−t) × (1 − g / ROIC)] / (WACC − g)',
            substitution: `Reinvestment = ${g1Pct}% / ${roicPct}% = ${(tv1.reinvestmentRate! * 100).toFixed(1)}%. FCFF = $${p.ebit}m × (1 − ${(tv1.reinvestmentRate!).toFixed(3)}) = $${tv1.fcff!.toFixed(1)}m. TV = $${tv1.fcff!.toFixed(1)}m / (${waccPct}% − ${g1Pct}%)`,
            result: `$${tv1.terminalValue!.toFixed(1)}m`,
            units: '$m',
            timing: 'End of Year N (terminal date, undiscounted)',
            interpretation: `Growing at ${g1Pct}% requires ${(tv1.reinvestmentRate! * 100).toFixed(1)}% reinvestment; because ROIC (${roicPct}%) exceeds WACC (${waccPct}%), that growth adds value.`,
          },
        },
        {
          id: `${baseExercise.id}-v${s + 1}-s3`,
          kind: 'numeric',
          prompt: `Now raise perpetual growth from ${g1Pct}% to ${g2Pct}% (ROIC still ${roicPct}%, WACC still ${waccPct}%). What is the new terminal-date value of operating assets?`,
          unit: '$m',
          timingLabel: 'Terminal date (end of Year N, undiscounted)',
          inputConvention: 'Enter value in $ millions',
          expectedValue: Number(tv2.terminalValue!.toFixed(1)),
          toleranceAbs: Math.max(2, tv2.terminalValue! * 0.005),
          diagnostics: [
            {
              id: 'denominator-only-error',
              matchValue: wrongUnadjusted,
              matchTolerance: Math.max(3, wrongUnadjusted * 0.01),
              message: `Diagnostic triggered ($${wrongUnadjusted}m): You lowered the denominator to (${waccPct}% − ${g2Pct}%) while keeping the old $${tv1.fcff!.toFixed(1)}m FCFF from the ${g1Pct}% case.`,
              hintToFix: `Update the numerator too: at ${g2Pct}% growth, reinvestment rises to ${g2Pct}% / ${roicPct}% = ${(tv2.reinvestmentRate! * 100).toFixed(1)}%, so FCFF drops to $${tv2.fcff!.toFixed(1)}m.`,
              misconceptionTag: 'tv-growth-without-reinvestment',
            },
          ],
          workedSolution: {
            formula: 'TV_N = [EBIT(1−t) × (1 − g / ROIC)] / (WACC − g)',
            substitution: `Reinvestment = ${g2Pct}% / ${roicPct}% = ${(tv2.reinvestmentRate! * 100).toFixed(1)}%. FCFF = $${tv2.fcff!.toFixed(1)}m. TV = $${tv2.fcff!.toFixed(1)}m / (${waccPct}% − ${g2Pct}%)`,
            result: `$${tv2.terminalValue!.toFixed(1)}m`,
            units: '$m',
            timing: 'End of Year N (terminal date, undiscounted)',
            interpretation: `Higher growth cuts terminal FCFF to $${tv2.fcff!.toFixed(1)}m, partially offsetting the lower denominator. Value still rises modestly only because ROIC (${roicPct}%) > WACC (${waccPct}%).`,
          },
        },
        {
          id: `${baseExercise.id}-v${s + 1}-s4`,
          kind: 'numeric',
          prompt: `Transfer: If sustainable ROIC drops to ${waccPct}% (= WACC), what is the terminal-date value of operating assets under BOTH ${g1Pct}% and ${g2Pct}% growth?`,
          unit: '$m',
          timingLabel: 'Terminal date (end of Year N, undiscounted)',
          inputConvention: 'Enter value in $ millions',
          expectedValue: Number(tvZeroSpread.terminalValue!.toFixed(1)),
          toleranceAbs: Math.max(2, tvZeroSpread.terminalValue! * 0.005),
          diagnostics: [],
          workedSolution: {
            formula: 'When ROIC = WACC, TV_N = EBIT(1−t) / WACC (independent of g)',
            substitution: `$${p.ebit}m / ${waccPct}% = $${tvZeroSpread.terminalValue!.toFixed(1)}m`,
            result: `$${tvZeroSpread.terminalValue!.toFixed(1)}m`,
            units: '$m',
            timing: 'End of Year N (terminal date, undiscounted)',
            interpretation: `When ROIC equals WACC, every dollar reinvested earns exactly its cost of capital (zero NPV), so perpetual growth adds zero value.`,
          },
        },
      ],
    };
  }

  if (baseExercise.variantTemplateId === 'w4-wacc-market-weights') {
    const scenarios = [
      { unlevBeta: 0.9, tax: 0.25, mktEq: 1200, mktDebt: 400, bookEq: 500, rf: 0.042, erp: 0.048, kd: 0.064 },
      { unlevBeta: 1.05, tax: 0.21, mktEq: 1500, mktDebt: 500, bookEq: 600, rf: 0.040, erp: 0.050, kd: 0.060 },
      { unlevBeta: 0.85, tax: 0.24, mktEq: 900, mktDebt: 300, bookEq: 450, rf: 0.045, erp: 0.045, kd: 0.068 },
      { unlevBeta: 1.10, tax: 0.25, mktEq: 2000, mktDebt: 500, bookEq: 800, rf: 0.043, erp: 0.047, kd: 0.062 },
      { unlevBeta: 0.95, tax: 0.22, mktEq: 1600, mktDebt: 400, bookEq: 700, rf: 0.041, erp: 0.049, kd: 0.058 },
    ];
    const p = scenarios[s];
    const dToE = p.mktDebt / p.mktEq;
    const levBeta = releverBeta(p.unlevBeta, p.tax, dToE);
    const ke = p.rf + levBeta * p.erp;
    const w = calculateWacc({
      costOfEquity: ke,
      preTaxCostOfDebt: p.kd,
      marginalTaxRate: p.tax,
      marketEquity: p.mktEq,
      marketDebt: p.mktDebt,
    });
    const wrongPreTax = (w.equityWeight * ke + w.debtWeight * p.kd) * 100;
    const bookW = calculateWacc({
      costOfEquity: ke,
      preTaxCostOfDebt: p.kd,
      marginalTaxRate: p.tax,
      marketEquity: p.bookEq,
      marketDebt: p.mktDebt,
    }).wacc * 100;

    return {
      ...baseExercise,
      id: `${baseExercise.id}-v${s + 1}`,
      title: `${baseExercise.title} — Fresh Variant #${s + 1}`,
      intro: `Synthetic operating company (Variant #${s + 1}): Unlevered peer beta = ${p.unlevBeta.toFixed(2)}, marginal tax rate = ${(p.tax * 100).toFixed(0)}%, Market Equity = $${p.mktEq}m (Book Equity = $${p.bookEq}m), Market Debt = $${p.mktDebt}m, Risk-free rate = ${(p.rf * 100).toFixed(1)}%, ERP = ${(p.erp * 100).toFixed(1)}%, Pre-tax cost of debt = ${(p.kd * 100).toFixed(1)}%.`,
      steps: [
        {
          id: `${baseExercise.id}-v${s + 1}-s1`,
          kind: 'numeric',
          prompt: `Compute WACC using market-value weights and after-tax cost of debt (in %).`,
          unit: '%',
          timingLabel: 'Forward annual discount rate',
          inputConvention: 'Enter percentage (e.g., 8.45)',
          expectedValue: Number((w.wacc * 100).toFixed(2)),
          toleranceAbs: 0.08,
          acceptDecimalForPercent: true,
          diagnostics: [
            {
              id: 'pretax-kd-error',
              matchValue: Number(wrongPreTax.toFixed(2)),
              matchTolerance: 0.08,
              message: `Diagnostic (${wrongPreTax.toFixed(2)}%): You used pre-tax cost of debt instead of multiplying by (1 − marginal tax rate).`,
              hintToFix: `After-tax Kd = ${(p.kd * 100).toFixed(1)}% × (1 − ${(p.tax * 100).toFixed(0)}%) = ${(w.afterTaxCostOfDebt * 100).toFixed(2)}%.`,
              misconceptionTag: 'wacc-pretax-debt',
            },
            {
              id: 'book-weights-error',
              matchValue: Number(bookW.toFixed(2)),
              matchTolerance: 0.08,
              message: `Diagnostic (${bookW.toFixed(2)}%): You weighted WACC with Book Equity ($${p.bookEq}m) instead of Market Equity ($${p.mktEq}m), over-weighting debt.`,
              hintToFix: `Use market weights: E/(D+E) = ${(w.equityWeight * 100).toFixed(1)}%, D/(D+E) = ${(w.debtWeight * 100).toFixed(1)}%.`,
              misconceptionTag: 'wacc-book-weights',
            },
          ],
          workedSolution: {
            formula: 'β_L = β_U × [1 + (1 − t)(D/E)]; ke = Rf + β_L × ERP; WACC = w_E·ke + w_D·kd·(1−t)',
            substitution: `β_L = ${levBeta.toFixed(3)}, ke = ${(ke * 100).toFixed(2)}%, kd(1−t) = ${(w.afterTaxCostOfDebt * 100).toFixed(2)}%, w_E = ${(w.equityWeight * 100).toFixed(1)}%, w_D = ${(w.debtWeight * 100).toFixed(1)}%`,
            result: `${(w.wacc * 100).toFixed(2)}%`,
            units: '%',
            timing: 'Forward annual WACC',
            interpretation: `Market-value weights reflect the economic capital structure investors actually buy today.`,
          },
        },
      ],
    };
  }

  return baseExercise;
}
