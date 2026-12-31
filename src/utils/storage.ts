import { OptionKey, QuizState } from '../types/quiz';

export const STORAGE_KEY = 'snbt2027_lit_ing_jonas2_v1';

const VALID_OPTIONS = new Set<OptionKey>(['A', 'B', 'C', 'D', 'E']);

export function createInitialQuizState(): QuizState {
  return {
    answers: {},
    flagged: [],
    currentQuestionId: 1,
    elapsedSeconds: 0,
    submitted: false,
    lastSavedAt: null,
  };
}

export function sanitizeQuizState(raw: unknown, maxQuestionId = 20): QuizState {
  const fallback = createInitialQuizState();
  if (!raw || typeof raw !== 'object') return fallback;

  const data = raw as Partial<QuizState>;
  const cleanAnswers: Record<number, OptionKey> = {};
  if (data.answers && typeof data.answers === 'object') {
    for (const [k, v] of Object.entries(data.answers)) {
      const id = Number(k);
      if (
        Number.isInteger(id) &&
        id >= 1 &&
        id <= maxQuestionId &&
        typeof v === 'string' &&
        VALID_OPTIONS.has(v as OptionKey)
      ) {
        cleanAnswers[id] = v as OptionKey;
      }
    }
  }

  const cleanFlagged = Array.isArray(data.flagged)
    ? Array.from(
        new Set(
          data.flagged.filter(
            (n): n is number =>
              typeof n === 'number' && Number.isInteger(n) && n >= 1 && n <= maxQuestionId
          )
        )
      )
    : [];

  const currentQuestionId =
    typeof data.currentQuestionId === 'number' &&
    Number.isInteger(data.currentQuestionId) &&
    data.currentQuestionId >= 1 &&
    data.currentQuestionId <= maxQuestionId
      ? data.currentQuestionId
      : 1;

  const elapsedSeconds =
    typeof data.elapsedSeconds === 'number' &&
    Number.isFinite(data.elapsedSeconds) &&
    data.elapsedSeconds >= 0
      ? Math.floor(data.elapsedSeconds)
      : 0;

  return {
    answers: cleanAnswers,
    flagged: cleanFlagged,
    currentQuestionId,
    elapsedSeconds,
    submitted: Boolean(data.submitted),
    lastSavedAt: typeof data.lastSavedAt === 'string' ? data.lastSavedAt : null,
  };
}

export function loadQuizState(maxQuestionId = 20): QuizState {
  if (typeof window === 'undefined') return createInitialQuizState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialQuizState();
    return sanitizeQuizState(JSON.parse(raw), maxQuestionId);
  } catch {
    return createInitialQuizState();
  }
}

export function saveQuizState(state: QuizState): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or private-mode errors safely
  }
}

export function clearQuizState(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore safely
  }
}
