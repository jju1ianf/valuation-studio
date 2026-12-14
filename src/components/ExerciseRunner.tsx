import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Eye,
  RefreshCw,
  Sparkles,
} from 'lucide-react';
import type {
  AttemptOutcome,
  AttemptRecord,
  DraftState,
  Exercise,
  ExerciseStep,
} from '../types';
import {
  buildFreshVariantExercise,
  gradeChoiceStep,
  gradeNumericStep,
} from '../engine/grader';
import { ResponsiveTable } from './ResponsiveTable';
import { RuledChart } from './RuledChart';

interface ExerciseRunnerProps {
  exercise: Exercise;
  draft?: DraftState;
  attempts: AttemptRecord[];
  onDraftChange: (
    exerciseId: string,
    stepInputs: Record<string, string>,
    activeStepIndex: number
  ) => void;
  onRecordAttempt: (attempt: AttemptRecord) => void;
  onMarkExerciseComplete: (exerciseId: string) => void;
  onNextAction?: () => void;
  nextActionLabel?: string;
}

interface StepFeedback {
  kind: 'pass' | 'diagnostic' | 'error' | 'rubric';
  tag: string;
  message: string;
  hint?: string;
  showWorkedSolution: boolean;
}

export const ExerciseRunner: React.FC<ExerciseRunnerProps> = ({
  exercise: baseExercise,
  draft,
  attempts,
  onDraftChange,
  onRecordAttempt,
  onMarkExerciseComplete,
  onNextAction,
  nextActionLabel,
}) => {
  const [variantSeed, setVariantSeed] = useState<number | null>(null);
  const activeExercise = useMemo(() => {
    if (variantSeed === null) return baseExercise;
    return buildFreshVariantExercise(baseExercise, variantSeed);
  }, [baseExercise, variantSeed]);

  const [stepIndex, setStepIndex] = useState<number>(() => {
    const idx = draft?.activeStepIndex ?? 0;
    return Math.min(idx, Math.max(0, activeExercise.steps.length - 1));
  });

  const [stepInputs, setStepInputs] = useState<Record<string, string>>(
    () => draft?.stepInputs ?? {}
  );
  const [feedbackByStep, setFeedbackByStep] = useState<Record<string, StepFeedback>>({});
  const [revealedByStep, setRevealedByStep] = useState<Record<string, boolean>>({});
  const [solvedByStep, setSolvedByStep] = useState<Record<string, boolean>>({});
  const [attemptCountByStep, setAttemptCountByStep] = useState<Record<string, number>>({});
  const inputRef = useRef<HTMLInputElement | null>(null);

  const safeStepIdx = Math.min(stepIndex, activeExercise.steps.length - 1);
  const currentStep: ExerciseStep = activeExercise.steps[safeStepIdx];
  const currentValue = stepInputs[currentStep.id] ?? '';
  const currentFeedback = feedbackByStep[currentStep.id];
  const isRevealed = Boolean(revealedByStep[currentStep.id]);

  const priorAttemptsForExercise = useMemo(
    () => attempts.filter((a) => a.exerciseId === activeExercise.id),
    [attempts, activeExercise.id]
  );

  const updateInput = (stepId: string, val: string) => {
    const nextInputs = { ...stepInputs, [stepId]: val };
    setStepInputs(nextInputs);
    onDraftChange(activeExercise.id, nextInputs, safeStepIdx);
  };

  const goToStep = (idx: number) => {
    setStepIndex(idx);
    onDraftChange(activeExercise.id, stepInputs, idx);
  };

  const checkAllStepsComplete = (nextSolved: Record<string, boolean>) => {
    const allDone = activeExercise.steps.every((s) => nextSolved[s.id]);
    if (allDone) {
      onMarkExerciseComplete(baseExercise.id);
    }
  };

  const makeAttempt = (
    step: ExerciseStep,
    outcome: AttemptOutcome,
    raw: string,
    extra?: { parsedNumber?: number | null; misconceptionTag?: string; diagnosticMessage?: string }
  ): AttemptRecord => {
    const prevCount = attemptCountByStep[step.id] ?? 0;
    const nextCount = prevCount + 1;
    setAttemptCountByStep((prev) => ({ ...prev, [step.id]: nextCount }));

    return {
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      exerciseId: activeExercise.id,
      stepId: step.id,
      chapterNumber: activeExercise.chapterNumber,
      weekNumber: activeExercise.weekNumber,
      conceptId: activeExercise.conceptId,
      conceptLabel: activeExercise.conceptLabel,
      outcome,
      isFirstAttempt: nextCount === 1 && !revealedByStep[step.id],
      attemptNumber: nextCount,
      answerRaw: raw,
      parsedNumber: extra?.parsedNumber,
      misconceptionTag: extra?.misconceptionTag,
      diagnosticMessage: extra?.diagnosticMessage,
      timestamp: new Date().toISOString(),
      variantSeed: variantSeed ?? undefined,
    };
  };

  const handleSubmitNumeric = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep.kind !== 'numeric') return;
    const res = gradeNumericStep(currentStep, currentValue);

    if (res.status === 'invalid') {
      setFeedbackByStep((prev) => ({
        ...prev,
        [currentStep.id]: {
          kind: 'error',
          tag: 'Check your input format',
          message: res.feedback,
          showWorkedSolution: false,
        },
      }));
      return;
    }

    const prevCount = attemptCountByStep[currentStep.id] ?? 0;
    if (res.status === 'correct') {
      const outcome: AttemptOutcome =
        prevCount === 0 && !revealedByStep[currentStep.id]
          ? 'unaided_correct'
          : 'retried_correct';
      onRecordAttempt(
        makeAttempt(currentStep, outcome, currentValue, {
          parsedNumber: res.parsedValue,
        })
      );
      setFeedbackByStep((prev) => ({
        ...prev,
        [currentStep.id]: {
          kind: 'pass',
          tag:
            outcome === 'unaided_correct'
              ? 'PASS · Correct on your first try'
              : 'PASS · Solved on retry',
          message: res.feedback,
          showWorkedSolution: true,
        },
      }));
      const nextSolved = { ...solvedByStep, [currentStep.id]: true };
      setSolvedByStep(nextSolved);
      checkAllStepsComplete(nextSolved);
      return;
    }

    if (res.status === 'diagnostic') {
      onRecordAttempt(
        makeAttempt(currentStep, 'diagnostic_triggered', currentValue, {
          parsedNumber: res.parsedValue,
          misconceptionTag: res.misconceptionTag,
          diagnosticMessage: res.feedback,
        })
      );
      setFeedbackByStep((prev) => ({
        ...prev,
        [currentStep.id]: {
          kind: 'diagnostic',
          tag: 'DIAGNOSTIC · Common valuation trap caught',
          message: res.feedback,
          hint: res.hintToFix,
          showWorkedSolution: false,
        },
      }));
      return;
    }

    onRecordAttempt(
      makeAttempt(currentStep, 'incorrect', currentValue, {
        parsedNumber: res.parsedValue,
        diagnosticMessage: res.feedback,
      })
    );
    setFeedbackByStep((prev) => ({
      ...prev,
      [currentStep.id]: {
        kind: 'error',
        tag: 'Not quite — check units & formula',
        message: res.feedback,
        hint: res.hintToFix,
        showWorkedSolution: false,
      },
    }));
  };

  const handleSubmitChoice = () => {
    if (currentStep.kind !== 'choice' || !currentValue) return;
    const res = gradeChoiceStep(currentStep, currentValue);
    const prevCount = attemptCountByStep[currentStep.id] ?? 0;

    if (res.status === 'correct') {
      const outcome: AttemptOutcome =
        prevCount === 0 && !revealedByStep[currentStep.id]
          ? 'unaided_correct'
          : 'retried_correct';
      onRecordAttempt(makeAttempt(currentStep, outcome, currentValue));
      setFeedbackByStep((prev) => ({
        ...prev,
        [currentStep.id]: {
          kind: 'pass',
          tag:
            outcome === 'unaided_correct'
              ? 'PASS · Right call'
              : 'PASS · Solved on retry',
          message: res.feedback,
          showWorkedSolution: true,
        },
      }));
      const nextSolved = { ...solvedByStep, [currentStep.id]: true };
      setSolvedByStep(nextSolved);
      checkAllStepsComplete(nextSolved);
    } else {
      onRecordAttempt(
        makeAttempt(currentStep, 'incorrect', currentValue, {
          misconceptionTag: res.misconceptionTag,
          diagnosticMessage: res.feedback,
        })
      );
      setFeedbackByStep((prev) => ({
        ...prev,
        [currentStep.id]: {
          kind: 'diagnostic',
          tag: 'Pause & re-check the mechanism',
          message: res.feedback,
          hint: 'Pick another option to try again, or reveal the full explanation below.',
          showWorkedSolution: false,
        },
      }));
    }
  };

  const handleRevealRubric = () => {
    if (currentStep.kind !== 'judgment') return;
    setFeedbackByStep((prev) => ({
      ...prev,
      [currentStep.id]: {
        kind: 'rubric',
        tag: 'Rubric & Self-Assessment',
        message: 'Compare your written rationale against the rubric below and record an honest self-assessment.',
        showWorkedSolution: true,
      },
    }));
  };

  const handleSelfAssess = (level: 'strong' | 'partial' | 'missed') => {
    if (currentStep.kind !== 'judgment') return;
    const outcomeMap: Record<typeof level, AttemptOutcome> = {
      strong: 'self_assessed_strong',
      partial: 'self_assessed_partial',
      missed: 'self_assessed_missed',
    };
    onRecordAttempt(
      makeAttempt(currentStep, outcomeMap[level], currentValue || '(no written rationale)', {
        misconceptionTag: level === 'missed' ? `judgment-gap-${activeExercise.conceptId}` : undefined,
        diagnosticMessage:
          level === 'missed'
            ? `Self-assessed gap on ${activeExercise.conceptLabel}`
            : undefined,
      })
    );
    const nextSolved = { ...solvedByStep, [currentStep.id]: true };
    setSolvedByStep(nextSolved);
    checkAllStepsComplete(nextSolved);
    setFeedbackByStep((prev) => ({
      ...prev,
      [currentStep.id]: {
        kind: level === 'missed' ? 'diagnostic' : 'pass',
        tag:
          level === 'strong'
            ? 'Recorded · Strong rationale'
            : level === 'partial'
            ? 'Recorded · Partial match (review tomorrow)'
            : 'Recorded · Queued for recall',
        message:
          level === 'missed'
            ? 'Logged as needing review and moved to the top of your Review queue.'
            : 'Self-assessment saved separately from unaided numeric solves.',
        showWorkedSolution: true,
      },
    }));
  };

  const handleRevealSolution = () => {
    setRevealedByStep((prev) => ({ ...prev, [currentStep.id]: true }));
    onRecordAttempt(
      makeAttempt(currentStep, 'revealed_solution', currentValue || '(revealed before solving)')
    );
    setFeedbackByStep((prev) => ({
      ...prev,
      [currentStep.id]: {
        kind: 'diagnostic',
        tag: 'Solution Revealed · Queued for Recall',
        message: 'Worked solution expanded below. Logged separately from unaided solves.',
        showWorkedSolution: true,
      },
    }));
  };

  const handleStartFreshVariant = () => {
    const nextSeed = variantSeed === null ? 0 : (variantSeed + 1) % 5;
    setVariantSeed(nextSeed);
    setStepIndex(0);
    setStepInputs({});
    setFeedbackByStep({});
    setRevealedByStep({});
    setSolvedByStep({});
    setAttemptCountByStep({});
  };

  const solvedCount = activeExercise.steps.filter((s) => solvedByStep[s.id]).length;
  const allStepsSolved = solvedCount === activeExercise.steps.length;

  return (
    <section
      className="ruled-panel accent-left"
      aria-label={`Exercise: ${activeExercise.title}`}
      data-testid="exercise-runner"
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: '8px',
          marginBottom: '10px',
        }}
      >
        <span className="status-tag steel">
          <Sparkles size={12} /> {activeExercise.sourceLabel} · {activeExercise.role}
        </span>
        <span className="mono muted" style={{ fontSize: '0.76rem' }}>
          Ch {activeExercise.chapterNumber} · ~{activeExercise.estimatedMinutes} min
          {variantSeed !== null ? ` · Variant #${variantSeed + 1}` : ''}
        </span>
      </div>

      <h3
        style={{
          margin: '4px 0 8px',
          fontFamily: 'var(--serif)',
          fontSize: '1.38rem',
          fontWeight: 700,
          lineHeight: 1.2,
        }}
      >
        {activeExercise.title}
      </h3>
      <p style={{ margin: '0 0 14px', color: 'var(--ink-2)', lineHeight: 1.6 }}>
        {activeExercise.intro}
      </p>

      {activeExercise.contextTable && (
        <ResponsiveTable table={activeExercise.contextTable} />
      )}

      {activeExercise.steps.length > 1 && (
        <div style={{ margin: '14px 0 12px' }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.76rem',
              color: 'var(--muted)',
              marginBottom: '6px',
            }}
          >
            <span>
              Step {safeStepIdx + 1} of {activeExercise.steps.length}
            </span>
            <span>
              {solvedCount}/{activeExercise.steps.length} completed
            </span>
          </div>
          <div className="progress-track" style={{ marginBottom: '10px' }} aria-hidden="true">
            <div
              className="progress-fill emerald"
              style={{
                width: `${Math.max(8, Math.round((solvedCount / activeExercise.steps.length) * 100))}%`,
              }}
            />
          </div>
          <div className="step-indicator-row" role="tablist" aria-label="Exercise steps">
            {activeExercise.steps.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={idx === safeStepIdx}
                className={`step-dot-btn${idx === safeStepIdx ? ' active' : ''}${
                  solvedByStep[s.id] ? ' done' : ''
                }`}
                onClick={() => goToStep(idx)}
              >
                Step {idx + 1}
                {solvedByStep[s.id] ? ' ✓' : ''}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ACTIVE STEP WORKSPACE — compact & immediately reachable at 390px with keyboard open */}
      <div
        style={{
          borderTop: '1px solid var(--border)',
          paddingTop: '16px',
          marginTop: '10px',
        }}
      >
        <p
          style={{
            margin: '0 0 12px',
            fontWeight: 600,
            color: 'var(--ink)',
            fontSize: '1.02rem',
            lineHeight: 1.55,
          }}
        >
          {currentStep.prompt}
        </p>

        {currentStep.kind === 'numeric' && (
          <form onSubmit={handleSubmitNumeric} className="field-stack">
            <div
              className="muted"
              style={{ fontSize: '0.8rem', display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}
            >
              <span>
                <strong>Timing:</strong> {currentStep.timingLabel}
              </span>
              <span>
                <strong>Format:</strong> {currentStep.inputConvention}
              </span>
            </div>

            <div className="numeric-entry-row">
              <label className="sr-only" htmlFor={`input-${currentStep.id}`}>
                Numeric answer ({currentStep.unit})
              </label>
              <input
                ref={inputRef}
                id={`input-${currentStep.id}`}
                data-testid="exercise-numeric-input"
                type="text"
                inputMode="decimal"
                autoComplete="off"
                className="num-input"
                placeholder={`Enter value (${currentStep.unit})`}
                value={currentValue}
                onChange={(e) => updateInput(currentStep.id, e.target.value)}
              />
              <span className="unit-box" aria-label={`Unit: ${currentStep.unit}`}>
                {currentStep.unit}
              </span>
              <button
                type="submit"
                className="btn btn-primary btn-submit-num"
                data-testid="exercise-submit-btn"
              >
                Check Answer
              </button>
            </div>
          </form>
        )}

        {currentStep.kind === 'choice' && (
          <div className="field-stack">
            <div className="choice-list" role="radiogroup" aria-label="Answer choices">
              {currentStep.options.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="radio"
                  aria-checked={currentValue === opt.id}
                  data-testid={`choice-option-${opt.id}`}
                  className={`choice-btn${currentValue === opt.id ? ' selected' : ''}`}
                  onClick={() => updateInput(currentStep.id, opt.id)}
                >
                  <span className="choice-key">{opt.id}</span>
                  <span>{opt.label}</span>
                </button>
              ))}
            </div>
            <div className="btn-row" style={{ marginTop: '6px' }}>
              <button
                type="button"
                className="btn btn-primary"
                data-testid="exercise-submit-btn"
                disabled={!currentValue}
                onClick={handleSubmitChoice}
              >
                Check Choice
              </button>
            </div>
          </div>
        )}

        {currentStep.kind === 'judgment' && (
          <div className="field-stack">
            <label htmlFor={`judgment-${currentStep.id}`} className="field-label">
              Your Rationale (autosaved on device)
            </label>
            <textarea
              id={`judgment-${currentStep.id}`}
              data-testid="exercise-judgment-input"
              className="text-area"
              placeholder={currentStep.minRationaleHint}
              value={currentValue}
              onChange={(e) => updateInput(currentStep.id, e.target.value)}
            />
            <div className="btn-row">
              <button
                type="button"
                className="btn btn-primary"
                data-testid="exercise-submit-btn"
                onClick={handleRevealRubric}
              >
                Compare Against Rubric
              </button>
            </div>
          </div>
        )}

        {/* COACHING FEEDBACK IMMEDIATELY BELOW SUBMIT */}
        {currentFeedback && (
          <div
            role="status"
            data-testid="exercise-feedback"
            className={`ruled-panel ${
              currentFeedback.kind === 'pass'
                ? 'pass-box'
                : currentFeedback.kind === 'diagnostic' || currentFeedback.kind === 'rubric'
                ? 'diag-box'
                : 'err-box'
            }`}
            style={{ marginTop: '14px' }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                fontSize: '0.84rem',
                fontWeight: 700,
                marginBottom: '6px',
                color:
                  currentFeedback.kind === 'pass'
                    ? 'var(--pos)'
                    : currentFeedback.kind === 'error'
                    ? 'var(--neg)'
                    : 'var(--warn)',
              }}
            >
              {currentFeedback.kind === 'pass' ? (
                <CheckCircle2 size={16} />
              ) : (
                <AlertTriangle size={16} />
              )}
              <span>{currentFeedback.tag}</span>
            </div>
            <p style={{ margin: '0 0 8px', color: 'var(--ink)' }}>{currentFeedback.message}</p>
            {currentFeedback.hint && (
              <p style={{ margin: '0 0 10px', color: 'var(--ink-2)', fontSize: '0.9rem' }}>
                <strong>Next step:</strong> {currentFeedback.hint}
              </p>
            )}

            {currentFeedback.kind === 'diagnostic' && currentStep.kind === 'numeric' && (
              <button
                type="button"
                className="btn"
                onClick={() => {
                  inputRef.current?.focus();
                  inputRef.current?.select();
                }}
              >
                Edit &amp; Retry Step
              </button>
            )}

            {(currentFeedback.showWorkedSolution || isRevealed) &&
              currentStep.kind === 'numeric' && (
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <div className="eyebrow" style={{ marginBottom: '6px' }}>
                    Worked Calculation
                  </div>
                  <div className="formula-bar">{currentStep.workedSolution.formula}</div>
                  <div className="mono" style={{ fontSize: '0.85rem', marginBottom: '6px' }}>
                    <strong>Substitution:</strong> {currentStep.workedSolution.substitution}
                  </div>
                  <div className="mono" style={{ fontSize: '0.9rem', marginBottom: '6px' }}>
                    <strong>Result:</strong> {currentStep.workedSolution.result} ({currentStep.workedSolution.units}) ·{' '}
                    <span className="muted">{currentStep.workedSolution.timing}</span>
                  </div>
                  <p style={{ margin: '6px 0 0', fontSize: '0.91rem', color: 'var(--ink-2)' }}>
                    <strong>Why it matters:</strong> {currentStep.workedSolution.interpretation}
                  </p>
                </div>
              )}

            {(currentFeedback.showWorkedSolution || isRevealed) &&
              currentStep.kind === 'choice' && (
                <div
                  style={{
                    marginTop: '12px',
                    paddingTop: '12px',
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <p style={{ margin: '0 0 6px', fontSize: '0.91rem' }}>
                    <strong>Explanation:</strong> {currentStep.workedSolution.explanation}
                  </p>
                  <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--accent)', fontWeight: 600 }}>
                    Key takeaway: {currentStep.workedSolution.keyTakeaway}
                  </p>
                </div>
              )}

            {currentFeedback.showWorkedSolution && currentStep.kind === 'judgment' && (
              <div
                style={{
                  marginTop: '12px',
                  paddingTop: '12px',
                  borderTop: '1px solid var(--border)',
                }}
              >
                <div className="eyebrow" style={{ marginBottom: '8px' }}>
                  Rubric &amp; Defensible Perspectives
                </div>
                <ul style={{ margin: '0 0 10px', paddingLeft: '18px', fontSize: '0.91rem' }}>
                  {currentStep.rubricCriteria.map((c, i) => (
                    <li key={i} style={{ marginBottom: '5px' }}>
                      {c}
                    </li>
                  ))}
                </ul>
                <div className="rule-callout">
                  <strong>Model Rationale:</strong> {currentStep.modelRationale}
                </div>
                {currentStep.alternativeDefensibleAnswers.length > 0 && (
                  <div className="rule-callout">
                    <strong>Alternative Defensible View:</strong>{' '}
                    {currentStep.alternativeDefensibleAnswers.join(' ')}
                  </div>
                )}
                <div style={{ marginTop: '10px' }}>
                  <div className="field-label" style={{ marginBottom: '6px' }}>
                    How closely did your rationale match?
                  </div>
                  <div className="btn-row">
                    <button
                      type="button"
                      className="btn"
                      data-testid="self-assess-strong"
                      onClick={() => handleSelfAssess('strong')}
                    >
                      Strong Match
                    </button>
                    <button
                      type="button"
                      className="btn"
                      data-testid="self-assess-partial"
                      onClick={() => handleSelfAssess('partial')}
                    >
                      Partial (Review Tomorrow)
                    </button>
                    <button
                      type="button"
                      className="btn"
                      data-testid="self-assess-missed"
                      onClick={() => handleSelfAssess('missed')}
                    >
                      Missed (Queue Now)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Secondary actions */}
        <div className="btn-row" style={{ marginTop: '12px' }}>
          {currentStep.kind !== 'judgment' && !currentFeedback?.showWorkedSolution && (
            <button
              type="button"
              className="btn btn-quiet"
              data-testid="reveal-solution-btn"
              onClick={handleRevealSolution}
            >
              <Eye size={15} /> Reveal Solution
            </button>
          )}
          {baseExercise.variantTemplateId && (
            <button
              type="button"
              className="btn btn-quiet"
              data-testid="fresh-variant-btn"
              onClick={handleStartFreshVariant}
            >
              <RefreshCw size={15} /> Try Fresh Numbers
            </button>
          )}
          {currentValue && (
            <span className="muted" style={{ fontSize: '0.76rem' }}>
              Draft saved locally
            </span>
          )}
        </div>

        {/* Step Navigation */}
        <div
          className="btn-row"
          style={{
            marginTop: '16px',
            paddingTop: '14px',
            borderTop: '1px solid var(--border)',
            justifyContent: 'space-between',
          }}
        >
          <div className="btn-row">
            {safeStepIdx > 0 && (
              <button
                type="button"
                className="btn btn-quiet"
                onClick={() => goToStep(safeStepIdx - 1)}
              >
                ← Previous Step
              </button>
            )}
            {safeStepIdx < activeExercise.steps.length - 1 && (
              <button
                type="button"
                className="btn"
                data-testid="next-step-btn"
                onClick={() => goToStep(safeStepIdx + 1)}
              >
                Next Step ({safeStepIdx + 2}/{activeExercise.steps.length})
                <ArrowRight size={15} />
              </button>
            )}
          </div>

          {allStepsSolved && onNextAction && (
            <button type="button" className="btn btn-primary" onClick={onNextAction}>
              {nextActionLabel || 'Continue'} <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>

      {activeExercise.chartSpec && (allStepsSolved || Boolean(currentFeedback?.showWorkedSolution)) && (
        <RuledChart spec={activeExercise.chartSpec} />
      )}

      {priorAttemptsForExercise.length > 0 && (
        <div
          className="muted"
          style={{
            marginTop: '12px',
            paddingTop: '10px',
            borderTop: '1px solid var(--border)',
            fontSize: '0.76rem',
          }}
        >
          Attempts logged on this exercise: {priorAttemptsForExercise.length}
        </div>
      )}
    </section>
  );
};
