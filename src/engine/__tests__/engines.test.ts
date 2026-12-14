import { describe, expect, it } from 'vitest';
import workbookJson from '../../curriculum/workbookData.json';
import type { WorkbookData } from '../../types';
import {
  computeCourseEndDate,
  computeSchedule,
  getRecommendedDueWeek,
} from '../schedule';
import {
  calculateStableTerminalValue,
  calculateWacc,
  gradeNumericStep,
  parseNumericInput,
  releverBeta,
  unleverBeta,
} from '../grader';
import {
  applyAttemptToReviewItem,
  getReviewQueueSummary,
  REVIEW_INTERVALS_DAYS,
} from '../review';
import {
  createBlankUserCompany,
  createSampleCompany,
  evaluateCompanyModel,
  exportModelToCsv,
} from '../modelEngine';
import {
  createDefaultState,
  exportBackupJson,
  importBackupJson,
} from '../storage';

const workbook = workbookJson as WorkbookData;

describe('Schedule Engine', () => {
  it('reproduces workbook StartDate and 17-week calendar formulas exactly', () => {
    expect(workbook.defaultStartDate).toBe('2027-01-04');
    expect(computeCourseEndDate('2027-01-04', 17)).toBe('2027-05-02');
    const sched = computeSchedule(workbook, '2027-01-04', {}, '2027-01-04');
    expect(sched).toHaveLength(17);
    expect(sched[0].startDate).toBe('2027-01-04');
    expect(sched[0].endDate).toBe('2027-01-10');
    expect(sched[0].status).toBe('current');
    expect(sched[16].startDate).toBe('2027-04-26');
    expect(sched[16].endDate).toBe('2027-05-02');
  });

  it('shifts all 17 weeks cleanly when start date moves', () => {
    const shifted = computeSchedule(workbook, '2027-02-01', { 1: true }, '2027-02-10');
    expect(shifted[0].startDate).toBe('2027-02-01');
    expect(shifted[1].startDate).toBe('2027-02-08');
    expect(shifted[1].status).toBe('current');
    expect(shifted[0].isCompleted).toBe(true);
    const due = getRecommendedDueWeek(shifted, 4);
    expect(due.pacingLabel).toContain('Ahead');
  });
});

describe('Grading & Valuation Math Engine', () => {
  it('computes the Week 7 benchmark independently and catches g >= WACC', () => {
    const tv3 = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.10,
      wacc: 0.08,
      stableGrowth: 0.03,
    });
    expect(tv3.valid).toBe(true);
    expect(tv3.reinvestmentRate).toBeCloseTo(0.30, 6);
    expect(tv3.fcff).toBeCloseTo(70, 6);
    expect(tv3.terminalValue).toBeCloseTo(1400, 6);

    const tv4 = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.10,
      wacc: 0.08,
      stableGrowth: 0.04,
    });
    expect(tv4.valid).toBe(true);
    expect(tv4.reinvestmentRate).toBeCloseTo(0.40, 6);
    expect(tv4.fcff).toBeCloseTo(60, 6);
    expect(tv4.terminalValue).toBeCloseTo(1500, 6);

    const tvZeroSpread3 = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.08,
      wacc: 0.08,
      stableGrowth: 0.03,
    });
    const tvZeroSpread4 = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.08,
      wacc: 0.08,
      stableGrowth: 0.04,
    });
    expect(tvZeroSpread3.terminalValue).toBeCloseTo(1250, 6);
    expect(tvZeroSpread4.terminalValue).toBeCloseTo(1250, 6);

    // g == WACC and g > WACC must fail cleanly
    const equalGuard = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.10,
      wacc: 0.08,
      stableGrowth: 0.08,
    });
    expect(equalGuard.valid).toBe(false);
    expect(equalGuard.error).toMatch(/strictly less than WACC/i);

    const greaterGuard = calculateStableTerminalValue({
      ebitAfterTax: 100,
      roic: 0.12,
      wacc: 0.08,
      stableGrowth: 0.09,
    });
    expect(greaterGuard.valid).toBe(false);
  });

  it('parses equivalent forms and triggers the $1,750m Week 7 diagnostic', () => {
    expect(parseNumericInput('$1,400m', '$m').value).toBe(1400);
    expect(parseNumericInput('1.4b', '$m').value).toBe(1400);
    expect(parseNumericInput('(45.5)', '$m').value).toBe(-45.5);
    expect(parseNumericInput('8.25%', '%').value).toBe(8.25);

    const step = {
      id: 'w7-s3',
      kind: 'numeric' as const,
      prompt: 'Terminal value at 4% growth',
      unit: '$m',
      timingLabel: 'Terminal date (undiscounted)',
      inputConvention: 'Enter $m',
      expectedValue: 1500,
      toleranceAbs: 2,
      diagnostics: [
        {
          id: 'tv-denominator-only',
          matchValue: 1750,
          matchTolerance: 5,
          message: 'You lowered the denominator to (8% - 4%) while keeping the old $70m cash flow.',
          hintToFix: 'Recompute reinvestment = 4% / 10% = 40%, so FCFF = $60m.',
          misconceptionTag: 'tv-growth-without-reinvestment',
        },
      ],
      workedSolution: {
        formula: 'TV = FCFF / (WACC - g)',
        substitution: '$60m / (8% - 4%)',
        result: '$1,500m',
        units: '$m',
        timing: 'Terminal date (undiscounted)',
        interpretation: 'Higher growth requires more reinvestment.',
      },
    };

    const diagRes = gradeNumericStep(step, '$1,750m');
    expect(diagRes.status).toBe('diagnostic');
    expect(diagRes.misconceptionTag).toBe('tv-growth-without-reinvestment');
    expect(diagRes.showWorkedSolution).toBe(false);

    const okRes = gradeNumericStep(step, '1.5B');
    expect(okRes.status).toBe('correct');
  });

  it('unlevers/relevers beta and calculates market-weight WACC', () => {
    const bu = unleverBeta(1.24, 0.25, 0.40); // 1.24 / 1.30 = 0.95385
    expect(bu).toBeCloseTo(0.95385, 4);
    const bl = releverBeta(bu, 0.25, 0.20); // 0.95385 * 1.15 = 1.0969
    expect(bl).toBeCloseTo(1.09692, 4);
    const w = calculateWacc({
      costOfEquity: 0.095,
      preTaxCostOfDebt: 0.06,
      marginalTaxRate: 0.25,
      marketEquity: 800,
      marketDebt: 200,
    });
    expect(w.afterTaxCostOfDebt).toBeCloseTo(0.045, 6);
    expect(w.wacc).toBeCloseTo(0.8 * 0.095 + 0.2 * 0.045, 6);
  });
});

describe('Review & Mastery Engine', () => {
  it('separates first-attempt mastery from retries, diagnostics and revealed solutions', () => {
    const miss = applyAttemptToReviewItem(undefined, {
      id: 'a1',
      exerciseId: 'ch12-tv-benchmark',
      stepId: 's3',
      chapterNumber: 12,
      weekNumber: 7,
      conceptId: 'tv-reinvestment-link',
      conceptLabel: 'Terminal growth & reinvestment consistency',
      outcome: 'diagnostic_triggered',
      isFirstAttempt: true,
      attemptNumber: 1,
      answerRaw: '1750',
      misconceptionTag: 'tv-growth-without-reinvestment',
      diagnosticMessage: 'Used old $70m cash flow with new 4% denominator.',
      timestamp: '2027-02-15T10:00:00Z',
    });
    expect(miss.masteryState).toBe('needs_review');
    expect(miss.misconceptionHistory).toHaveLength(1);
    expect(miss.dueDate).toBe('2027-02-15');

    const retry = applyAttemptToReviewItem(miss, {
      id: 'a2',
      exerciseId: 'ch12-tv-benchmark',
      stepId: 's3',
      chapterNumber: 12,
      weekNumber: 7,
      conceptId: 'tv-reinvestment-link',
      conceptLabel: 'Terminal growth & reinvestment consistency',
      outcome: 'retried_correct',
      isFirstAttempt: false,
      attemptNumber: 2,
      answerRaw: '1500',
      timestamp: '2027-02-15T10:02:00Z',
    });
    expect(retry.retryCount).toBe(1);
    expect(retry.firstAttemptCorrectCount).toBe(0);
    expect(retry.intervalDays).toBe(REVIEW_INTERVALS_DAYS[0]);

    const summary = getReviewQueueSummary({ [retry.conceptId]: retry }, '2027-02-16');
    expect(summary.dueNow).toHaveLength(1);
    expect(summary.fourMinuteSet).toHaveLength(1);
  });
});

describe('Running Company Model Engine', () => {
  it('reconciles Northstar across Weeks 4, 5, 8, 9, 11 and 17 and propagates upstream edits', () => {
    const sample = createSampleCompany();
    const baseOut = evaluateCompanyModel(sample);
    expect(baseOut.valid).toBe(true);
    expect(baseOut.wacc).toBeGreaterThan(0.07);
    expect(baseOut.wacc).toBeLessThan(0.11);
    expect(baseOut.fcffValuePerShare).toBeGreaterThan(40);
    expect(baseOut.fcffValuePerShare).toBeLessThan(120);
    expect(baseOut.peerEstimates).toHaveLength(4);
    expect(baseOut.scenarios).toHaveLength(3);
    expect(baseOut.scenarios[0].valuePerShare).toBeLessThan(baseOut.scenarios[1].valuePerShare);
    expect(baseOut.scenarios[2].valuePerShare).toBeGreaterThan(baseOut.scenarios[1].valuePerShare);

    // Verify Week 9 bridge exact arithmetic reconciliation
    const manualEq =
      baseOut.operatingAssetsValue +
      baseOut.plusCash +
      baseOut.plusCrossHoldings -
      baseOut.lessDebt -
      baseOut.lessMinorityInterest -
      baseOut.lessEmployeeOptions;
    expect(baseOut.commonEquityValue).toBeCloseTo(manualEq, 6);
    expect(baseOut.fcffValuePerShare).toBeCloseTo(
      manualEq / sample.inputs.dilutedShares.value,
      6
    );

    // Upstream change propagation: raise target operating margin by +200 bps
    const modified = structuredClone(sample);
    modified.inputs.targetOperatingMargin.value += 2.0;
    const modOut = evaluateCompanyModel(modified);
    expect(modOut.fcffValuePerShare).toBeGreaterThan(baseOut.fcffValuePerShare);
    expect(modOut.expectedScenarioValuePerShare).toBeGreaterThan(
      baseOut.expectedScenarioValuePerShare
    );

    // CSV export works cleanly
    const csv = exportModelToCsv(sample, baseOut);
    expect(csv).toContain('Northstar Industrial Controls Inc.');
    expect(csv).toContain('FCFF Intrinsic Value / Share');

    // User company isolation
    const userCo = createBlankUserCompany('Acme Corp', 'ACME', 'Industrials');
    expect(userCo.isSample).toBe(false);
    expect(userCo.id).not.toBe(sample.id);
  });
});

describe('Storage & Backup Round Trip', () => {
  it('exports, validates, restores cleanly, and rejects corrupted imports without mutating state', () => {
    const state = createDefaultState('2027-01-04', '1.0.0');
    state.startDate = '2027-02-08';
    state.completedReadings[1] = true;
    state.notes['week-1'] = 'Check 10-K debt footnote.';

    const json = exportBackupJson(state);
    const restored = importBackupJson(json);
    expect(restored.ok).toBe(true);
    if (restored.ok) {
      expect(restored.state.startDate).toBe('2027-02-08');
      expect(restored.state.completedReadings[1]).toBe(true);
      expect(restored.state.notes['week-1']).toBe('Check 10-K debt footnote.');
    }

    const badJson = importBackupJson('{broken');
    expect(badJson.ok).toBe(false);

    const badSchema = importBackupJson(JSON.stringify({ schemaVersion: 99, startDate: '2027-01-04' }));
    expect(badSchema.ok).toBe(false);
  });
});
