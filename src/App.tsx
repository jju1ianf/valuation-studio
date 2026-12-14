import React, { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Briefcase,
  CheckCircle2,
  Compass,
  Moon,
  RotateCcw,
  Sun,
  TrendingUp,
  Wifi,
  WifiOff,
} from 'lucide-react';
import type {
  AppState,
  AttemptRecord,
  CompanyModel,
  NavTab,
  StudyMode,
  WeekWorkflowStatus,
} from './types';
import { CHAPTER_CONTENT_BY_NUM, WORKBOOK_DATA } from './curriculum';
import { computeSchedule, formatShortDate } from './engine/schedule';
import { applyAttemptToReviewItem, getReviewQueueSummary } from './engine/review';
import { loadState, saveState } from './engine/storage';
import {
  registerServiceWorker,
  saveOfflineTravelPack,
  verifyOfflinePackCached,
} from './pwa/offlineManager';
import { StudyView } from './components/StudyView';
import { CourseView } from './components/CourseView';
import { ReviewView } from './components/ReviewView';
import { ModelView } from './components/ModelView';

export const App: React.FC = () => {
  const [state, setState] = useState<AppState>(() =>
    loadState(WORKBOOK_DATA.defaultStartDate, WORKBOOK_DATA.curriculumVersion)
  );
  const [activeTab, setActiveTab] = useState<NavTab>('study');
  const [selectedWeek, setSelectedWeek] = useState<number>(
    () => state.currentPosition.weekNumber || 1
  );
  const [selectedChapter, setSelectedChapter] = useState<number | null>(null);
  const [isOnline, setIsOnline] = useState<boolean>(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  // Sync theme to document root & meta theme-color for iPhone status bar
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', state.theme === 'slate' ? '#101820' : '#f6f4ef');
    }
  }, [state.theme]);

  // Persist every state change immediately (autosave drafts, progress, model edits)
  useEffect(() => {
    saveState(state);
  }, [state]);

  // Service worker registration + online/offline listeners + cache check
  useEffect(() => {
    registerServiceWorker();
    verifyOfflinePackCached().then((info) => {
      if (info.verified && state.offlinePack.status === 'not_saved') {
        setState((prev) => ({
          ...prev,
          offlinePack: {
            ...prev.offlinePack,
            status: 'ready',
            cachedCount: info.cachedCount,
            totalCount: info.cachedCount,
            curriculumVersion: WORKBOOK_DATA.curriculumVersion,
          },
        }));
      }
    });

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const schedule = useMemo(
    () => computeSchedule(WORKBOOK_DATA, state.startDate),
    [state.startDate]
  );

  const reviewSummary = useMemo(
    () => getReviewQueueSummary(state.reviewQueue),
    [state.reviewQueue]
  );

  const doneWeeksCount = useMemo(
    () => Object.values(state.weekStatuses).filter((s) => s === 'done').length,
    [state.weekStatuses]
  );

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'light' ? 'slate' : 'light',
    }));
  };

  const handleSaveOfflinePack = async () => {
    setState((prev) => ({
      ...prev,
      offlinePack: {
        ...prev.offlinePack,
        status: 'downloading',
        error: undefined,
      },
    }));
    const result = await saveOfflineTravelPack(WORKBOOK_DATA.curriculumVersion);
    setState((prev) => ({
      ...prev,
      offlinePack: result,
    }));
  };

  const handleDraftChange = (
    exerciseId: string,
    stepInputs: Record<string, string>,
    activeStepIndex: number
  ) => {
    setState((prev) => ({
      ...prev,
      drafts: {
        ...prev.drafts,
        [exerciseId]: {
          exerciseId,
          stepInputs,
          activeStepIndex,
          updatedAt: new Date().toISOString(),
        },
      },
    }));
  };

  const handleRecordAttempt = (attempt: AttemptRecord) => {
    setState((prev) => {
      const updatedReviewItem = applyAttemptToReviewItem(
        prev.reviewQueue[attempt.conceptId],
        attempt
      );
      return {
        ...prev,
        attempts: [...prev.attempts, attempt],
        reviewQueue: {
          ...prev.reviewQueue,
          [attempt.conceptId]: updatedReviewItem,
        },
      };
    });
  };

  const handleMarkExerciseComplete = (exerciseId: string) => {
    setState((prev) => ({
      ...prev,
      completedExercises: {
        ...prev.completedExercises,
        [exerciseId]: true,
      },
    }));
  };

  const handleSetStudyMode = (mode: StudyMode) => {
    setState((prev) => ({ ...prev, studyMode: mode }));
  };

  const handleSetPosition = (
    weekNumber: number,
    chapterNumber: number,
    exerciseId: string
  ) => {
    setState((prev) => ({
      ...prev,
      currentPosition: {
        weekNumber,
        chapterNumber,
        exerciseId,
        stepIndex: 0,
      },
    }));
  };

  const handleOpenCourseWeek = (weekNum: number, chNum?: number) => {
    setSelectedWeek(weekNum);
    setSelectedChapter(chNum ?? null);
    setActiveTab('course');
  };

  const handleChangeStartDate = (newStartDate: string) => {
    setState((prev) => ({
      ...prev,
      startDate: newStartDate,
    }));
  };

  const handleToggleReadingDone = (chapterNumber: number) => {
    setState((prev) => ({
      ...prev,
      completedReadings: {
        ...prev.completedReadings,
        [chapterNumber]: !prev.completedReadings[chapterNumber],
      },
    }));
  };

  const handleToggleLectureDone = (lectureId: string) => {
    setState((prev) => ({
      ...prev,
      completedLectures: {
        ...prev.completedLectures,
        [lectureId]: !prev.completedLectures[lectureId],
      },
    }));
  };

  const handleSetWeekStatus = (weekNumber: number, status: WeekWorkflowStatus) => {
    setState((prev) => ({
      ...prev,
      weekStatuses: {
        ...prev.weekStatuses,
        [weekNumber]: status,
      },
    }));
  };

  const handleToggleMilestoneDone = (weekNumber: number) => {
    setState((prev) => ({
      ...prev,
      completedMilestones: {
        ...prev.completedMilestones,
        [weekNumber]: !prev.completedMilestones[weekNumber],
      },
    }));
  };

  const handleUpdateNote = (key: string, text: string) => {
    setState((prev) => ({
      ...prev,
      notes: {
        ...prev.notes,
        [key]: text,
      },
    }));
  };

  const handleSelectCompany = (companyId: string) => {
    setState((prev) => ({ ...prev, activeCompanyId: companyId }));
  };

  const handleCreateCompany = (company: CompanyModel) => {
    setState((prev) => ({
      ...prev,
      activeCompanyId: company.id,
      companies: {
        ...prev.companies,
        [company.id]: company,
      },
    }));
  };

  const handleUpdateCompany = (company: CompanyModel) => {
    setState((prev) => ({
      ...prev,
      companies: {
        ...prev.companies,
        [company.id]: company,
      },
    }));
  };

  const handleRestoreBackup = (restored: AppState) => {
    setState(restored);
    setSelectedWeek(restored.currentPosition.weekNumber || 1);
    setSelectedChapter(null);
  };

  const navItems: Array<{
    id: NavTab;
    label: string;
    icon: React.ReactNode;
    count?: number;
  }> = [
    { id: 'study', label: 'Study', icon: <Compass size={17} /> },
    { id: 'course', label: 'Course', icon: <BookOpen size={17} /> },
    {
      id: 'review',
      label: 'Review',
      icon: <RotateCcw size={17} />,
      count: reviewSummary.dueNow.length,
    },
    { id: 'model', label: 'Model', icon: <Briefcase size={17} /> },
  ];

  return (
    <div className="app-shell">
      {/* TOP BAR */}
      <header className="top-header">
        <button
          type="button"
          className="brand-strip"
          onClick={() => setActiveTab('study')}
        >
          <span className="brand-mark" aria-hidden="true">
            <TrendingUp size={18} />
          </span>
          <span className="brand-copy">
            <span className="brand-name">Valuation Studio</span>
            <span className="brand-sub">Investment Valuation (4th Ed.) · Stern Spring 2025</span>
          </span>
        </button>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              data-testid={`nav-${item.id}`}
              className={`nav-btn${activeTab === item.id ? ' active' : ''}`}
              aria-current={activeTab === item.id ? 'page' : undefined}
              onClick={() => {
                if (item.id === 'course' && activeTab === 'course') {
                  setSelectedChapter(null);
                }
                setActiveTab(item.id);
              }}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.count ? <span className="nav-count">{item.count}</span> : null}
            </button>
          ))}
        </nav>

        <div className="header-status">
          <span
            className={`status-tag ${
              !isOnline
                ? 'warn'
                : state.offlinePack.status === 'ready'
                ? 'ready'
                : ''
            }`}
          >
            {!isOnline ? <WifiOff size={13} /> : <Wifi size={13} />}
            {!isOnline
              ? 'Offline'
              : state.offlinePack.status === 'ready'
              ? 'Offline Ready'
              : 'Online'}
          </span>
          <button
            type="button"
            className="theme-toggle-btn"
            data-testid="theme-toggle-btn"
            aria-label={state.theme === 'light' ? 'Switch to Slate Night Mode' : 'Switch to Paper Light Mode'}
            onClick={handleToggleTheme}
          >
            {state.theme === 'light' ? <Moon size={15} /> : <Sun size={15} />}
          </button>
        </div>
      </header>

      {/* DESKTOP OUTLINE + WORKING PAGE */}
      <div className="workspace-layout">
        <aside className="outline-rail" aria-label="Course syllabus outline">
          <div className="rail-head">
            <div className="rail-head-top">
              <span style={{ fontSize: '0.82rem', fontWeight: 700, color: 'var(--ink)' }}>
                17-Week Syllabus
              </span>
              <span className="mono muted" style={{ fontSize: '0.72rem' }}>
                {doneWeeksCount}/17 done
              </span>
            </div>
            <div className="progress-track" aria-hidden="true">
              <div
                className="progress-fill emerald"
                style={{ width: `${Math.round((doneWeeksCount / 17) * 100)}%` }}
              />
            </div>
          </div>

          {WORKBOOK_DATA.phases.map((phase) => (
            <div key={phase.id}>
              <div className="rail-phase">{phase.label}</div>
              {phase.weekNumbers.map((wn) => {
                const ws = schedule.find((s) => s.week.weekNumber === wn);
                const wk = ws!.week;
                const chExs = wk.chapterNumbers.flatMap(
                  (c) => CHAPTER_CONTENT_BY_NUM[c]?.exercises || []
                );
                const doneEx = chExs.filter((e) => state.completedExercises[e.id]).length;
                const isSelected = activeTab === 'course' && selectedWeek === wn;
                const isDone = state.weekStatuses[wn] === 'done';
                return (
                  <button
                    key={wn}
                    type="button"
                    data-testid={`rail-week-${wn}`}
                    className={`rail-week-btn${isSelected ? ' active' : ''}`}
                    onClick={() => handleOpenCourseWeek(wn)}
                  >
                    <span className="rail-wk-num">W{wn}</span>
                    <span className="rail-wk-title">
                      Ch {wk.chapterNumbers.join(', ')}
                    </span>
                    <span className="rail-wk-meta">
                      {isDone ? (
                        <CheckCircle2 size={14} color="var(--pos)" />
                      ) : (
                        `${ws ? formatShortDate(ws.startDate) : ''} · ${doneEx}/${chExs.length}`
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          ))}
        </aside>

        <main className="main-page">
          {activeTab === 'study' && (
            <StudyView
              state={state}
              isOnline={isOnline}
              onSaveOfflinePack={handleSaveOfflinePack}
              onSetStudyMode={handleSetStudyMode}
              onOpenCourseWeek={handleOpenCourseWeek}
              onOpenReview={() => setActiveTab('review')}
              onOpenModel={() => setActiveTab('model')}
              onDraftChange={handleDraftChange}
              onRecordAttempt={handleRecordAttempt}
              onMarkExerciseComplete={handleMarkExerciseComplete}
              onAdvancePosition={handleSetPosition}
            />
          )}

          {activeTab === 'course' && (
            <CourseView
              state={state}
              selectedWeek={selectedWeek}
              selectedChapter={selectedChapter}
              onSelectWeek={(wn) => {
                setSelectedWeek(wn);
                setSelectedChapter(null);
              }}
              onSelectChapter={setSelectedChapter}
              onChangeStartDate={handleChangeStartDate}
              onToggleReadingDone={handleToggleReadingDone}
              onToggleLectureDone={handleToggleLectureDone}
              onSetWeekStatus={handleSetWeekStatus}
              onToggleMilestoneDone={handleToggleMilestoneDone}
              onOpenModel={() => setActiveTab('model')}
              onUpdateNote={handleUpdateNote}
              onDraftChange={handleDraftChange}
              onRecordAttempt={handleRecordAttempt}
              onMarkExerciseComplete={handleMarkExerciseComplete}
              onSetCurrentPosition={handleSetPosition}
            />
          )}

          {activeTab === 'review' && (
            <ReviewView
              state={state}
              onDraftChange={handleDraftChange}
              onRecordAttempt={handleRecordAttempt}
              onMarkExerciseComplete={handleMarkExerciseComplete}
              onRestoreBackup={handleRestoreBackup}
            />
          )}

          {activeTab === 'model' && (
            <ModelView
              state={state}
              onSelectCompany={handleSelectCompany}
              onCreateCompany={handleCreateCompany}
              onUpdateCompany={handleUpdateCompany}
            />
          )}
        </main>
      </div>

      {/* MOBILE BOTTOM NAVIGATION */}
      <nav className="mobile-nav" aria-label="Mobile navigation">
        {navItems.map((item) => (
          <button
            key={item.id}
            type="button"
            data-testid={`mobile-nav-${item.id}`}
            className={`mobile-nav-btn${activeTab === item.id ? ' active' : ''}`}
            aria-current={activeTab === item.id ? 'page' : undefined}
            onClick={() => {
              if (item.id === 'course' && activeTab === 'course') {
                setSelectedChapter(null);
              }
              setActiveTab(item.id);
            }}
          >
            {item.icon}
            <span>
              {item.label}
              {item.count ? ` (${item.count})` : ''}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
};
