import type { WorkbookData, WorkbookWeek } from '../types';

export interface ScheduledWeek {
  week: WorkbookWeek;
  startDate: string; // ISO YYYY-MM-DD
  endDate: string;   // ISO YYYY-MM-DD
  status: 'upcoming' | 'current' | 'past';
  isCompleted: boolean;
}

const MS_PER_DAY = 86_400_000;

export function parseIsoDate(iso: string): Date {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!m) {
    throw new Error(`Invalid ISO date: ${iso}`);
  }
  const year = Number(m[1]);
  const month = Number(m[2]) - 1;
  const day = Number(m[3]);
  const dt = new Date(Date.UTC(year, month, day));
  if (
    dt.getUTCFullYear() !== year ||
    dt.getUTCMonth() !== month ||
    dt.getUTCDate() !== day
  ) {
    throw new Error(`Out-of-range calendar date: ${iso}`);
  }
  return dt;
}

export function isValidIsoDate(iso: string): boolean {
  try {
    parseIsoDate(iso);
    return true;
  } catch {
    return false;
  }
}

export function addDaysIso(iso: string, days: number): string {
  const dt = parseIsoDate(iso);
  const shifted = new Date(dt.getTime() + days * MS_PER_DAY);
  return shifted.toISOString().slice(0, 10);
}

export function diffDaysIso(fromIso: string, toIso: string): number {
  const a = parseIsoDate(fromIso).getTime();
  const b = parseIsoDate(toIso).getTime();
  return Math.round((b - a) / MS_PER_DAY);
}

export function todayIso(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortDate(iso: string): string {
  const dt = parseIsoDate(iso);
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

export function formatFullDate(iso: string): string {
  const dt = parseIsoDate(iso);
  return dt.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

export function computeCourseEndDate(startDate: string, totalWeeks = 17): string {
  // Exact match to workbook formula: StartDate + 7 * 17 - 1
  return addDaysIso(startDate, totalWeeks * 7 - 1);
}

export function computeSchedule(
  workbook: WorkbookData,
  startDate: string,
  completedWeeks: Record<number, boolean> = {},
  referenceDateIso: string = todayIso()
): ScheduledWeek[] {
  const safeStart = isValidIsoDate(startDate)
    ? startDate
    : workbook.defaultStartDate;

  return workbook.weeks.map((week) => {
    // Exact match to workbook formula: StartDate + 7 * (WeekNumber - 1)
    const wStart = addDaysIso(safeStart, (week.weekNumber - 1) * 7);
    const wEnd = addDaysIso(wStart, 6);
    let status: 'upcoming' | 'current' | 'past' = 'upcoming';
    if (referenceDateIso >= wStart && referenceDateIso <= wEnd) {
      status = 'current';
    } else if (referenceDateIso > wEnd) {
      status = 'past';
    }
    return {
      week,
      startDate: wStart,
      endDate: wEnd,
      status,
      isCompleted: Boolean(completedWeeks[week.weekNumber]),
    };
  });
}

export function getRecommendedDueWeek(
  schedule: ScheduledWeek[],
  currentStudyWeek: number
): {
  calendarWeek: ScheduledWeek;
  pacingLabel: string;
  missedWeeks: ScheduledWeek[];
} {
  const current =
    schedule.find((s) => s.status === 'current') ||
    (schedule[0]?.status === 'upcoming'
      ? schedule[0]
      : schedule[schedule.length - 1]);

  const missedWeeks = schedule.filter(
    (s) => s.status === 'past' && !s.isCompleted
  );

  let pacingLabel = 'On schedule';
  if (schedule[0] && current.status === 'upcoming') {
    pacingLabel =
      currentStudyWeek > 1
        ? `Studying ahead (Week ${currentStudyWeek} before ${formatShortDate(schedule[0].startDate)} launch)`
        : `Starts ${formatFullDate(schedule[0].startDate)} — ready to start early`;
  } else if (currentStudyWeek > current.week.weekNumber) {
    pacingLabel = `Ahead by ${currentStudyWeek - current.week.weekNumber} wk`;
  } else if (missedWeeks.length > 0) {
    pacingLabel = `${missedWeeks.length} prior wk${missedWeeks.length > 1 ? 's' : ''} open — resume at your pace`;
  }

  return {
    calendarWeek: current,
    pacingLabel,
    missedWeeks,
  };
}
