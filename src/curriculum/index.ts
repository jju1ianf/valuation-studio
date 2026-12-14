import workbookJson from './workbookData.json';
import { WEEK_GUIDES } from './weekGuides';
import { CHAPTERS_PHASE_1 } from './chaptersPhase1';
import { CHAPTERS_PHASE_2 } from './chaptersPhase2';
import { CHAPTERS_PHASE_3 } from './chaptersPhase3';
import { CHAPTERS_PHASE_4 } from './chaptersPhase4';
import { CHAPTERS_PHASE_5 } from './chaptersPhase5';
import { CHAPTERS_PHASE_6A } from './chaptersPhase6a';
import { CHAPTERS_PHASE_6B } from './chaptersPhase6b';
import { CHAPTERS_PHASE_7 } from './chaptersPhase7';
import type {
  ChapterContent,
  Exercise,
  WeekGuide,
  WorkbookChapter,
  WorkbookData,
  WorkbookLecture,
  WorkbookResource,
  WorkbookWeek,
} from '../types';

export const WORKBOOK_DATA: WorkbookData = workbookJson as WorkbookData;

export const ALL_CHAPTER_CONTENTS: ChapterContent[] = [
  ...CHAPTERS_PHASE_1,
  ...CHAPTERS_PHASE_2,
  ...CHAPTERS_PHASE_3,
  ...CHAPTERS_PHASE_4,
  ...CHAPTERS_PHASE_5,
  ...CHAPTERS_PHASE_6A,
  ...CHAPTERS_PHASE_6B,
  ...CHAPTERS_PHASE_7,
].sort((a, b) => a.chapterNumber - b.chapterNumber);

export const CHAPTER_CONTENT_BY_NUM: Record<number, ChapterContent> = Object.fromEntries(
  ALL_CHAPTER_CONTENTS.map((c) => [c.chapterNumber, c])
);

export const WORKBOOK_CHAPTER_BY_NUM: Record<number, WorkbookChapter> = Object.fromEntries(
  WORKBOOK_DATA.chapters.map((c) => [c.chapterNumber, c])
);

export const WEEK_BY_NUM: Record<number, WorkbookWeek> = Object.fromEntries(
  WORKBOOK_DATA.weeks.map((w) => [w.weekNumber, w])
);

export const WEEK_GUIDE_BY_NUM: Record<number, WeekGuide> = Object.fromEntries(
  WEEK_GUIDES.map((g) => [g.weekNumber, g])
);

export const LECTURE_BY_ID: Record<string, WorkbookLecture> = Object.fromEntries(
  WORKBOOK_DATA.lectures.map((l) => [l.id, l])
);

export const ALL_EXERCISES: Exercise[] = ALL_CHAPTER_CONTENTS.flatMap((c) => c.exercises);

export const EXERCISE_BY_ID: Record<string, Exercise> = Object.fromEntries(
  ALL_EXERCISES.map((ex) => [ex.id, ex])
);

export function getResourcesForWeek(weekNumber: number): {
  primary: WorkbookResource[];
  contextual: WorkbookResource[];
  references: WorkbookResource[];
} {
  const primary = WORKBOOK_DATA.resources.filter((r) => r.isPrimaryCourse);
  const contextual = WORKBOOK_DATA.resources.filter(
    (r) => !r.isPrimaryCourse && !r.isReferenceYear && r.relevantWeeks.includes(weekNumber)
  );
  const references = WORKBOOK_DATA.resources.filter((r) => r.isReferenceYear);
  return { primary, contextual, references };
}

export function getChapterLectures(chapterNumber: number): WorkbookLecture[] {
  const ch = WORKBOOK_CHAPTER_BY_NUM[chapterNumber];
  if (!ch) return [];
  return ch.relatedLectureIds
    .map((id) => LECTURE_BY_ID[id])
    .filter((x): x is WorkbookLecture => Boolean(x));
}

export function getWeekAssignedLectures(weekNumber: number): Array<{
  lecture: WorkbookLecture;
  purpose: string;
  isReview: boolean;
}> {
  const wk = WEEK_BY_NUM[weekNumber];
  if (!wk) return [];
  return wk.assignedLectures
    .map((v) => {
      const lecture = LECTURE_BY_ID[v.lectureId];
      if (!lecture) return null;
      return { lecture, purpose: v.purpose, isReview: v.isReview };
    })
    .filter((x): x is { lecture: WorkbookLecture; purpose: string; isReview: boolean } =>
      Boolean(x)
    );
}

export const CURRICULUM_COVERAGE_MANIFEST = {
  curriculumVersion: WORKBOOK_DATA.curriculumVersion,
  totalWeeksWorkbook: WORKBOOK_DATA.weeks.length,
  totalWeekGuidesAuthored: WEEK_GUIDES.length,
  totalChaptersWorkbook: WORKBOOK_DATA.chapters.length,
  totalChaptersAuthored: ALL_CHAPTER_CONTENTS.length,
  totalExercisesAuthored: ALL_EXERCISES.length,
  totalStepsAuthored: ALL_EXERCISES.reduce((acc, ex) => acc + ex.steps.length, 0),
  totalLecturesWorkbook: WORKBOOK_DATA.lectures.length,
  totalResourcesWorkbook: WORKBOOK_DATA.resources.length,
  totalPomodorosWorkbook: WORKBOOK_DATA.totalPomodoros,
  totalPomodorosInWeekGuides: WEEK_GUIDES.reduce(
    (acc, g) => acc + g.fullStudySessions.reduce((s, b) => s + b.blocks, 0),
    0
  ),
};
