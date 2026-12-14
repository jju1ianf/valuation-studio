import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Clock,
  Download,
  PlayCircle,
  RotateCcw,
  Train,
  WifiOff,
} from 'lucide-react';
import type { AppState, AttemptRecord, StudyMode } from '../types';
import {
  ALL_EXERCISES,
  CHAPTER_CONTENT_BY_NUM,
  EXERCISE_BY_ID,
  WEEK_BY_NUM,
  WEEK_GUIDE_BY_NUM,
  WORKBOOK_CHAPTER_BY_NUM,
  WORKBOOK_DATA,
} from '../curriculum';
import {
  computeSchedule,
  formatFullDate,
  formatShortDate,
  getRecommendedDueWeek,
} from '../engine/schedule';
import { getReviewQueueSummary } from '../engine/review';
import { ExerciseRunner } from './ExerciseRunner';

interface StudyViewProps {
  state: AppState;
  isOnline: boolean;
  onSaveOfflinePack: () => void;
  onSetStudyMode: (mode: StudyMode) => void;
  onOpenCourseWeek: (weekNumber: number, chapterNumber?: number) => void;
  onOpenReview: () => void;
  onOpenModel: () => void;
  onDraftChange: (
    exerciseId: string,
    stepInputs: Record<string, string>,
    activeStepIndex: number
  ) => void;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onMarkExerciseComplete: (exerciseId: string) => void;
  onAdvancePosition: (weekNumber: number, chapterNumber: number, exerciseId: string) => void;
}

export const StudyView: React.FC<StudyViewProps> = ({
  state,
  isOnline,
  onSaveOfflinePack,
  onSetStudyMode,
  onOpenCourseWeek,
  onOpenReview,
  onOpenModel,
  onDraftChange,
  onRecordAttempt,
  onMarkExerciseComplete,
  onAdvancePosition,
}) => {
  const [workspaceOpen, setWorkspaceOpen] = useState<boolean>(false);

  const curWeekNum = state.currentPosition.weekNumber;
  const curChapterNum = state.currentPosition.chapterNumber;
  const curWeek = WEEK_BY_NUM[curWeekNum] || WEEK_BY_NUM[1];
  const curGuide = WEEK_GUIDE_BY_NUM[curWeekNum] || WEEK_GUIDE_BY_NUM[1];
  const curWbChapter =
    WORKBOOK_CHAPTER_BY_NUM[curChapterNum] ||
    WORKBOOK_CHAPTER_BY_NUM[curWeek.chapterNumbers[0]];
  const curChapterContent = CHAPTER_CONTENT_BY_NUM[curWbChapter.chapterNumber];

  const activeExercise =
    EXERCISE_BY_ID[state.currentPosition.exerciseId] ||
    EXERCISE_BY_ID[curGuide.commutePlan.recommendedExerciseId] ||
    curChapterContent.exercises[0];

  const activeDraft = state.drafts[activeExercise.id];
  const hasDraft = Boolean(
    activeDraft &&
      Object.values(activeDraft.stepInputs).some((v) => v && v.trim().length > 0)
  );

  const completedWeeks: Record<number, boolean> = {};
  for (const w of WORKBOOK_DATA.weeks) {
    completedWeeks[w.weekNumber] = state.weekStatuses[w.weekNumber] === 'done';
  }
  const schedule = computeSchedule(WORKBOOK_DATA, state.startDate, completedWeeks);
  const dueInfo = getRecommendedDueWeek(schedule, curWeekNum);
  const currentWeekSchedule = schedule.find((s) => s.week.weekNumber === curWeekNum);
  const reviewSummary = getReviewQueueSummary(state.reviewQueue);

  const readingsDone = Object.values(state.completedReadings).filter(Boolean).length;
  const exercisesDone = Object.values(state.completedExercises).filter(Boolean).length;
  const coursePct = Math.round(
    ((readingsDone + exercisesDone) / (34 + ALL_EXERCISES.length)) * 100
  );

  const handleNextExercise = () => {
    const chExercises = curChapterContent.exercises;
    const curIdx = chExercises.findIndex((e) => e.id === activeExercise.id);
    if (curIdx >= 0 && curIdx + 1 < chExercises.length) {
      onAdvancePosition(curWeekNum, curWbChapter.chapterNumber, chExercises[curIdx + 1].id);
      return;
    }
    const chPosInWeek = curWeek.chapterNumbers.indexOf(curWbChapter.chapterNumber);
    if (chPosInWeek >= 0 && chPosInWeek + 1 < curWeek.chapterNumbers.length) {
      const nextChNum = curWeek.chapterNumbers[chPosInWeek + 1];
      const nextEx = CHAPTER_CONTENT_BY_NUM[nextChNum].exercises[0];
      onAdvancePosition(curWeekNum, nextChNum, nextEx.id);
      return;
    }
    if (curWeekNum < 17) {
      const nextWk = WEEK_BY_NUM[curWeekNum + 1];
      const nextCh = nextWk.chapterNumbers[0];
      const nextEx = CHAPTER_CONTENT_BY_NUM[nextCh].exercises[0];
      onAdvancePosition(curWeekNum + 1, nextCh, nextEx.id);
    }
  };

  if (workspaceOpen) {
    return (
      <div className="page-narrow">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '16px',
          }}
        >
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setWorkspaceOpen(false)}
          >
            ← Study Notebook
          </button>
          <span className="status-tag steel">
            Week {curWeekNum} · Ch {curWbChapter.chapterNumber} ({curWbChapter.readMode})
          </span>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => onOpenCourseWeek(curWeekNum, curWbChapter.chapterNumber)}
          >
            <BookOpen size={15} /> Read Ch {curWbChapter.chapterNumber} Lesson
          </button>
        </div>

        <ExerciseRunner
          key={activeExercise.id}
          exercise={activeExercise}
          draft={activeDraft}
          attempts={state.attempts}
          onDraftChange={onDraftChange}
          onRecordAttempt={onRecordAttempt}
          onMarkExerciseComplete={onMarkExerciseComplete}
          onNextAction={handleNextExercise}
          nextActionLabel="Next Exercise"
        />
      </div>
    );
  }

  return (
    <div className="page-narrow">
      {/* WARM NOTEBOOK HERO CARD */}
      <section className="ruled-panel accent-left" aria-label="Resume current study task">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '12px',
          }}
        >
          <span className="eyebrow">
            Week {curWeekNum} of 17 · {curWeek.phaseLabel} · Ch {curWbChapter.chapterNumber} ({curWbChapter.readMode})
          </span>
          {hasDraft ? (
            <span className="status-tag warn">In-progress draft saved</span>
          ) : (
            <span className="status-tag steel">Ready to study</span>
          )}
        </div>

        <h1 className="page-title" style={{ marginTop: 0 }}>
          {curWbChapter.title}
        </h1>
        <p className="page-lead" style={{ marginBottom: '16px' }}>
          {curGuide.decisionQuestion}
        </p>

        {/* Active question preview card */}
        <div className="rule-callout" style={{ marginBottom: '16px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '8px',
              marginBottom: '4px',
            }}
          >
            <span style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)' }}>
              {hasDraft ? 'Pick up where you left off' : 'Up next in your notebook'}
            </span>
            <span className="mono muted" style={{ fontSize: '0.74rem' }}>
              ~{activeExercise.estimatedMinutes} min
            </span>
          </div>
          <div style={{ fontWeight: 700, color: 'var(--ink)', fontSize: '0.98rem', marginBottom: '4px' }}>
            {activeExercise.title}
          </div>
          <div style={{ fontSize: '0.88rem', color: 'var(--ink-2)' }}>
            {activeExercise.steps[activeDraft?.activeStepIndex ?? 0]?.prompt}
          </div>
          {hasDraft && activeDraft && (
            <div
              style={{
                marginTop: '8px',
                paddingTop: '8px',
                borderTop: '1px solid var(--border)',
                fontSize: '0.82rem',
                color: 'var(--warn)',
              }}
            >
              Saved draft (Step {(activeDraft.activeStepIndex ?? 0) + 1}):{' '}
              <strong>
                {Object.values(activeDraft.stepInputs).find((v) => v.trim())?.slice(0, 72)}
              </strong>
            </div>
          )}
        </div>

        {/* Mode toggle + Primary Resume CTA */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
            marginBottom: '14px',
          }}
        >
          <div className="seg-bar" role="group" aria-label="Study session length">
            <button
              type="button"
              className={`seg-btn${state.studyMode === 'commute' ? ' active' : ''}`}
              onClick={() => onSetStudyMode('commute')}
            >
              <Train size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              4-Min Commute
            </button>
            <button
              type="button"
              className={`seg-btn${state.studyMode === 'full' ? ' active' : ''}`}
              onClick={() => onSetStudyMode('full')}
            >
              <Clock size={14} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Full Study ({curWeek.estimatedPomodoros}×25m)
            </button>
          </div>
          <span className="mono muted" style={{ fontSize: '0.76rem' }}>
            {readingsDone}/34 ch · {exercisesDone}/{ALL_EXERCISES.length} ex ({coursePct}%)
          </span>
        </div>

        <div className="btn-row">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            data-testid="resume-study-btn"
            style={{ flex: '1 1 240px' }}
            onClick={() => setWorkspaceOpen(true)}
          >
            <PlayCircle size={19} />
            {hasDraft ? 'Resume Question' : `Resume · Week ${curWeekNum} Exercise`}
            <ArrowRight size={17} />
          </button>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => onOpenCourseWeek(curWeekNum, curWbChapter.chapterNumber)}
          >
            <BookOpen size={16} /> Read Ch {curWbChapter.chapterNumber}
          </button>
        </div>

        {/* OFFLINE SUBWAY TRAVEL BAR */}
        <div
          style={{
            marginTop: '18px',
            paddingTop: '14px',
            borderTop: '1px solid var(--border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '10px',
          }}
          data-testid="offline-readiness-bar"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: '1 1 220px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <span
                className={`status-tag ${
                  state.offlinePack.status === 'ready'
                    ? 'ready'
                    : state.offlinePack.status === 'interrupted'
                    ? 'error'
                    : 'warn'
                }`}
              >
                {state.offlinePack.status === 'ready' ? (
                  <>
                    <CheckCircle2 size={13} /> OFFLINE READY · {state.offlinePack.cachedCount} files
                  </>
                ) : state.offlinePack.status === 'downloading' ? (
                  'Saving for subway travel...'
                ) : state.offlinePack.status === 'interrupted' ? (
                  'Offline save interrupted'
                ) : (
                  'Not saved for subway yet'
                )}
              </span>
              <span className="muted" style={{ fontSize: '0.76rem' }}>
                {!isOnline ? (
                  <>
                    <WifiOff size={12} style={{ verticalAlign: '-1px', marginRight: 4 }} />
                    Network: Offline
                  </>
                ) : (
                  'Network: Online'
                )}
              </span>
            </div>
            <span className="muted" style={{ fontSize: '0.8rem' }}>
              {state.offlinePack.status === 'ready'
                ? 'All 34 chapters, exercises, solutions, review queue & model work with zero signal. Lectures open online.'
                : state.offlinePack.error ||
                  'Download the full course once on Wi-Fi so lessons, drills, and your model work underground.'}
            </span>
          </div>

          <button
            type="button"
            className="btn"
            data-testid="save-offline-btn"
            disabled={state.offlinePack.status === 'downloading'}
            onClick={onSaveOfflinePack}
          >
            <Download size={15} />
            {state.offlinePack.status === 'ready' ? 'Refresh Offline Pack' : 'Save for Offline'}
          </button>
        </div>
      </section>

      {/* QUICK-LAUNCH STUDY TILES (Poker Zero inspired) */}
      <div className="quick-grid">
        <button
          type="button"
          className="quick-tile"
          onClick={() => {
            const ex = EXERCISE_BY_ID[curGuide.commutePlan.recommendedExerciseId];
            if (ex) {
              onAdvancePosition(ex.weekNumber, ex.chapterNumber, ex.id);
              setWorkspaceOpen(true);
            }
          }}
        >
          <div className="quick-tile-head">
            <span>
              <Train size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              4-Min Subway Drill
            </span>
            <ArrowRight size={14} />
          </div>
          <strong>Week {curWeekNum} Focus Task</strong>
          <span>{curGuide.commutePlan.focusTask}</span>
        </button>

        <button
          type="button"
          className="quick-tile"
          onClick={onOpenReview}
        >
          <div className="quick-tile-head">
            <span>
              <RotateCcw size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Spaced Recall
            </span>
            <ArrowRight size={14} />
          </div>
          <strong>
            {reviewSummary.dueNow.length > 0
              ? `${reviewSummary.dueNow.length} concepts due now`
              : 'Practice fresh variants'}
          </strong>
          <span>
            {reviewSummary.recentErrors.length > 0
              ? `${reviewSummary.recentErrors.length} recent mistake${reviewSummary.recentErrors.length === 1 ? '' : 's'} queued with fresh numbers.`
              : 'Re-test mechanisms across chapters with fresh numbers.'}
          </span>
        </button>

        <button
          type="button"
          className="quick-tile"
          onClick={onOpenModel}
        >
          <div className="quick-tile-head">
            <span>
              <Briefcase size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Running Model
            </span>
            <ArrowRight size={14} />
          </div>
          <strong>
            {state.companies[state.activeCompanyId]?.name || 'Northstar Controls'} (
            {state.companies[state.activeCompanyId]?.ticker || 'NSIC'})
          </strong>
          <span>Week {curWeekNum} milestone: {curWeek.modelMilestone}</span>
        </button>

        <button
          type="button"
          className="quick-tile"
          onClick={() => onOpenCourseWeek(dueInfo.calendarWeek.week.weekNumber)}
        >
          <div className="quick-tile-head">
            <span>
              <Calendar size={13} style={{ verticalAlign: '-2px', marginRight: 5 }} />
              Syllabus &amp; Due Week
            </span>
            <ArrowRight size={14} />
          </div>
          <strong>
            Week {dueInfo.calendarWeek.week.weekNumber} ·{' '}
            {currentWeekSchedule
              ? `${formatShortDate(currentWeekSchedule.startDate)} – ${formatShortDate(currentWeekSchedule.endDate)}`
              : formatFullDate(state.startDate)}
          </strong>
          <span>{dueInfo.pacingLabel} · Starts {formatFullDate(state.startDate)}</span>
        </button>
      </div>

      {/* FULL STUDY SESSION BREAKDOWN WHEN FULL STUDY MODE SELECTED */}
      {state.studyMode === 'full' && (
        <>
          <div className="section-bar">
            <h2>Week {curWeekNum} Study Plan</h2>
            <span className="mono muted" style={{ fontSize: '0.78rem' }}>
              {curWeek.estimatedPomodoros} × 25m blocks est.
            </span>
          </div>
          <div className="ruled-panel" style={{ padding: '6px 18px' }}>
            {curGuide.fullStudySessions.map((sess, i) => (
              <div
                key={i}
                style={{
                  padding: '12px 0',
                  borderBottom:
                    i < curGuide.fullStudySessions.length - 1
                      ? '1px solid var(--border)'
                      : 'none',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '12px',
                  alignItems: 'baseline',
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.94rem' }}>{sess.title}</div>
                  <div className="muted" style={{ fontSize: '0.84rem' }}>
                    {sess.detail}
                  </div>
                </div>
                <span className="status-tag steel" style={{ flexShrink: 0 }}>
                  {sess.blocks} × 25m
                </span>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};
