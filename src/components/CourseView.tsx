import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Circle,
  ExternalLink,
  Flag,
  Play,
  Sparkles,
} from 'lucide-react';
import type { AppState, AttemptRecord, WeekWorkflowStatus } from '../types';
import {
  CHAPTER_CONTENT_BY_NUM,
  getChapterLectures,
  getResourcesForWeek,
  getWeekAssignedLectures,
  WEEK_BY_NUM,
  WEEK_GUIDE_BY_NUM,
  WORKBOOK_CHAPTER_BY_NUM,
  WORKBOOK_DATA,
} from '../curriculum';
import {
  computeCourseEndDate,
  computeSchedule,
  formatFullDate,
  formatShortDate,
  isValidIsoDate,
} from '../engine/schedule';
import { ResponsiveTable } from './ResponsiveTable';
import { ExerciseRunner } from './ExerciseRunner';

interface CourseViewProps {
  state: AppState;
  selectedWeek: number;
  selectedChapter: number | null;
  onSelectWeek: (weekNum: number) => void;
  onSelectChapter: (chNum: number | null) => void;
  onChangeStartDate: (newStartDate: string) => void;
  onToggleReadingDone: (chapterNumber: number) => void;
  onToggleLectureDone: (lectureId: string) => void;
  onSetWeekStatus: (weekNumber: number, status: WeekWorkflowStatus) => void;
  onToggleMilestoneDone: (weekNumber: number) => void;
  onOpenModel: () => void;
  onUpdateNote: (key: string, text: string) => void;
  onDraftChange: (
    exerciseId: string,
    stepInputs: Record<string, string>,
    activeStepIndex: number
  ) => void;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onMarkExerciseComplete: (exerciseId: string) => void;
  onSetCurrentPosition: (weekNum: number, chNum: number, exerciseId: string) => void;
}

export const CourseView: React.FC<CourseViewProps> = ({
  state,
  selectedWeek,
  selectedChapter,
  onSelectWeek,
  onSelectChapter,
  onChangeStartDate,
  onToggleReadingDone,
  onToggleLectureDone,
  onSetWeekStatus,
  onToggleMilestoneDone,
  onOpenModel,
  onUpdateNote,
  onDraftChange,
  onRecordAttempt,
  onMarkExerciseComplete,
  onSetCurrentPosition,
}) => {
  const [showSyllabusPicker, setShowSyllabusPicker] = useState(false);
  const [showRevisitPass, setShowRevisitPass] = useState(false);
  const [dateInput, setDateInput] = useState(state.startDate);
  const [dateError, setDateError] = useState<string | null>(null);
  const [showRefCourses, setShowRefCourses] = useState(false);

  const schedule = computeSchedule(WORKBOOK_DATA, state.startDate);
  const weekSched = schedule.find((s) => s.week.weekNumber === selectedWeek) || schedule[0];
  const week = WEEK_BY_NUM[selectedWeek] || WEEK_BY_NUM[1];
  const guide = WEEK_GUIDE_BY_NUM[selectedWeek] || WEEK_GUIDE_BY_NUM[1];
  const assignedLectures = getWeekAssignedLectures(selectedWeek);
  const resources = getResourcesForWeek(selectedWeek);
  const courseEnd = computeCourseEndDate(state.startDate, WORKBOOK_DATA.totalWeeks);
  const doneWeeksCount = WORKBOOK_DATA.weeks.filter(
    (w) => state.weekStatuses[w.weekNumber] === 'done'
  ).length;
  const revisitChapters = WORKBOOK_DATA.chapters.filter((c) => c.revisitLater);

  const deriveWeekStatus = (wkNum: number): WeekWorkflowStatus => {
    if (state.weekStatuses[wkNum]) return state.weekStatuses[wkNum];
    const w = WEEK_BY_NUM[wkNum];
    if (!w) return 'not_started';
    const anyRead = w.chapterNumbers.some((c) => state.completedReadings[c]);
    const anyLec = w.assignedLectures.some((v) => state.completedLectures[v.lectureId]);
    const anyEx = w.chapterNumbers.some((c) =>
      (CHAPTER_CONTENT_BY_NUM[c]?.exercises || []).some((e) => state.completedExercises[e.id])
    );
    const anyMilestone = Boolean(state.completedMilestones[wkNum]);
    return anyRead || anyLec || anyEx || anyMilestone ? 'in_progress' : 'not_started';
  };
  const currentWeekStatus = deriveWeekStatus(week.weekNumber);

  const handleApplyDate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidIsoDate(dateInput)) {
      setDateError('Enter a valid calendar date (YYYY-MM-DD).');
      return;
    }
    setDateError(null);
    onChangeStartDate(dateInput);
  };

  // ==================== CHAPTER DETAIL WORKING PAGE ====================
  if (selectedChapter !== null) {
    const wbCh = WORKBOOK_CHAPTER_BY_NUM[selectedChapter];
    const chContent = CHAPTER_CONTENT_BY_NUM[selectedChapter];
    const relatedLectures = getChapterLectures(selectedChapter);
    const noteKey = `ch-${selectedChapter}`;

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
            onClick={() => onSelectChapter(null)}
          >
            ← Week {wbCh.weekAssigned} Overview
          </button>
          <button
            type="button"
            className={`checkbox-btn${state.completedReadings[selectedChapter] ? ' checked' : ''}`}
            data-testid={`toggle-reading-ch-${selectedChapter}`}
            onClick={() => onToggleReadingDone(selectedChapter)}
          >
            {state.completedReadings[selectedChapter] ? (
              <>
                <CheckCircle2 size={15} /> Marked Read
              </>
            ) : (
              <>
                <Circle size={15} /> Mark Reading Done
              </>
            )}
          </button>
        </div>

        <div className="ruled-panel accent-left" style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
            <span
              className={`status-tag ${
                wbCh.readMode === 'Close'
                  ? 'steel'
                  : wbCh.readMode === 'Skim'
                  ? 'warn'
                  : ''
              }`}
            >
              {wbCh.readMode} Read
            </span>
            <span className="status-tag">
              Starts p. {wbCh.startPage}
              {wbCh.estimatedPages ? ` (~${wbCh.estimatedPages} pp. est.)` : ' (final chapter)'}
            </span>
            {wbCh.revisitLater && (
              <span className="status-tag warn">
                <Flag size={12} /> Revisit Later
              </span>
            )}
          </div>

          <div className="eyebrow">
            Week {wbCh.weekAssigned} · Chapter {wbCh.chapterNumber}
          </div>
          <h1 className="page-title">{wbCh.title}</h1>
          <p className="page-lead">
            <strong>Decision question:</strong> {chContent.decisionQuestion}
          </p>

          {wbCh.workbookNotes && (
            <div className="rule-callout" style={{ marginTop: '12px' }}>
              <strong>Workbook note:</strong> {wbCh.workbookNotes}
            </div>
          )}

          {/* Quick section jump bar for fast phone reading */}
          <div className="chapter-jump-bar" aria-label="Jump to section">
            <a href="#ch-lessons" className="jump-pill">
              <BookOpen size={13} /> Lessons ({chContent.lessons.length})
            </a>
            <a href="#ch-case" className="jump-pill">
              Worked Case
            </a>
            <a href="#ch-practice" className="jump-pill">
              <Sparkles size={13} /> Practice ({chContent.exercises.length})
            </a>
            <a href="#ch-recall" className="jump-pill">
              Recall &amp; Sources
            </a>
          </div>
        </div>

        {/* Skim Chapter Consequential Trap & Revisit Reason */}
        {wbCh.readMode === 'Skim' && chContent.mostConsequentialTrap && (
          <div className="ruled-panel diag-box" style={{ marginBottom: '16px' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '0.84rem',
                fontWeight: 700,
                color: 'var(--warn)',
                marginBottom: '6px',
              }}
            >
              <AlertTriangle size={16} />
              <span>Skim Briefing · Most Consequential Trap</span>
            </div>
            <p style={{ margin: '0 0 8px' }}>{chContent.mostConsequentialTrap}</p>
            {chContent.revisitReason && (
              <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--ink-2)' }}>
                <strong>When to revisit closely:</strong> {chContent.revisitReason}
              </p>
            )}
          </div>
        )}

        {/* Demonstrable Learning Objectives */}
        <div className="ruled-panel" style={{ marginBottom: '16px' }}>
          <div className="eyebrow" style={{ marginBottom: '8px' }}>
            What You Should Be Able to Demonstrate
          </div>
          <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--ink-2)' }}>
            {chContent.learningObjectives.map((obj, idx) => (
              <li key={idx} style={{ marginBottom: '6px' }}>
                {obj}
              </li>
            ))}
          </ul>
        </div>

        {/* Chapter-Level Related Viewing (Separate from Week Assigned Viewing) */}
        <div className="section-bar">
          <h2>Related Lectures for Chapter {wbCh.chapterNumber}</h2>
          <span className="muted" style={{ fontSize: '0.78rem' }}>
            Separate from Week {wbCh.weekAssigned} assigned viewing
          </span>
        </div>
        <div className="ruled-panel">
          {relatedLectures.length === 0 ? (
            <p style={{ margin: 0, color: 'var(--muted)' }}>
              No direct chapter-level lecture in the NYU Stern Spring 2025 MBA course (
              <span className="mono">{wbCh.relatedLecturesLabel}</span>). Use the self-contained
              lessons and practice below.
            </p>
          ) : (
            relatedLectures.map((lec) => (
              <div key={lec.id} className="lecture-row">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '8px' }}>
                  <div>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {lec.id}
                    </strong>{' '}
                    — <strong>{lec.title}</strong>
                    {lec.isUndergradRecording && (
                      <span className="status-tag warn" style={{ marginLeft: '8px' }}>
                        Undergrad Recording Note
                      </span>
                    )}
                  </div>
                  <a
                    href={lec.url}
                    target="_blank"
                    rel="noreferrer"
                    style={{ fontSize: '0.84rem', fontWeight: 600 }}
                  >
                    Watch Online <ExternalLink size={13} style={{ verticalAlign: '-2px' }} />
                  </a>
                </div>
                <div className="muted" style={{ fontSize: '0.86rem' }}>
                  {lec.topicsCovered}
                </div>
                {lec.notes && (
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    Note: {lec.notes}
                  </div>
                )}
              </div>
            ))
          )}
        </div>

        {/* Original Concept Lessons */}
        <div id="ch-lessons" className="section-bar">
          <h2>Topic Lessons</h2>
          <span className="status-tag">App-Authored Explanation</span>
        </div>
        {chContent.lessons.map((lesson) => (
          <article key={lesson.id} className="lesson-article">
            <h3>{lesson.title}</h3>
            <p className="lesson-summary">{lesson.summary}</p>
            <div className="lesson-body">
              {lesson.body.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
            {lesson.formula && <div className="formula-bar">{lesson.formula}</div>}
            <div className="rule-callout">
              <strong>Key rule:</strong> {lesson.keyRule}
            </div>
            {lesson.accountingMechanic && (
              <div className="rule-callout">
                <strong>Accounting mechanic:</strong> {lesson.accountingMechanic}
              </div>
            )}
            {lesson.transferNote && (
              <div className="rule-callout">
                <strong>Transfer lens:</strong> {lesson.transferNote}
              </div>
            )}
          </article>
        ))}

        {/* Worked Case */}
        <div id="ch-case" className="section-bar">
          <h2>Worked Case</h2>
          <span className="status-tag">{chContent.workedCase.sourceLabel}</span>
        </div>
        <div className="ruled-panel">
          <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--serif)', fontSize: '1.26rem' }}>
            {chContent.workedCase.title}
          </h3>
          <p style={{ margin: '0 0 12px', color: 'var(--ink-2)' }}>{chContent.workedCase.context}</p>
          {chContent.workedCase.table && (
            <ResponsiveTable table={chContent.workedCase.table} highlightLastRow />
          )}
          <div>
            {chContent.workedCase.steps.map((ws, i) => (
              <div key={i} className="worked-step">
                <div style={{ fontWeight: 700, marginBottom: '4px' }}>{ws.label}</div>
                {ws.formula && <div className="formula-bar">{ws.formula}</div>}
                {ws.substitution && (
                  <div className="mono" style={{ fontSize: '0.85rem', marginBottom: '4px' }}>
                    {ws.substitution}
                  </div>
                )}
                <div className="mono" style={{ color: 'var(--accent)', fontWeight: 700, marginBottom: '4px' }}>
                  Result: {ws.result}
                </div>
                <div className="ink-2" style={{ fontSize: '0.92rem' }}>
                  {ws.interpretation}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Independent Practice Exercises */}
        <div id="ch-practice" className="section-bar">
          <h2>Practice ({chContent.exercises.length})</h2>
          <span className="muted" style={{ fontSize: '0.8rem' }}>
            Predict or calculate before revealing
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {chContent.exercises.map((ex) => (
            <ExerciseRunner
              key={ex.id}
              exercise={ex}
              draft={state.drafts[ex.id]}
              attempts={state.attempts}
              onDraftChange={(exId, stepInputs, activeStepIndex) => {
                onSetCurrentPosition(wbCh.weekAssigned, wbCh.chapterNumber, ex.id);
                onDraftChange(exId, stepInputs, activeStepIndex);
              }}
              onRecordAttempt={onRecordAttempt}
              onMarkExerciseComplete={onMarkExerciseComplete}
            />
          ))}
        </div>

        {/* Retrieval Prompt for Later */}
        <div id="ch-recall" className="section-bar">
          <h2>Retrieval Prompt for Later</h2>
          <span className="muted" style={{ fontSize: '0.8rem' }}>
            Spaced recall check
          </span>
        </div>
        <div className="ruled-panel">
          <p style={{ margin: '0 0 10px', fontWeight: 600 }}>{chContent.retrievalPrompt.prompt}</p>
          <details>
            <summary style={{ cursor: 'pointer', color: 'var(--accent)', fontWeight: 600, fontSize: '0.88rem' }}>
              Reveal Ideal Recall Answer &amp; Misconception Watch
            </summary>
            <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid var(--border)' }}>
              <p style={{ margin: '0 0 8px' }}>{chContent.retrievalPrompt.idealAnswer}</p>
              <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--warn)' }}>
                <strong>Misconception watch:</strong> {chContent.retrievalPrompt.misconceptionWatch}
              </p>
            </div>
          </details>
        </div>

        {/* Chapter Sources & Citations */}
        <div className="section-bar">
          <h2>Lesson Sources &amp; Provenance</h2>
        </div>
        <div className="ruled-panel">
          <ul className="citation-list">
            {chContent.sourceCitations.map((cit, i) => (
              <li key={i} className="citation-item">
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span className="status-tag">
                    {cit.kind === 'reading'
                      ? 'Reading Assignment'
                      : cit.kind === 'official-resource'
                      ? 'Official Resource'
                      : 'App-Authored'}
                  </span>
                  <strong>{cit.label}</strong>
                </div>
                <span className="muted">
                  {cit.detail}{' '}
                  {cit.url && (
                    <a href={cit.url} target="_blank" rel="noreferrer">
                      Open link ↗
                    </a>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Personal Chapter Notes */}
        <div className="section-bar">
          <h2>My Notes · Chapter {wbCh.chapterNumber}</h2>
        </div>
        <div className="ruled-panel">
          <label htmlFor="chapter-note-area" className="sr-only">
            Chapter notes
          </label>
          <textarea
            id="chapter-note-area"
            className="text-area"
            placeholder="Jot key takeaways, 10-K page numbers, or questions for your running company model..."
            value={state.notes[noteKey] || ''}
            onChange={(e) => onUpdateNote(noteKey, e.target.value)}
          />
        </div>
      </div>
    );
  }

  // ==================== WEEK SYLLABUS OVERVIEW ====================
  return (
    <div className="page-narrow">
      {/* Schedule Progress, Revisit Pass & Editable Start Date */}
      <div
        className="ruled-panel"
        style={{
          marginBottom: '18px',
          display: 'flex',
          flexDirection: 'column',
          gap: '12px',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <div>
            <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--accent)' }}>
              17-Week Course · {doneWeeksCount} of 17 weeks done · {WORKBOOK_DATA.totalPomodoros} × 25m est.
            </div>
            <div className="mono muted" style={{ fontSize: '0.82rem', marginTop: '2px' }}>
              {formatFullDate(state.startDate)} → {formatFullDate(courseEnd)}
            </div>
          </div>
          <div className="btn-row">
            <button
              type="button"
              className={`btn ${showRevisitPass ? 'btn-primary' : 'btn-quiet'}`}
              data-testid="toggle-revisit-pass-btn"
              onClick={() => {
                setShowRevisitPass((p) => !p);
                setShowSyllabusPicker(false);
              }}
            >
              <Flag size={14} /> Revisit Pass ({revisitChapters.length})
            </button>
            <button
              type="button"
              className={`btn ${showSyllabusPicker ? 'btn-primary' : 'btn-quiet'}`}
              data-testid="toggle-syllabus-btn"
              onClick={() => {
                setShowSyllabusPicker((p) => !p);
                setShowRevisitPass(false);
              }}
            >
              <Calendar size={14} /> {showSyllabusPicker ? 'Hide Weeks' : 'Switch Week'}
            </button>
          </div>
        </div>

        <div className="progress-track" aria-hidden="true">
          <div
            className="progress-fill emerald"
            style={{ width: `${Math.round((doneWeeksCount / 17) * 100)}%` }}
          />
        </div>

        {showRevisitPass && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '6px',
            }}
            data-testid="revisit-pass-panel"
          >
            <div style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--warn)' }}>
              Flagged for Revisit Later ({revisitChapters.length} Skim chapters from workbook)
            </div>
            {revisitChapters.map((rc) => (
              <div
                key={rc.chapterNumber}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '6px 0',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                <div style={{ fontSize: '0.88rem' }}>
                  <strong className="mono" style={{ color: 'var(--accent)' }}>
                    Ch {rc.chapterNumber}
                  </strong>{' '}
                  (W{rc.weekAssigned}) — {rc.title}
                </div>
                <button
                  type="button"
                  className="btn btn-quiet"
                  onClick={() => {
                    onSelectWeek(rc.weekAssigned);
                    onSelectChapter(rc.chapterNumber);
                    setShowRevisitPass(false);
                  }}
                >
                  Open <ArrowRight size={14} />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* Editable Course Start Date */}
        <form
          onSubmit={handleApplyDate}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            alignItems: 'flex-end',
            paddingTop: '10px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <div className="field-stack" style={{ flex: '1 1 170px' }}>
            <label htmlFor="course-start-date" className="field-label">
              Course Start Date (shifts calendar, keeps all progress)
            </label>
            <input
              id="course-start-date"
              data-testid="start-date-input"
              type="date"
              className="text-input mono"
              value={dateInput}
              onChange={(e) => setDateInput(e.target.value)}
            />
          </div>
          <button type="submit" className="btn" data-testid="apply-start-date-btn">
            Update Calendar
          </button>
          {dateError && (
            <div style={{ width: '100%', color: 'var(--neg)', fontSize: '0.8rem' }}>
              {dateError}
            </div>
          )}
        </form>

        {showSyllabusPicker && (
          <div
            style={{
              borderTop: '1px solid var(--border)',
              paddingTop: '12px',
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
            }}
          >
            {WORKBOOK_DATA.phases.map((phase) => (
              <div key={phase.id}>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '6px' }}>
                  {phase.label}
                </div>
                <div className="btn-row">
                  {phase.weekNumbers.map((wn) => {
                    const ws = schedule.find((s) => s.week.weekNumber === wn);
                    return (
                      <button
                        key={wn}
                        type="button"
                        data-testid={`pick-week-${wn}`}
                        className={`btn ${wn === selectedWeek ? 'btn-primary' : 'btn-quiet'}`}
                        onClick={() => {
                          onSelectWeek(wn);
                          setShowSyllabusPicker(false);
                        }}
                      >
                        W{wn} · {ws ? formatShortDate(ws.startDate) : ''}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* WEEK HEADER & STATUS */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          gap: '12px',
        }}
      >
        <div>
          <div className="eyebrow">
            {week.phaseLabel} · Week {week.weekNumber} ({formatShortDate(weekSched.startDate)} –{' '}
            {formatShortDate(weekSched.endDate)})
          </div>
          <h1 className="page-title">
            Week {week.weekNumber}: {week.chapterNumbers.map((c) => `Ch ${c}`).join(', ')}
          </h1>
        </div>
        <div className="seg-bar" role="group" aria-label={`Week ${week.weekNumber} status`}>
          {(
            [
              ['not_started', 'Not started'],
              ['in_progress', 'In progress'],
              ['done', 'Done'],
            ] as Array<[WeekWorkflowStatus, string]>
          ).map(([st, lbl]) => (
            <button
              key={st}
              type="button"
              data-testid={`week-status-${st}`}
              className={`seg-btn${currentWeekStatus === st ? ' active' : ''}`}
              onClick={() => onSetWeekStatus(week.weekNumber, st)}
            >
              {lbl}
            </button>
          ))}
        </div>
      </div>

      {/* THREE EDITORIAL QUESTIONS */}
      <div className="ruled-panel accent-left" style={{ marginTop: '14px' }}>
        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
          1. What am I trying to decide?
        </div>
        <p style={{ margin: '0 0 14px', fontSize: '0.97rem' }}>{guide.decisionQuestion}</p>

        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
          2. What do I read or watch, and in what order?
        </div>
        <ol style={{ margin: '0 0 14px', paddingLeft: '20px', color: 'var(--ink-2)', fontSize: '0.93rem' }}>
          {guide.studyOrder.map((step, i) => (
            <li key={i} style={{ marginBottom: '5px' }}>
              {step}
            </li>
          ))}
        </ol>

        <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
          3. What should I be able to produce by the end?
        </div>
        <p style={{ margin: 0, fontSize: '0.93rem', color: 'var(--ink-2)' }}>{guide.deliverable}</p>
      </div>

      {/* ASSIGNED CHAPTERS */}
      <div className="section-bar">
        <h2>Assigned Chapters ({week.readModeSummary})</h2>
        <span className="muted" style={{ fontSize: '0.78rem' }}>
          Page counts are TOC estimates
        </span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {week.chapterNumbers.map((chNum) => {
          const ch = WORKBOOK_CHAPTER_BY_NUM[chNum];
          const chContent = CHAPTER_CONTENT_BY_NUM[chNum];
          const exDoneCount = chContent.exercises.filter(
            (e) => state.completedExercises[e.id]
          ).length;

          return (
            <div key={chNum} className="ruled-panel" data-testid={`chapter-row-${chNum}`}>
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                  marginBottom: '6px',
                }}
              >
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', alignItems: 'center' }}>
                  <span className="mono" style={{ color: 'var(--accent)', fontWeight: 700 }}>
                    Ch {ch.chapterNumber}
                  </span>
                  <span
                    className={`status-tag ${
                      ch.readMode === 'Close'
                        ? 'steel'
                        : ch.readMode === 'Skim'
                        ? 'warn'
                        : ''
                    }`}
                  >
                    {ch.readMode}
                  </span>
                  {ch.revisitLater && (
                    <span className="status-tag warn">
                      <Flag size={11} /> Revisit Later
                    </span>
                  )}
                  {state.completedReadings[chNum] && (
                    <span className="status-tag ready">
                      <CheckCircle2 size={12} /> Read
                    </span>
                  )}
                </div>
                <span className="mono muted" style={{ fontSize: '0.76rem' }}>
                  p. {ch.startPage}
                  {ch.estimatedPages ? ` (~${ch.estimatedPages} pp. est.)` : ' (final)'}
                </span>
              </div>

              <h3 style={{ margin: '4px 0 6px', fontFamily: 'var(--serif)', fontSize: '1.22rem' }}>
                {ch.title}
              </h3>
              <p style={{ margin: '0 0 12px', fontSize: '0.9rem', color: 'var(--ink-2)' }}>
                {chContent.decisionQuestion}
              </p>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                <span className="muted" style={{ fontSize: '0.8rem' }}>
                  Practice: <strong>{exDoneCount}/{chContent.exercises.length}</strong> · Related lecture:{' '}
                  <span className="mono">{ch.relatedLecturesLabel}</span>
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  data-testid={`open-chapter-${chNum}`}
                  onClick={() => onSelectChapter(chNum)}
                >
                  Open Ch {chNum} <ArrowRight size={15} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* WEEK ASSIGNED VIEWING */}
      <div className="section-bar">
        <h2>Assigned Lectures (Spring 2025 MBA)</h2>
        <span className="muted" style={{ fontSize: '0.8rem' }}>
          {week.assignedLecturesLabel}
        </span>
      </div>

      <div className="ruled-panel">
        {assignedLectures.length === 0 ? (
          <div>
            <span className="status-tag steel" style={{ marginBottom: '8px' }}>
              LECTURE-FREE WEEK (Verified in workbook)
            </span>
            <p style={{ margin: 0, color: 'var(--ink-2)' }}>
              There is no matching NYU Stern MBA lecture for Week {week.weekNumber} (Real Estate &amp;
              Other Assets). Both chapters include a complete self-contained offline reading briefing,
              worked example, and practice case.
            </p>
          </div>
        ) : (
          assignedLectures.map(({ lecture, purpose, isReview }) => {
            const prompt = guide.lecturePrompts.find((p) => p.lectureId === lecture.id);
            const isMultiVisit = lecture.scheduleVisits.length > 1;
            return (
              <div key={`${week.weekNumber}-${lecture.id}`} className="lecture-row">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  <div>
                    <strong className="mono" style={{ color: 'var(--accent)' }}>
                      {lecture.id}
                    </strong>{' '}
                    · <strong>{lecture.title}</strong>
                    {lecture.date && (
                      <span className="mono muted" style={{ marginLeft: '8px', fontSize: '0.76rem' }}>
                        ({lecture.date})
                      </span>
                    )}
                  </div>
                  <div className="btn-row">
                    <button
                      type="button"
                      className={`checkbox-btn${state.completedLectures[lecture.id] ? ' checked' : ''}`}
                      onClick={() => onToggleLectureDone(lecture.id)}
                    >
                      {state.completedLectures[lecture.id] ? (
                        <>
                          <CheckCircle2 size={14} /> Watched
                        </>
                      ) : (
                        <>
                          <Circle size={14} /> Mark Watched
                        </>
                      )}
                    </button>
                    <a
                      href={lecture.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-quiet"
                    >
                      <Play size={14} /> YouTube
                    </a>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  <span className={`status-tag ${isReview ? 'warn' : 'steel'}`}>
                    This visit: {purpose}
                  </span>
                  {isMultiVisit && (
                    <span className="status-tag">
                      Shared across Weeks{' '}
                      {lecture.scheduleVisits.map((v) => `W${v.weekNumber} (${v.purpose})`).join(' · ')}
                    </span>
                  )}
                  {lecture.isUndergradRecording && (
                    <span className="status-tag warn">
                      Undergrad recording (MBA projector issue)
                    </span>
                  )}
                </div>

                <div className="ink-2" style={{ fontSize: '0.88rem' }}>
                  <strong>Course outline:</strong> {lecture.topicsCovered}
                </div>

                {lecture.notes && (
                  <div className="muted" style={{ fontSize: '0.8rem' }}>
                    Workbook note: {lecture.notes}
                    {lecture.alternateUrl && (
                      <>
                        {' '}
                        ·{' '}
                        <a href={lecture.alternateUrl} target="_blank" rel="noreferrer">
                          {lecture.alternateLabel} ↗
                        </a>
                      </>
                    )}
                  </div>
                )}

                {prompt && (
                  <div className="rule-callout" style={{ marginTop: '4px' }}>
                    <div style={{ fontSize: '0.76rem', fontWeight: 700, color: 'var(--accent)', marginBottom: '4px' }}>
                      Offline {prompt.kind === 'prep' ? 'Preparation Question' : 'Follow-Up Check'} (works without signal)
                    </div>
                    <p style={{ margin: '0 0 6px', fontSize: '0.9rem' }}>{prompt.prompt}</p>
                    <details>
                      <summary style={{ cursor: 'pointer', fontSize: '0.82rem', fontWeight: 600, color: 'var(--muted)' }}>
                        Reveal Key Takeaway ({prompt.sourceBasis})
                      </summary>
                      <p style={{ margin: '6px 0 0', fontSize: '0.88rem', color: 'var(--ink)' }}>
                        {prompt.keyTakeaway}
                      </p>
                    </details>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* MODEL MILESTONE */}
      <div className="section-bar">
        <h2>Week {week.weekNumber} Model Milestone</h2>
        <span className="status-tag steel">
          Est. {week.estimatedPomodoros} × 25m blocks
        </span>
      </div>
      <div className="ruled-panel">
        <p style={{ margin: '0 0 10px' }}>{week.modelMilestone}</p>
        {week.workbookNotes && (
          <p className="muted" style={{ margin: '0 0 12px', fontSize: '0.85rem' }}>
            Workbook note: {week.workbookNotes}
          </p>
        )}
        <div className="btn-row">
          <button
            type="button"
            className={`checkbox-btn${state.completedMilestones[week.weekNumber] ? ' checked' : ''}`}
            data-testid={`toggle-milestone-w${week.weekNumber}`}
            onClick={() => onToggleMilestoneDone(week.weekNumber)}
          >
            {state.completedMilestones[week.weekNumber] ? (
              <>
                <CheckCircle2 size={14} /> Milestone Complete
              </>
            ) : (
              <>
                <Circle size={14} /> Mark Milestone Done
              </>
            )}
          </button>
          <button type="button" className="btn btn-quiet" onClick={onOpenModel}>
            <Briefcase size={15} /> Open Running Model <ArrowRight size={14} />
          </button>
        </div>
      </div>

      {/* OFFICIAL RESOURCES */}
      <div className="section-bar">
        <h2>Official Resources (Spring 2025 Assigned Course)</h2>
      </div>
      <div className="ruled-panel" style={{ padding: '6px 18px' }}>
        {[...resources.primary, ...resources.contextual].map((r) => (
          <div key={r.id} className="lecture-row">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', flexWrap: 'wrap' }}>
              <div>
                <strong>{r.name}</strong>{' '}
                {r.isPrimaryCourse && <span className="status-tag steel">Assigned Course</span>}
              </div>
              <a href={r.url} target="_blank" rel="noreferrer" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                Open <ExternalLink size={13} style={{ verticalAlign: '-2px' }} />
              </a>
            </div>
            <div className="muted" style={{ fontSize: '0.83rem' }}>
              {r.description} · Checked {r.checkedDate}
            </div>
          </div>
        ))}
        <div style={{ padding: '12px 0 6px' }}>
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setShowRefCourses((p) => !p)}
          >
            {showRefCourses ? 'Hide Reference Course Years' : 'Show Reference Course Years (e.g., Spring 2027)'}
          </button>
          {showRefCourses && (
            <div style={{ marginTop: '10px' }}>
              {resources.references.map((r) => (
                <div key={r.id} className="lecture-row">
                  <div>
                    <span className="status-tag">Reference Only</span> <strong>{r.name}</strong> —{' '}
                    <a href={r.url} target="_blank" rel="noreferrer">
                      Open ↗
                    </a>
                  </div>
                  <div className="muted" style={{ fontSize: '0.83rem' }}>
                    {r.description}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Optional Tools Webcasts */}
      {(() => {
        const tools = WORKBOOK_DATA.lectures.filter(
          (l) =>
            l.kind === 'tools' &&
            l.mapsToChapters.some((chNum) => week.chapterNumbers.includes(chNum))
        );
        if (tools.length === 0) return null;
        return (
          <>
            <div className="section-bar">
              <h2>Optional Tools Webcasts</h2>
            </div>
            <div className="ruled-panel" style={{ padding: '6px 18px' }}>
              {tools.map((t) => (
                <div key={t.id} className="lecture-row">
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <div>
                      <strong className="mono" style={{ color: 'var(--accent)' }}>
                        {t.id}
                      </strong>{' '}
                      — {t.title} (Ch {t.mapsToChapters.join(', ')})
                    </div>
                    <a href={t.url} target="_blank" rel="noreferrer" style={{ fontSize: '0.84rem', fontWeight: 600 }}>
                      Watch ↗
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </>
        );
      })()}

      {/* Week pagination */}
      <div
        className="btn-row"
        style={{
          marginTop: '24px',
          paddingTop: '14px',
          borderTop: '1px solid var(--border)',
          justifyContent: 'space-between',
        }}
      >
        <button
          type="button"
          className="btn btn-quiet"
          disabled={week.weekNumber <= 1}
          onClick={() => onSelectWeek(week.weekNumber - 1)}
        >
          ← Week {Math.max(1, week.weekNumber - 1)}
        </button>
        <button
          type="button"
          className="btn btn-quiet"
          disabled={week.weekNumber >= 17}
          onClick={() => onSelectWeek(week.weekNumber + 1)}
        >
          Week {Math.min(17, week.weekNumber + 1)} →
        </button>
      </div>
    </div>
  );
};
