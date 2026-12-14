import type { AppState } from '../types';
import { createSampleCompany } from './modelEngine';
import { isValidIsoDate } from './schedule';

export const STORAGE_KEY = 'valuation_studio_state_v1';
export const CURRENT_SCHEMA_VERSION = 1 as const;

export function createDefaultState(
  defaultStartDate = '2027-01-04',
  curriculumVersion = '1.0.0'
): AppState {
  const sample = createSampleCompany();
  return {
    schemaVersion: CURRENT_SCHEMA_VERSION,
    curriculumVersion,
    theme: 'light',
    startDate: defaultStartDate,
    studyMode: 'commute',
    currentPosition: {
      weekNumber: 1,
      chapterNumber: 1,
      exerciseId: 'ch1-three-arguments',
      stepIndex: 0,
    },
    drafts: {},
    completedReadings: {},
    completedLectures: {},
    completedExercises: {},
    weekStatuses: {},
    completedMilestones: {},
    attempts: [],
    reviewQueue: {},
    notes: {},
    activeCompanyId: sample.id,
    companies: {
      [sample.id]: sample,
    },
    offlinePack: {
      status: 'not_saved',
      cachedCount: 0,
      totalCount: 0,
    },
    lastSavedAt: new Date().toISOString(),
  };
}

export function loadState(
  defaultStartDate = '2027-01-04',
  curriculumVersion = '1.0.0'
): AppState {
  const fallback = createDefaultState(defaultStartDate, curriculumVersion);
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    const validated = validateAndMigrateState(parsed, defaultStartDate, curriculumVersion);
    return validated.ok ? validated.state : fallback;
  } catch {
    return fallback;
  }
}

export function saveState(state: AppState): { ok: boolean; error?: string } {
  try {
    const payload: AppState = {
      ...state,
      schemaVersion: CURRENT_SCHEMA_VERSION,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to save locally.',
    };
  }
}

export function exportBackupJson(state: AppState): string {
  const envelope = {
    app: 'valuation-studio',
    backupFormatVersion: 1,
    exportedAt: new Date().toISOString(),
    state,
  };
  return JSON.stringify(envelope, null, 2);
}

export function validateAndMigrateState(
  raw: unknown,
  defaultStartDate = '2027-01-04',
  curriculumVersion = '1.0.0'
): { ok: true; state: AppState } | { ok: false; error: string } {
  if (!raw || typeof raw !== 'object') {
    return { ok: false, error: 'Backup payload must be a valid JSON object.' };
  }

  const maybeEnvelope = raw as Record<string, unknown>;
  const candidate =
    maybeEnvelope.app === 'valuation-studio' &&
    maybeEnvelope.state &&
    typeof maybeEnvelope.state === 'object'
      ? (maybeEnvelope.state as Record<string, unknown>)
      : maybeEnvelope;

  if (candidate.schemaVersion !== 1) {
    return {
      ok: false,
      error: `Unsupported or missing schemaVersion (expected 1, got ${String(candidate.schemaVersion)}). Existing study progress was left untouched.`,
    };
  }

  if (typeof candidate.startDate !== 'string' || !isValidIsoDate(candidate.startDate)) {
    return {
      ok: false,
      error: 'Invalid startDate in backup file. Existing study progress was left untouched.',
    };
  }

  if (!Array.isArray(candidate.attempts)) {
    return {
      ok: false,
      error: 'Missing attempts array in backup file. Existing study progress was left untouched.',
    };
  }

  if (!candidate.companies || typeof candidate.companies !== 'object') {
    return {
      ok: false,
      error: 'Missing companies object in backup file. Existing study progress was left untouched.',
    };
  }

  const base = createDefaultState(defaultStartDate, curriculumVersion);
  const companies = candidate.companies as AppState['companies'];
  if (!companies['sample-northstar']) {
    companies['sample-northstar'] = base.companies['sample-northstar'];
  }

  const activeCompanyId =
    typeof candidate.activeCompanyId === 'string' && companies[candidate.activeCompanyId]
      ? candidate.activeCompanyId
      : 'sample-northstar';

  const currentPos =
    candidate.currentPosition && typeof candidate.currentPosition === 'object'
      ? (candidate.currentPosition as AppState['currentPosition'])
      : base.currentPosition;

  const merged: AppState = {
    schemaVersion: 1,
    curriculumVersion,
    theme: candidate.theme === 'slate' ? 'slate' : 'light',
    startDate: candidate.startDate,
    studyMode: candidate.studyMode === 'full' ? 'full' : 'commute',
    currentPosition: {
      weekNumber: Number(currentPos.weekNumber) || 1,
      chapterNumber: Number(currentPos.chapterNumber) || 1,
      exerciseId: String(currentPos.exerciseId || base.currentPosition.exerciseId),
      stepIndex: Number(currentPos.stepIndex) || 0,
    },
    drafts:
      candidate.drafts && typeof candidate.drafts === 'object'
        ? (candidate.drafts as AppState['drafts'])
        : {},
    completedReadings:
      candidate.completedReadings && typeof candidate.completedReadings === 'object'
        ? (candidate.completedReadings as AppState['completedReadings'])
        : {},
    completedLectures:
      candidate.completedLectures && typeof candidate.completedLectures === 'object'
        ? (candidate.completedLectures as AppState['completedLectures'])
        : {},
    completedExercises:
      candidate.completedExercises && typeof candidate.completedExercises === 'object'
        ? (candidate.completedExercises as AppState['completedExercises'])
        : {},
    weekStatuses:
      candidate.weekStatuses && typeof candidate.weekStatuses === 'object'
        ? (candidate.weekStatuses as AppState['weekStatuses'])
        : {},
    completedMilestones:
      candidate.completedMilestones && typeof candidate.completedMilestones === 'object'
        ? (candidate.completedMilestones as AppState['completedMilestones'])
        : {},
    attempts: candidate.attempts as AppState['attempts'],
    reviewQueue:
      candidate.reviewQueue && typeof candidate.reviewQueue === 'object'
        ? (candidate.reviewQueue as AppState['reviewQueue'])
        : {},
    notes:
      candidate.notes && typeof candidate.notes === 'object'
        ? (candidate.notes as AppState['notes'])
        : {},
    activeCompanyId,
    companies,
    offlinePack:
      candidate.offlinePack && typeof candidate.offlinePack === 'object'
        ? (candidate.offlinePack as AppState['offlinePack'])
        : base.offlinePack,
    lastSavedAt:
      typeof candidate.lastSavedAt === 'string'
        ? candidate.lastSavedAt
        : new Date().toISOString(),
  };

  return { ok: true, state: merged };
}

export function importBackupJson(
  jsonText: string,
  defaultStartDate = '2027-01-04',
  curriculumVersion = '1.0.0'
): { ok: true; state: AppState } | { ok: false; error: string } {
  try {
    const parsed = JSON.parse(jsonText);
    return validateAndMigrateState(parsed, defaultStartDate, curriculumVersion);
  } catch {
    return {
      ok: false,
      error: 'Backup file is not valid JSON. Existing study progress was left untouched.',
    };
  }
}
