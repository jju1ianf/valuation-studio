import React, { useMemo, useState } from 'react';
import type { AppState, AttemptRecord, Exercise } from '../types';
import {
  ALL_EXERCISES,
  CHAPTER_CONTENT_BY_NUM,
  EXERCISE_BY_ID,
  WORKBOOK_DATA,
} from '../curriculum';
import {
  describeOutcomeLabel,
  getReviewQueueSummary,
  REVIEW_INTERVALS_DAYS,
} from '../engine/review';
import { buildFreshVariantExercise } from '../engine/grader';
import { exportBackupJson, importBackupJson } from '../engine/storage';
import { ExerciseRunner } from './ExerciseRunner';

interface ReviewViewProps {
  state: AppState;
  onDraftChange: (
    exerciseId: string,
    stepInputs: Record<string, string>,
    activeStepIndex: number
  ) => void;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onMarkExerciseComplete: (exerciseId: string) => void;
  onRestoreBackup: (restored: AppState) => void;
}

export const ReviewView: React.FC<ReviewViewProps> = ({
  state,
  onDraftChange,
  onRecordAttempt,
  onMarkExerciseComplete,
  onRestoreBackup,
}) => {
  const [activeSet, setActiveSet] = useState<Exercise[] | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [chapterFilter, setChapterFilter] = useState<number>(12);
  const [importText, setImportText] = useState('');
  const [backupStatus, setBackupStatus] = useState<{ kind: 'ok' | 'err'; msg: string } | null>(
    null
  );

  const summary = useMemo(() => getReviewQueueSummary(state.reviewQueue), [state.reviewQueue]);

  const readingsDoneCount = Object.values(state.completedReadings).filter(Boolean).length;
  const exercisesDoneCount = Object.values(state.completedExercises).filter(Boolean).length;
  const masteredCount = summary.mastered.length;
  const firstAttemptCorrectTotal = state.attempts.filter(
    (a) => a.isFirstAttempt && (a.outcome === 'unaided_correct' || a.outcome === 'self_assessed_strong')
  ).length;
  const firstAttemptTotal = state.attempts.filter((a) => a.isFirstAttempt).length;

  const startReviewExercises = (baseExercises: Exercise[], useFreshVariants: boolean) => {
    if (baseExercises.length === 0) return;
    const prepared = baseExercises.map((ex, idx) =>
      useFreshVariants && ex.variantTemplateId
        ? buildFreshVariantExercise(ex, (state.attempts.length + idx) % 5)
        : ex
    );
    setActiveSet(prepared);
    setActiveIdx(0);
  };

  const handleLaunchFourMin = () => {
    const queueIds = summary.fourMinuteSet.map((i) => i.exerciseId);
    const chosen =
      queueIds.length > 0
        ? queueIds
            .map((id) => EXERCISE_BY_ID[id])
            .filter((x): x is Exercise => Boolean(x))
        : ALL_EXERCISES.filter((e) => e.commuteEligible).slice(0, 3);
    startReviewExercises(chosen, true);
  };

  const handleLaunchChapterSet = () => {
    const ch = CHAPTER_CONTENT_BY_NUM[chapterFilter];
    if (!ch) return;
    startReviewExercises(ch.exercises, true);
  };

  const handleLaunchMixed = () => {
    const dueIds = new Set(summary.dueNow.map((d) => d.exerciseId));
    const prioritized = [
      ...summary.dueNow.map((d) => EXERCISE_BY_ID[d.exerciseId]).filter((x): x is Exercise => Boolean(x)),
      ...ALL_EXERCISES.filter((e) => !dueIds.has(e.id) && e.commuteEligible).slice(0, 4),
    ].slice(0, 5);
    startReviewExercises(prioritized, true);
  };

  const handleDownloadBackup = () => {
    const json = exportBackupJson(state);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `valuation-studio-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupStatus({
      kind: 'ok',
      msg: `Exported versioned backup JSON (schema v${state.schemaVersion}, ${state.attempts.length} logged attempts).`,
    });
  };

  const handleImportText = () => {
    if (!importText.trim()) {
      setBackupStatus({ kind: 'err', msg: 'Paste a valid backup JSON or select a backup file first.' });
      return;
    }
    const res = importBackupJson(importText, WORKBOOK_DATA.defaultStartDate, WORKBOOK_DATA.curriculumVersion);
    if (!res.ok) {
      setBackupStatus({ kind: 'err', msg: res.error });
      return;
    }
    onRestoreBackup(res.state);
    setImportText('');
    setBackupStatus({
      kind: 'ok',
      msg: `Restored backup cleanly (${res.state.attempts.length} attempts, start date ${res.state.startDate}).`,
    });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      const res = importBackupJson(text, WORKBOOK_DATA.defaultStartDate, WORKBOOK_DATA.curriculumVersion);
      if (!res.ok) {
        setBackupStatus({ kind: 'err', msg: res.error });
        return;
      }
      onRestoreBackup(res.state);
      setBackupStatus({
        kind: 'ok',
        msg: `Imported ${file.name} cleanly (${res.state.attempts.length} attempts restored).`,
      });
    };
    reader.readAsText(file);
  };

  if (activeSet && activeSet[activeIdx]) {
    const current = activeSet[activeIdx];
    return (
      <div className="page-narrow">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '8px',
            marginBottom: '14px',
            paddingBottom: '10px',
            borderBottom: '1px solid var(--border)',
          }}
        >
          <button
            type="button"
            className="btn btn-quiet"
            onClick={() => setActiveSet(null)}
          >
            ← Back to Review Queue
          </button>
          <span className="mono muted" style={{ fontSize: '0.78rem' }}>
            Recall {activeIdx + 1} of {activeSet.length}
          </span>
        </div>

        <ExerciseRunner
          key={current.id}
          exercise={current}
          draft={state.drafts[current.id]}
          attempts={state.attempts}
          onDraftChange={onDraftChange}
          onRecordAttempt={onRecordAttempt}
          onMarkExerciseComplete={onMarkExerciseComplete}
          onNextAction={() => {
            if (activeIdx + 1 < activeSet.length) {
              setActiveIdx(activeIdx + 1);
            } else {
              setActiveSet(null);
            }
          }}
          nextActionLabel={activeIdx + 1 < activeSet.length ? 'Next Recall Item →' : 'Finish Set'}
        />
      </div>
    );
  }

  const allQueueItems = Object.values(state.reviewQueue).sort((a, b) =>
    a.dueDate.localeCompare(b.dueDate)
  );

  return (
    <div className="page-narrow">
      <div className="eyebrow">Spaced Retrieval &amp; Diagnostics</div>
      <h1 className="page-title">Review Queue &amp; Mastery</h1>
      <p className="page-lead">
        Assigned completion and demonstrated mastery are tracked separately. First-attempt unaided
        solves advance transparent intervals ({REVIEW_INTERVALS_DAYS.join('d → ')}d); errors,
        diagnostics, and revealed solutions return with fresh numbers.
      </p>

      {/* ASSIGNED WORK vs DEMONSTRATED MASTERY */}
      <div className="ruled-strip" style={{ marginTop: '16px' }}>
        <div className="ruled-metric">
          <span className="ruled-metric-label">Assigned Completed</span>
          <span className="ruled-metric-val">
            {readingsDoneCount}/34 ch · {exercisesDoneCount}/{ALL_EXERCISES.length} ex
          </span>
          <span className="ruled-metric-sub">Syllabus progress</span>
        </div>
        <div className="ruled-metric">
          <span className="ruled-metric-label">Demonstrated Mastery</span>
          <span className="ruled-metric-val">{masteredCount} concepts</span>
          <span className="ruled-metric-sub">
            1st-try accuracy:{' '}
            {firstAttemptTotal > 0
              ? `${Math.round((firstAttemptCorrectTotal / firstAttemptTotal) * 100)}% (${firstAttemptCorrectTotal}/${firstAttemptTotal})`
              : '—'}
          </span>
        </div>
        <div className="ruled-metric">
          <span className="ruled-metric-label">Due / Errors</span>
          <span className="ruled-metric-val">
            {summary.dueNow.length} due · {summary.recentErrors.length} flagged
          </span>
          <span className="ruled-metric-sub">Prioritized first</span>
        </div>
      </div>

      {/* REVIEW SET LAUNCHERS */}
      <div className="section-bar">
        <h2>Start a Recall Session</h2>
        <span className="mono muted" style={{ fontSize: '0.74rem' }}>
          Re-tests with fresh numeric variants where supported
        </span>
      </div>
      <div className="ruled-panel">
        <div className="btn-row" style={{ marginBottom: '12px' }}>
          <button
            type="button"
            className="btn btn-primary"
            data-testid="review-4min-btn"
            onClick={handleLaunchFourMin}
          >
            4-Min Subway Set ({Math.max(1, summary.fourMinuteSet.length || 3)} items)
          </button>
          <button
            type="button"
            className="btn"
            data-testid="review-mixed-btn"
            onClick={handleLaunchMixed}
          >
            Mixed Review (5 items)
          </button>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            alignItems: 'center',
            paddingTop: '12px',
            borderTop: '1px solid var(--border)',
          }}
        >
          <label htmlFor="review-chapter-select" className="field-label">
            Chapter Set:
          </label>
          <select
            id="review-chapter-select"
            className="select-input"
            style={{ width: 'auto', minWidth: '220px', flex: '1 1 220px' }}
            value={chapterFilter}
            onChange={(e) => setChapterFilter(Number(e.target.value))}
          >
            {WORKBOOK_DATA.chapters.map((ch) => (
              <option key={ch.chapterNumber} value={ch.chapterNumber}>
                Ch {ch.chapterNumber}: {ch.title} ({ch.readMode})
              </option>
            ))}
          </select>
          <button type="button" className="btn" onClick={handleLaunchChapterSet}>
            Practice Chapter
          </button>
        </div>
      </div>

      {/* CONCEPT QUEUE & MISCONCEPTION INSPECTOR */}
      <div className="section-bar">
        <h2>Concept Queue &amp; Missed Diagnostics ({allQueueItems.length})</h2>
      </div>
      {allQueueItems.length === 0 ? (
        <div className="ruled-panel">
          <p style={{ margin: 0, color: 'var(--muted)' }}>
            No concepts attempted yet. Complete any chapter exercise—or launch the 4-Min Subway Set
            above—to start tracking due intervals and misconceptions.
          </p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {allQueueItems.map((item) => {
            const baseEx = EXERCISE_BY_ID[item.exerciseId];
            return (
              <div key={item.conceptId} className="ruled-panel" data-testid={`review-item-${item.conceptId}`}>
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
                  <div>
                    <strong style={{ color: 'var(--ink)' }}>{item.conceptLabel}</strong>{' '}
                    <span className="mono muted" style={{ fontSize: '0.76rem' }}>
                      (W{item.weekNumber} · Ch {item.chapterNumber})
                    </span>
                  </div>
                  <span
                    className={`status-tag ${
                      item.masteryState === 'mastered'
                        ? 'ready'
                        : item.masteryState === 'needs_review'
                        ? 'error'
                        : 'warn'
                    }`}
                  >
                    {item.masteryState.replace('_', ' ')} · Due {item.dueDate}
                  </span>
                </div>

                <div className="mono muted" style={{ fontSize: '0.74rem', marginBottom: '8px' }}>
                  Interval: {item.intervalDays}d · 1st-try correct: {item.firstAttemptCorrectCount} ·
                  Retries: {item.retryCount} · Revealed: {item.revealedCount}
                </div>

                {item.misconceptionHistory.length > 0 && (
                  <div className="rule-callout" style={{ marginBottom: '10px', borderColor: 'var(--warn-border)', background: 'var(--warn-soft)' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: 700, color: 'var(--warn)', marginBottom: '4px' }}>
                      Why it’s due again ({item.misconceptionHistory.length} misconception
                      {item.misconceptionHistory.length === 1 ? '' : 's'})
                    </div>
                    {item.misconceptionHistory.slice(-2).map((m, idx) => (
                      <div key={idx} style={{ fontSize: '0.86rem', marginBottom: '4px' }}>
                        <span className="status-tag warn" style={{ marginRight: '6px' }}>
                          {m.tag}
                        </span>
                        {m.message}
                      </div>
                    ))}
                  </div>
                )}

                {baseEx && (
                  <button
                    type="button"
                    className="btn btn-quiet"
                    onClick={() => startReviewExercises([baseEx], true)}
                  >
                    Re-Test Concept{baseEx.variantTemplateId ? ' (Fresh Numbers)' : ''} →
                  </button>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* RECENT ATTEMPT AUDIT LOG */}
      {state.attempts.length > 0 && (
        <>
          <div className="section-bar">
            <h2>Recent Attempt Log (Last 8)</h2>
          </div>
          <div className="ruled-panel" style={{ padding: '4px 14px' }}>
            {state.attempts
              .slice(-8)
              .reverse()
              .map((att) => (
                <div key={att.id} className="lecture-row" style={{ gap: '4px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontWeight: 600, fontSize: '0.88rem' }}>
                      Ch {att.chapterNumber} · {att.conceptLabel}
                    </span>
                    <span className="mono muted" style={{ fontSize: '0.74rem' }}>
                      {describeOutcomeLabel(att.outcome)} · Try #{att.attemptNumber}
                    </span>
                  </div>
                  <div className="mono muted" style={{ fontSize: '0.74rem' }}>
                    Entered: {att.answerRaw.slice(0, 60)} · {att.timestamp.slice(0, 16).replace('T', ' ')}
                  </div>
                </div>
              ))}
          </div>
        </>
      )}

      {/* BACKUP & DEVICE TRANSFER */}
      <div className="section-bar">
        <h2>Backup &amp; Device Transfer</h2>
        <span className="mono muted" style={{ fontSize: '0.74rem' }}>
          Schema v{state.schemaVersion}
        </span>
      </div>
      <div className="ruled-panel" data-testid="backup-panel">
        <p style={{ margin: '0 0 12px', color: 'var(--ink-2)', fontSize: '0.9rem' }}>
          All study progress, drafts, review intervals, notes, and company models live strictly on
          this device in local browser storage—export a versioned JSON backup to move between phone
          and desktop or keep a copy.
        </p>

        <div className="btn-row" style={{ marginBottom: '14px' }}>
          <button
            type="button"
            className="btn btn-primary"
            data-testid="export-backup-btn"
            onClick={handleDownloadBackup}
          >
            Export Backup JSON
          </button>
          <label className="btn btn-quiet" style={{ cursor: 'pointer' }}>
            Import Backup File
            <input
              type="file"
              accept="application/json,.json"
              style={{ display: 'none' }}
              onChange={handleFileUpload}
            />
          </label>
        </div>

        <div className="field-stack">
          <label htmlFor="backup-json-paste" className="field-label">
            Or Paste Backup JSON to Validate &amp; Restore
          </label>
          <textarea
            id="backup-json-paste"
            data-testid="import-backup-textarea"
            className="text-area mono"
            style={{ fontSize: '0.8rem', minHeight: '76px' }}
            placeholder='{"app":"valuation-studio","backupFormatVersion":1,...}'
            value={importText}
            onChange={(e) => setImportText(e.target.value)}
          />
          <div className="btn-row">
            <button
              type="button"
              className="btn"
              data-testid="import-backup-btn"
              onClick={handleImportText}
            >
              Validate &amp; Restore Backup
            </button>
          </div>
        </div>

        {backupStatus && (
            <div
              role="status"
              data-testid="backup-status"
              className={`ruled-panel ${backupStatus.kind === 'ok' ? 'pass-box' : 'err-box'}`}
              style={{ marginTop: '12px' }}
            >
              <span style={{ fontSize: '0.86rem', fontWeight: 600 }}>
                [{backupStatus.kind === 'ok' ? 'OK' : 'REJECTED'}] {backupStatus.msg}
              </span>
            </div>
        )}
      </div>
    </div>
  );
};
