export type ReadMode = 'Close' | 'Normal' | 'Skim';
export type NavTab = 'study' | 'course' | 'review' | 'model';
export type StudyMode = 'commute' | 'full';

export interface WorkbookPhase {
  id: string;
  number: number;
  label: string;
  title: string;
  weekNumbers: number[];
}

export interface LectureVisit {
  lectureId: string;
  purpose: string;
  isReview: boolean;
}

export interface WorkbookWeek {
  weekNumber: number;
  phaseId: string;
  phaseLabel: string;
  chapterNumbers: number[];
  readModeSummary: string;
  assignedLecturesLabel: string;
  assignedLectures: LectureVisit[];
  modelMilestone: string;
  estimatedPomodoros: number;
  workbookNotes: string;
}

export interface WorkbookChapter {
  chapterNumber: number;
  title: string;
  startPage: number;
  estimatedPages: number | null;
  pageCountIsEstimate: boolean;
  readMode: ReadMode;
  weekAssigned: number;
  relatedLecturesLabel: string;
  relatedLectureIds: string[];
  revisitLater: boolean;
  workbookNotes: string;
}

export interface LectureScheduleVisit {
  weekNumber: number;
  purpose: string;
  isReview: boolean;
}

export interface WorkbookLecture {
  id: string;
  kind: 'session' | 'tools';
  sessionNumber: number | null;
  date: string | null;
  title: string;
  topicsCovered: string;
  url: string;
  mapsToChapters: number[];
  weeksAssignedInLectureSheet: number[];
  scheduleVisits: LectureScheduleVisit[];
  notes: string;
  isUndergradRecording: boolean;
  alternateUrl: string | null;
  alternateLabel: string | null;
}

export interface WorkbookResource {
  id: string;
  name: string;
  url: string;
  description: string;
  checkedDate: string;
  role: string;
  isPrimaryCourse: boolean;
  isReferenceYear: boolean;
  relevantWeeks: number[];
}

export interface WorkbookData {
  curriculumVersion: string;
  workbookFileName: string;
  bookCitation: string;
  courseSubtitle: string;
  playlistUrl: string;
  defaultStartDate: string;
  totalWeeks: number;
  totalPomodoros: number;
  phases: WorkbookPhase[];
  weeks: WorkbookWeek[];
  chapters: WorkbookChapter[];
  lectures: WorkbookLecture[];
  resources: WorkbookResource[];
}

export interface SourceCitation {
  kind: 'reading' | 'official-resource' | 'app-authored';
  label: string;
  detail: string;
  url?: string;
}

export interface DataTable {
  caption: string;
  headers: string[];
  rows: string[][];
  footnote?: string;
}

export interface ChartDatum {
  label: string;
  value: number;
  displayValue: string;
  note?: string;
}

export interface ChartSpec {
  title: string;
  unit: string;
  data: ChartDatum[];
  textEquivalent: string;
}

export interface ConceptLesson {
  id: string;
  title: string;
  summary: string;
  body: string[];
  formula?: string;
  keyRule: string;
  accountingMechanic?: string;
  transferNote?: string;
}

export interface WorkedStep {
  label: string;
  formula?: string;
  substitution?: string;
  result: string;
  interpretation: string;
}

export interface WorkedCase {
  title: string;
  sourceLabel: 'App-Authored Synthetic Case' | 'Dated Filing Example';
  context: string;
  table?: DataTable;
  steps: WorkedStep[];
}

export interface NumericDiagnostic {
  id: string;
  matchValue?: number;
  matchTolerance?: number;
  condition?: 'g_ge_wacc' | 'negative' | 'zero' | 'percent_decimal_confusion';
  message: string;
  hintToFix: string;
  misconceptionTag: string;
}

export interface NumericWorkedSolution {
  formula: string;
  substitution: string;
  result: string;
  units: string;
  timing: string;
  interpretation: string;
}

export interface NumericExerciseStep {
  id: string;
  kind: 'numeric';
  prompt: string;
  unit: string;
  timingLabel: string;
  inputConvention: string;
  expectedValue: number;
  toleranceAbs: number;
  toleranceRel?: number;
  acceptDecimalForPercent?: boolean;
  diagnostics: NumericDiagnostic[];
  workedSolution: NumericWorkedSolution;
}

export interface ChoiceOption {
  id: string;
  label: string;
  detail?: string;
}

export interface ChoiceExerciseStep {
  id: string;
  kind: 'choice';
  prompt: string;
  options: ChoiceOption[];
  correctOptionId: string;
  optionDiagnostics: Record<
    string,
    {
      verdict: 'correct' | 'misconception';
      feedback: string;
      misconceptionTag?: string;
    }
  >;
  workedSolution: {
    explanation: string;
    keyTakeaway: string;
  };
}

export interface JudgmentExerciseStep {
  id: string;
  kind: 'judgment';
  prompt: string;
  minRationaleHint: string;
  rubricCriteria: string[];
  modelRationale: string;
  alternativeDefensibleAnswers: string[];
}

export type ExerciseStep =
  | NumericExerciseStep
  | ChoiceExerciseStep
  | JudgmentExerciseStep;

export interface Exercise {
  id: string;
  chapterNumber: number;
  weekNumber: number;
  conceptId: string;
  conceptLabel: string;
  role:
    | 'prediction'
    | 'calculation'
    | 'diagnosis'
    | 'transfer'
    | 'recognition'
    | 'application'
    | 'judgment';
  commuteEligible: boolean;
  estimatedMinutes: number;
  sourceLabel: 'App-Authored Exercise (Synthetic)';
  title: string;
  intro: string;
  contextTable?: DataTable;
  chartSpec?: ChartSpec;
  steps: ExerciseStep[];
  variantTemplateId?: string;
}

export interface RetrievalPrompt {
  conceptId: string;
  conceptLabel: string;
  prompt: string;
  idealAnswer: string;
  misconceptionWatch: string;
}

export interface ChapterContent {
  chapterNumber: number;
  decisionQuestion: string;
  learningObjectives: string[];
  sourceCitations: SourceCitation[];
  lessons: ConceptLesson[];
  workedCase: WorkedCase;
  exercises: Exercise[];
  retrievalPrompt: RetrievalPrompt;
  mostConsequentialTrap?: string;
  revisitReason?: string;
}

export interface LecturePrepPrompt {
  lectureId: string;
  kind: 'prep' | 'followup';
  prompt: string;
  keyTakeaway: string;
  sourceBasis: string;
}

export interface WeekSessionBlock {
  title: string;
  blocks: number;
  kind: 'lecture' | 'reading' | 'practice' | 'model';
  detail: string;
}

export interface WeekGuide {
  weekNumber: number;
  decisionQuestion: string;
  studyOrder: string[];
  deliverable: string;
  commutePlan: {
    durationLabel: string;
    focusTask: string;
    recommendedExerciseId: string;
  };
  fullStudySessions: WeekSessionBlock[];
  lecturePrompts: LecturePrepPrompt[];
}

export type AttemptOutcome =
  | 'unaided_correct'
  | 'retried_correct'
  | 'incorrect'
  | 'diagnostic_triggered'
  | 'revealed_solution'
  | 'self_assessed_strong'
  | 'self_assessed_partial'
  | 'self_assessed_missed';

export interface AttemptRecord {
  id: string;
  exerciseId: string;
  stepId: string;
  chapterNumber: number;
  weekNumber: number;
  conceptId: string;
  conceptLabel: string;
  outcome: AttemptOutcome;
  isFirstAttempt: boolean;
  attemptNumber: number;
  answerRaw: string;
  parsedNumber?: number | null;
  misconceptionTag?: string;
  diagnosticMessage?: string;
  timestamp: string;
  variantSeed?: number;
}

export type MasteryState = 'unseen' | 'needs_review' | 'developing' | 'mastered';

export interface ConceptReviewItem {
  conceptId: string;
  conceptLabel: string;
  chapterNumber: number;
  weekNumber: number;
  exerciseId: string;
  intervalStep: number;
  intervalDays: number;
  dueDate: string; // ISO YYYY-MM-DD
  lastReviewedAt: string | null;
  firstAttemptCorrectCount: number;
  totalAttempts: number;
  retryCount: number;
  revealedCount: number;
  misconceptionHistory: Array<{
    tag: string;
    message: string;
    timestamp: string;
  }>;
  masteryState: MasteryState;
}

export type ModelInputKey =
  | 'riskFreeRate'
  | 'equityRiskPremium'
  | 'countryRiskPremium'
  | 'unleveredBeta'
  | 'preTaxCostOfDebt'
  | 'marginalTaxRate'
  | 'effectiveTaxRate'
  | 'baseRevenue'
  | 'baseOperatingMargin'
  | 'rdAdjustmentEbit'
  | 'leaseDebtAdjustment'
  | 'baseCapex'
  | 'baseDa'
  | 'baseDeltaWc'
  | 'highGrowthRate'
  | 'targetOperatingMargin'
  | 'salesToCapitalRatio'
  | 'highGrowthYears'
  | 'stableGrowthRate'
  | 'stableRoic'
  | 'stableWacc'
  | 'cashAndMarketable'
  | 'crossHoldings'
  | 'bookDebt'
  | 'marketValueDebt'
  | 'minorityInterest'
  | 'employeeOptionsValue'
  | 'dilutedShares'
  | 'currentSharePrice'
  | 'baseNetIncome'
  | 'baseDividends'
  | 'baseNetBorrowing'
  | 'fcfeHighGrowthRate'
  | 'fcfeStableGrowthRate'
  | 'fcfeStableRoe';

export interface TrackedInput {
  key: ModelInputKey;
  label: string;
  group:
    | 'discount-rate'
    | 'cash-flows'
    | 'growth-terminal'
    | 'equity-bridge'
    | 'equity-dcf';
  value: number;
  unit: '%' | '$m' | 'x' | 'm shares' | '$/share' | 'years';
  period: string;
  kind: 'observed' | 'estimate';
  source: string;
  rationale: string;
  updatedAt: string;
  history: Array<{
    value: number;
    timestamp: string;
    note: string;
  }>;
}

export interface HistoricalYear {
  year: string;
  revenue: number;
  ebit: number;
  da: number;
  capex: number;
  nonCashWc: number;
  interestExpense: number;
  netIncome: number;
  dividends: number;
  totalDebt: number;
  cash: number;
  leaseLiability: number;
  dilutedShares: number;
  isObserved: boolean;
}

export interface PeerCompany {
  id: string;
  name: string;
  ticker: string;
  asOfDate: string;
  sharePrice: number;
  forwardEps: number;
  peForward: number;
  evToEbitda: number;
  evToSales: number;
  pbRatio: number;
  roe: number;
  expectedGrowth: number;
  operatingMargin: number;
  included: boolean;
  cautionNote?: string;
}

export interface FilingSource {
  docType: string;
  period: string;
  filedDate: string;
  url?: string;
  note: string;
}

export interface CompanyModel {
  id: string;
  isSample: boolean;
  name: string;
  ticker: string;
  sector: string;
  currency: string;
  asOfDate: string;
  dataLabel: string;
  filingSources: FilingSource[];
  story: {
    thesis: string;
    growthNarrative: string;
    marginNarrative: string;
    reinvestmentNarrative: string;
    riskNarrative: string;
    disconfirmingEvidence: string;
    optionalityNotes: string;
    specialCaseNotes: string;
  };
  historicalYears: HistoricalYear[];
  inputs: Record<ModelInputKey, TrackedInput>;
  peers: PeerCompany[];
  week11Reconciliation: string;
  week17Conclusion: string;
  milestonesCompleted: Record<number, { completedAt: string; note: string }>;
}

export interface DraftState {
  exerciseId: string;
  stepInputs: Record<string, string>;
  activeStepIndex: number;
  updatedAt: string;
}

export interface OfflinePackStatus {
  status: 'not_saved' | 'downloading' | 'ready' | 'interrupted';
  cachedCount: number;
  totalCount: number;
  savedAt?: string;
  curriculumVersion?: string;
  error?: string;
}

export type WeekWorkflowStatus = 'not_started' | 'in_progress' | 'done';
export type AppTheme = 'light' | 'slate';

export interface AppState {
  schemaVersion: 1;
  curriculumVersion: string;
  theme: AppTheme;
  startDate: string;
  studyMode: StudyMode;
  currentPosition: {
    weekNumber: number;
    chapterNumber: number;
    exerciseId: string;
    stepIndex: number;
  };
  drafts: Record<string, DraftState>;
  completedReadings: Record<number, boolean>;
  completedLectures: Record<string, boolean>;
  completedExercises: Record<string, boolean>;
  weekStatuses: Record<number, WeekWorkflowStatus>;
  completedMilestones: Record<number, boolean>;
  attempts: AttemptRecord[];
  reviewQueue: Record<string, ConceptReviewItem>;
  notes: Record<string, string>;
  activeCompanyId: string;
  companies: Record<string, CompanyModel>;
  offlinePack: OfflinePackStatus;
  lastSavedAt: string;
}
