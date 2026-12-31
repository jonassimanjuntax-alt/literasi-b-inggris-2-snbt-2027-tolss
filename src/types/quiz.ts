export type OptionKey = 'A' | 'B' | 'C' | 'D' | 'E';

export type StimulusType = 'forum-table' | 'paired-passages';

export interface ForumEntry {
  id: string;
  author: string;
  date: string;
  role: 'op' | 'reply';
  body: string;
  highlightedWord?: string;
}

export interface PassageBlock {
  label: string;
  title?: string;
  paragraphs: string[];
}

export interface StimulusGroup {
  id: string;
  groupNumber: number;
  title: string;
  subtitle: string;
  type: StimulusType;
  questionNumbers: number[];
  forumEntries?: ForumEntry[];
  passages?: PassageBlock[];
}

export interface QuestionOption {
  key: OptionKey;
  text: string;
}

export interface IRTParams {
  /** Discrimination parameter (a) */
  a: number;
  /** Difficulty parameter (b) */
  b: number;
  /** Pseudo-guessing parameter (c) */
  c: number;
}

export interface QuestionExplanation {
  formal: string;
  fastStrategy: string;
  snbtTip: string;
}

export interface QuestionItem {
  id: number;
  groupId: string;
  competency: string;
  difficultyLabel: 'Dasar' | 'Menengah' | 'Tinggi';
  prompt: string;
  italicizedTarget?: string;
  quotedExcerpt?: string;
  options: QuestionOption[];
  correctAnswer: OptionKey;
  irt: IRTParams;
  explanation: QuestionExplanation;
  motivation: string;
}

export type AppView = 'cover' | 'practice' | 'results';

export interface QuizState {
  answers: Record<number, OptionKey>;
  flagged: number[];
  currentQuestionId: number;
  elapsedSeconds: number;
  submitted: boolean;
  lastSavedAt: string | null;
}

export interface GroupBreakdown {
  groupId: string;
  groupNumber: number;
  title: string;
  total: number;
  correct: number;
  wrong: number;
  unanswered: number;
  accuracy: number;
}

export interface CompetencyBreakdown {
  competency: string;
  total: number;
  correct: number;
  accuracy: number;
}

export interface IRTResultSummary {
  score: number;
  theta: number;
  standardError: number;
  correctCount: number;
  wrongCount: number;
  unansweredCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  tierLabel: string;
  tierDescription: string;
  groupBreakdown: GroupBreakdown[];
  competencyBreakdown: CompetencyBreakdown[];
  recommendations: string[];
}
