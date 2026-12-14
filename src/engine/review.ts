import type {
  AttemptOutcome,
  AttemptRecord,
  ConceptReviewItem,
  MasteryState,
} from '../types';
import { addDaysIso, todayIso } from './schedule';

/** Transparent spaced-retrieval intervals in days */
export const REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30] as const;

export function createInitialReviewItem(params: {
  conceptId: string;
  conceptLabel: string;
  chapterNumber: number;
  weekNumber: number;
  exerciseId: string;
  nowIso?: string;
}): ConceptReviewItem {
  const today = params.nowIso ?? todayIso();
  return {
    conceptId: params.conceptId,
    conceptLabel: params.conceptLabel,
    chapterNumber: params.chapterNumber,
    weekNumber: params.weekNumber,
    exerciseId: params.exerciseId,
    intervalStep: 0,
    intervalDays: REVIEW_INTERVALS_DAYS[0],
    dueDate: today,
    lastReviewedAt: null,
    firstAttemptCorrectCount: 0,
    totalAttempts: 0,
    retryCount: 0,
    revealedCount: 0,
    misconceptionHistory: [],
    masteryState: 'unseen',
  };
}

export function deriveMasteryState(item: ConceptReviewItem): MasteryState {
  if (item.totalAttempts === 0) return 'unseen';
  const lastMisconception = item.misconceptionHistory[item.misconceptionHistory.length - 1];
  const hadRecentError =
    item.intervalStep === 0 &&
    (item.revealedCount > 0 ||
      Boolean(lastMisconception) ||
      item.firstAttemptCorrectCount === 0);

  if (hadRecentError) return 'needs_review';
  if (item.firstAttemptCorrectCount >= 2 && item.intervalStep >= 2) {
    return 'mastered';
  }
  return 'developing';
}

export function applyAttemptToReviewItem(
  existing: ConceptReviewItem | undefined,
  attempt: AttemptRecord
): ConceptReviewItem {
  const today = attempt.timestamp.slice(0, 10);
  const base: ConceptReviewItem =
    existing ??
    createInitialReviewItem({
      conceptId: attempt.conceptId,
      conceptLabel: attempt.conceptLabel,
      chapterNumber: attempt.chapterNumber,
      weekNumber: attempt.weekNumber,
      exerciseId: attempt.exerciseId,
      nowIso: today,
    });

  const next: ConceptReviewItem = {
    ...base,
    lastReviewedAt: attempt.timestamp,
    totalAttempts: base.totalAttempts + 1,
    misconceptionHistory: [...base.misconceptionHistory],
  };

  switch (attempt.outcome) {
    case 'unaided_correct': {
      next.firstAttemptCorrectCount += attempt.isFirstAttempt ? 1 : 0;
      const nextStep = Math.min(
        REVIEW_INTERVALS_DAYS.length - 1,
        base.totalAttempts === 0 ? 1 : base.intervalStep + 1
      );
      next.intervalStep = nextStep;
      next.intervalDays = REVIEW_INTERVALS_DAYS[nextStep];
      next.dueDate = addDaysIso(today, next.intervalDays);
      break;
    }
    case 'retried_correct': {
      next.retryCount += 1;
      // Retrying after a miss resolves the step, but schedules a fresh-number retest tomorrow
      next.intervalStep = 0;
      next.intervalDays = REVIEW_INTERVALS_DAYS[0];
      next.dueDate = addDaysIso(today, REVIEW_INTERVALS_DAYS[0]);
      break;
    }
    case 'self_assessed_strong': {
      next.firstAttemptCorrectCount += attempt.isFirstAttempt ? 1 : 0;
      const nextStep = Math.min(
        REVIEW_INTERVALS_DAYS.length - 1,
        base.totalAttempts === 0 ? 1 : base.intervalStep + 1
      );
      next.intervalStep = nextStep;
      next.intervalDays = REVIEW_INTERVALS_DAYS[nextStep];
      next.dueDate = addDaysIso(today, next.intervalDays);
      break;
    }
    case 'self_assessed_partial': {
      next.intervalStep = 0;
      next.intervalDays = REVIEW_INTERVALS_DAYS[0];
      next.dueDate = addDaysIso(today, REVIEW_INTERVALS_DAYS[0]);
      break;
    }
    case 'revealed_solution': {
      next.revealedCount += 1;
      next.intervalStep = 0;
      next.intervalDays = REVIEW_INTERVALS_DAYS[0];
      next.dueDate = today; // Immediately eligible for fresh recall
      break;
    }
    case 'diagnostic_triggered':
    case 'incorrect':
    case 'self_assessed_missed': {
      next.intervalStep = 0;
      next.intervalDays = REVIEW_INTERVALS_DAYS[0];
      next.dueDate = today; // Prioritized immediately
      if (attempt.misconceptionTag || attempt.diagnosticMessage) {
        next.misconceptionHistory.push({
          tag: attempt.misconceptionTag || 'conceptual-miss',
          message:
            attempt.diagnosticMessage ||
            `Missed on ${attempt.conceptLabel} (entered "${attempt.answerRaw}")`,
          timestamp: attempt.timestamp,
        });
      }
      break;
    }
  }

  next.masteryState = deriveMasteryState(next);
  return next;
}

export function getReviewQueueSummary(
  queue: Record<string, ConceptReviewItem>,
  referenceDateIso: string = todayIso()
): {
  dueNow: ConceptReviewItem[];
  recentErrors: ConceptReviewItem[];
  developing: ConceptReviewItem[];
  mastered: ConceptReviewItem[];
  fourMinuteSet: ConceptReviewItem[];
} {
  const items = Object.values(queue);
  const dueNow = items
    .filter((i) => i.dueDate <= referenceDateIso)
    .sort((a, b) => {
      // Prioritize needs_review + misconception count, then oldest due date
      const aErr = a.masteryState === 'needs_review' ? 0 : 1;
      const bErr = b.masteryState === 'needs_review' ? 0 : 1;
      if (aErr !== bErr) return aErr - bErr;
      if (a.dueDate !== b.dueDate) return a.dueDate.localeCompare(b.dueDate);
      return b.misconceptionHistory.length - a.misconceptionHistory.length;
    });

  const recentErrors = items
    .filter((i) => i.masteryState === 'needs_review' || i.misconceptionHistory.length > 0)
    .sort((a, b) =>
      (b.lastReviewedAt || '').localeCompare(a.lastReviewedAt || '')
    );

  const developing = items.filter((i) => i.masteryState === 'developing');
  const mastered = items.filter((i) => i.masteryState === 'mastered');

  // 4-minute subway set: up to 3 highest-priority due or recent-error items
  const fourMinuteSet = (dueNow.length > 0 ? dueNow : recentErrors).slice(0, 3);

  return {
    dueNow,
    recentErrors,
    developing,
    mastered,
    fourMinuteSet,
  };
}

export function describeOutcomeLabel(outcome: AttemptOutcome): string {
  switch (outcome) {
    case 'unaided_correct':
      return 'Unaided correct (1st try)';
    case 'retried_correct':
      return 'Correct on retry';
    case 'diagnostic_triggered':
      return 'Diagnostic caught misconception';
    case 'incorrect':
      return 'Incorrect attempt';
    case 'revealed_solution':
      return 'Solution revealed';
    case 'self_assessed_strong':
      return 'Self-assessed: strong';
    case 'self_assessed_partial':
      return 'Self-assessed: partial';
    case 'self_assessed_missed':
      return 'Self-assessed: needs review';
  }
}
