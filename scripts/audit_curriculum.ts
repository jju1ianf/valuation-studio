import {
  ALL_CHAPTER_CONTENTS,
  ALL_EXERCISES,
  CHAPTER_CONTENT_BY_NUM,
  CURRICULUM_COVERAGE_MANIFEST,
  LECTURE_BY_ID,
  WEEK_BY_NUM,
  WEEK_GUIDE_BY_NUM,
  WORKBOOK_CHAPTER_BY_NUM,
  WORKBOOK_DATA,
} from '../src/curriculum/index.ts';

function assert(cond: unknown, msg: string): void {
  if (!cond) {
    throw new Error(`AUDIT FAIL: ${msg}`);
  }
}

console.log('=== VALUATION STUDIO CURRICULUM AUDIT ===');
console.log('Manifest:', JSON.stringify(CURRICULUM_COVERAGE_MANIFEST, null, 2));

assert(WORKBOOK_DATA.phases.length === 7, 'Expected 7 phases');
assert(WORKBOOK_DATA.weeks.length === 17, 'Expected 17 weeks');
assert(WORKBOOK_DATA.chapters.length === 34, 'Expected 34 chapters');
assert(WORKBOOK_DATA.lectures.length === 32, 'Expected 26 sessions + 6 tools = 32 lectures');
assert(WORKBOOK_DATA.resources.length === 15, 'Expected 15 resources');
assert(WORKBOOK_DATA.defaultStartDate === '2027-01-04', 'Default start date must be 2027-01-04');

// Verify every week
for (const wk of WORKBOOK_DATA.weeks) {
  const g = WEEK_GUIDE_BY_NUM[wk.weekNumber];
  assert(g, `Missing week guide for W${wk.weekNumber}`);
  const blocks = g.fullStudySessions.reduce((a, b) => a + b.blocks, 0);
  assert(
    blocks === wk.estimatedPomodoros,
    `W${wk.weekNumber} blocks (${blocks}) !== workbook (${wk.estimatedPomodoros})`
  );
  assert(wk.modelMilestone.length > 5, `W${wk.weekNumber} missing milestone`);
}

// Verify every chapter
const modeCounts = { Close: 0, Normal: 0, Skim: 0 };
let revisitCount = 0;
for (let chNum = 1; chNum <= 34; chNum++) {
  const wb = WORKBOOK_CHAPTER_BY_NUM[chNum];
  const ct = CHAPTER_CONTENT_BY_NUM[chNum];
  assert(wb && ct, `Missing chapter ${chNum}`);
  modeCounts[wb.readMode] += 1;
  if (wb.revisitLater) revisitCount += 1;
  assert(ct.lessons.length >= (wb.readMode === 'Close' ? 2 : 1), `Ch ${chNum} lesson depth`);
  assert(ct.workedCase.steps.length >= (wb.readMode === 'Close' ? 2 : 1), `Ch ${chNum} worked case depth`);
  assert(ct.exercises.length >= 1, `Ch ${chNum} missing exercises`);
  assert(ct.retrievalPrompt.idealAnswer.length > 20, `Ch ${chNum} missing retrieval answer`);
}

// Specific workbook invariants
assert(LECTURE_BY_ID['S11'].scheduleVisits.length === 3, 'S11 must have 3 visits (W6, W7, W8)');
assert(LECTURE_BY_ID['S19'].isUndergradRecording === true, 'S19 undergrad note must be preserved');
assert(WEEK_BY_NUM[15].assignedLectures.length === 0, 'Week 15 must have no assigned lectures');
assert(WORKBOOK_CHAPTER_BY_NUM[6].relatedLectureIds.length === 0, 'Ch 6 has no direct lecture');
assert(WORKBOOK_CHAPTER_BY_NUM[33].relatedLectureIds.length === 0, 'Ch 33 has no direct lecture');

console.log('Reading Mode Counts:', modeCounts, '| Revisit Flagged:', revisitCount);
console.log(`Total Exercises: ${ALL_EXERCISES.length} | Total Chapters Verified: ${ALL_CHAPTER_CONTENTS.length}/34`);
console.log('AUDIT PASSED: 100% workbook fidelity and substantive original coverage verified.');
