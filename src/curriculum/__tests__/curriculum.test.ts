import { describe, expect, it } from 'vitest';
import {
  ALL_CHAPTER_CONTENTS,
  ALL_EXERCISES,
  CHAPTER_CONTENT_BY_NUM,
  CURRICULUM_COVERAGE_MANIFEST,
  EXERCISE_BY_ID,
  LECTURE_BY_ID,
  WEEK_BY_NUM,
  WEEK_GUIDE_BY_NUM,
  WORKBOOK_CHAPTER_BY_NUM,
  WORKBOOK_DATA,
} from '../index';
import { buildFreshVariantExercise, gradeNumericStep } from '../../engine/grader';

describe('Full Curriculum Audit Against Workbook', () => {
  it('covers 100% of 7 phases, 17 weeks, 34 chapters, 32 lectures and 15 resources', () => {
    expect(WORKBOOK_DATA.phases).toHaveLength(7);
    expect(WORKBOOK_DATA.weeks).toHaveLength(17);
    expect(WORKBOOK_DATA.chapters).toHaveLength(34);
    expect(WORKBOOK_DATA.lectures).toHaveLength(32); // 26 sessions + 6 tools
    expect(WORKBOOK_DATA.resources).toHaveLength(15);

    expect(CURRICULUM_COVERAGE_MANIFEST.totalWeekGuidesAuthored).toBe(17);
    expect(CURRICULUM_COVERAGE_MANIFEST.totalChaptersAuthored).toBe(34);
    expect(CURRICULUM_COVERAGE_MANIFEST.totalPomodorosInWeekGuides).toBe(
      WORKBOOK_DATA.totalPomodoros
    );
  });

  it('matches every week pomodoro budget, mixed reading mode, repeated lecture, and Week 15 lecture-free path', () => {
    for (const wk of WORKBOOK_DATA.weeks) {
      const guide = WEEK_GUIDE_BY_NUM[wk.weekNumber];
      expect(guide, `Missing guide for Week ${wk.weekNumber}`).toBeDefined();
      const sumBlocks = guide.fullStudySessions.reduce((a, b) => a + b.blocks, 0);
      expect(sumBlocks, `Week ${wk.weekNumber} pomodoro budget mismatch`).toBe(
        wk.estimatedPomodoros
      );
      expect(
        EXERCISE_BY_ID[guide.commutePlan.recommendedExerciseId],
        `Week ${wk.weekNumber} commute exercise missing`
      ).toBeDefined();
    }

    // Mixed-mode weeks verified
    expect(WORKBOOK_CHAPTER_BY_NUM[3].readMode).toBe('Skim');
    expect(WORKBOOK_CHAPTER_BY_NUM[4].readMode).toBe('Close');
    expect(WORKBOOK_CHAPTER_BY_NUM[12].readMode).toBe('Close');
    expect(WORKBOOK_CHAPTER_BY_NUM[13].readMode).toBe('Normal');
    expect(WORKBOOK_CHAPTER_BY_NUM[31].readMode).toBe('Normal');
    expect(WORKBOOK_CHAPTER_BY_NUM[32].readMode).toBe('Skim');
    expect(WORKBOOK_CHAPTER_BY_NUM[33].readMode).toBe('Normal');
    expect(WORKBOOK_CHAPTER_BY_NUM[34].readMode).toBe('Normal');

    // Repeated Session 11 stays ONE canonical record with 3 distinct schedule visits
    const s11 = LECTURE_BY_ID['S11'];
    expect(s11).toBeDefined();
    expect(s11.scheduleVisits.map((v) => v.weekNumber)).toEqual([6, 7, 8]);
    expect(s11.scheduleVisits.map((v) => v.purpose.toLowerCase())).toEqual([
      'growth part',
      'terminal value part',
      'customizing dcf models',
    ]);

    // Preserved Session 19 undergrad recording note
    const s19 = LECTURE_BY_ID['S19'];
    expect(s19.isUndergradRecording).toBe(true);
    expect(s19.notes.toLowerCase()).toContain('undergrad');

    // Preserved Week 15 absence of assigned lecture
    expect(WEEK_BY_NUM[15].assignedLectures).toHaveLength(0);
    expect(WORKBOOK_CHAPTER_BY_NUM[26].relatedLectureIds).toHaveLength(0);
    expect(WORKBOOK_CHAPTER_BY_NUM[27].relatedLectureIds).toHaveLength(0);

    // Chapter-level related viewing kept separate from week-level assigned viewing
    expect(WORKBOOK_CHAPTER_BY_NUM[3].relatedLectureIds).toEqual(['Tools #1']);
    expect(WORKBOOK_CHAPTER_BY_NUM[6].relatedLectureIds).toEqual([]);
    expect(WORKBOOK_CHAPTER_BY_NUM[33].relatedLectureIds).toEqual([]);
  });

  it('ensures every assigned lecture (S1-S26) has an offline prep or follow-up prompt', () => {
    const promptedLectureIds = new Set<string>();
    for (let w = 1; w <= 17; w++) {
      for (const lp of WEEK_GUIDE_BY_NUM[w].lecturePrompts) {
        promptedLectureIds.add(lp.lectureId);
        expect(lp.prompt.length).toBeGreaterThan(20);
        expect(lp.keyTakeaway.length).toBeGreaterThan(20);
      }
    }
    for (let s = 1; s <= 26; s++) {
      expect(
        promptedLectureIds.has(`S${s}`),
        `Missing offline prep/follow-up prompt for Session S${s}`
      ).toBe(true);
    }
  });

  it('verifies substantive original content, exercises, solutions and mode-appropriate depth for all 34 chapters', () => {
    for (let chNum = 1; chNum <= 34; chNum++) {
      const wbCh = WORKBOOK_CHAPTER_BY_NUM[chNum];
      const content = CHAPTER_CONTENT_BY_NUM[chNum];
      expect(content, `Missing content for Ch ${chNum}`).toBeDefined();
      expect(content.decisionQuestion.length).toBeGreaterThan(20);
      expect(content.learningObjectives.length).toBeGreaterThanOrEqual(2);
      expect(content.sourceCitations.length).toBeGreaterThanOrEqual(2);
      expect(content.workedCase.steps.length).toBeGreaterThanOrEqual(1);
      expect(content.exercises.length).toBeGreaterThanOrEqual(1);
      expect(content.retrievalPrompt.idealAnswer.length).toBeGreaterThan(20);

      if (wbCh.readMode === 'Close') {
        expect(
          content.lessons.length,
          `Close Ch ${chNum} should have multiple concept lessons`
        ).toBeGreaterThanOrEqual(2);
      }
      if (wbCh.readMode === 'Skim') {
        expect(
          content.mostConsequentialTrap,
          `Skim Ch ${chNum} missing mostConsequentialTrap`
        ).toBeTruthy();
        expect(
          content.revisitReason,
          `Skim Ch ${chNum} missing revisitReason`
        ).toBeTruthy();
        expect(wbCh.revisitLater).toBe(true);
      }
    }
  });

  it('validates every numeric exercise answer and fresh variant generator deterministically', () => {
    for (const ex of ALL_EXERCISES) {
      for (const step of ex.steps) {
        if (step.kind === 'numeric') {
          const res = gradeNumericStep(step, String(step.expectedValue));
          expect(res.status, `Numeric step ${step.id} did not pass its own expectedValue`).toBe('correct');
          for (const d of step.diagnostics) {
            if (d.matchValue !== undefined) {
              const dRes = gradeNumericStep(step, String(d.matchValue));
              expect(
                dRes.status,
                `Diagnostic ${d.id} on ${step.id} did not trigger`
              ).toBe('diagnostic');
            }
          }
        }
      }
    }

    // Verify Week 7 fresh variant produces distinct numbers & passing answers
    const w7 = EXERCISE_BY_ID['ch12-tv-benchmark'];
    const v1 = buildFreshVariantExercise(w7, 0);
    const v2 = buildFreshVariantExercise(w7, 1);
    expect(v1.id).not.toBe(w7.id);
    expect(v1.id).not.toBe(v2.id);
    const s2 = v1.steps[1];
    if (s2.kind === 'numeric') {
      expect(gradeNumericStep(s2, String(s2.expectedValue)).status).toBe('correct');
    }
  });
});
