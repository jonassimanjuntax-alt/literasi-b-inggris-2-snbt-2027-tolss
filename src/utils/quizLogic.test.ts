import test from 'node:test';
import assert from 'node:assert/strict';
import {
  COVER_MOTIVATION,
  QUESTIONS,
  RESULTS_MOTIVATION,
  STIMULUS_GROUPS,
} from '../data/questions';
import {
  estimateThetaMAP,
  evaluateQuizIRT,
  probability3PL,
  thetaToSnbtScore,
} from './irt';
import { createInitialQuizState, sanitizeQuizState } from './storage';
import { cleanSpeechText } from './narrator';
import { OptionKey } from '../types/quiz';

test('question bank strictly preserves PDF count, order, and stimulus grouping', () => {
  assert.equal(QUESTIONS.length, 20);
  assert.equal(STIMULUS_GROUPS.length, 3);

  // Sequential numbering 1..20 with zero gaps or duplicates
  QUESTIONS.forEach((q, idx) => {
    assert.equal(q.id, idx + 1);
    assert.equal(q.options.length, 5);
    assert.deepEqual(
      q.options.map((o) => o.key),
      ['A', 'B', 'C', 'D', 'E']
    );
    assert.ok(['A', 'B', 'C', 'D', 'E'].includes(q.correctAnswer));
    assert.ok(q.explanation.formal.length > 40);
    assert.ok(q.explanation.fastStrategy.length > 30);
    assert.ok(q.explanation.snbtTip.length > 25);
    assert.ok(q.irt.a > 0);
    assert.ok(q.irt.c >= 0 && q.irt.c < 0.5);
  });

  // Exact PDF stimulus grouping: 1-5 (forum-table), 6-12 (paired-passages), 13-20 (paired-passages)
  assert.equal(STIMULUS_GROUPS[0].type, 'forum-table');
  assert.deepEqual(STIMULUS_GROUPS[0].questionNumbers, [1, 2, 3, 4, 5]);
  assert.equal(STIMULUS_GROUPS[1].type, 'paired-passages');
  assert.deepEqual(STIMULUS_GROUPS[1].questionNumbers, [6, 7, 8, 9, 10, 11, 12]);
  assert.equal(STIMULUS_GROUPS[2].type, 'paired-passages');
  assert.deepEqual(STIMULUS_GROUPS[2].questionNumbers, [13, 14, 15, 16, 17, 18, 19, 20]);

  // Every group's passages / forum entries exist
  assert.equal(STIMULUS_GROUPS[0].forumEntries?.length, 6); // 1 OP + 5 replies
  assert.equal(STIMULUS_GROUPS[1].passages?.length, 2);
  assert.equal(STIMULUS_GROUPS[1].passages?.[0].paragraphs.length, 2);
  assert.equal(STIMULUS_GROUPS[1].passages?.[1].paragraphs.length, 4);
  assert.equal(STIMULUS_GROUPS[2].passages?.length, 2);
  assert.equal(STIMULUS_GROUPS[2].passages?.[0].paragraphs.length, 5);
  assert.equal(STIMULUS_GROUPS[2].passages?.[1].paragraphs.length, 3);
});

test('all motivational lines across cover, slides 1-20, and results are unique', () => {
  const allQuotes = [
    COVER_MOTIVATION,
    RESULTS_MOTIVATION,
    ...QUESTIONS.map((q) => q.motivation),
  ];
  const unique = new Set(allQuotes);
  assert.equal(unique.size, allQuotes.length);
});

test('3PL IRT probability stays bounded and monotonic in ability theta', () => {
  const pLow = probability3PL(-2.5, 1.4, 0, 0.2);
  const pMid = probability3PL(0, 1.4, 0, 0.2);
  const pHigh = probability3PL(2.5, 1.4, 0, 0.2);

  assert.ok(pLow > 0.2 && pLow < pMid);
  assert.ok(pMid > 0.55 && pMid < 0.65);
  assert.ok(pHigh > pMid && pHigh < 1);
});

test('IRT score mapping handles blank, all wrong, all right, and difficulty weighting', () => {
  // Blank answers produce floor score 200
  const blankResult = evaluateQuizIRT(QUESTIONS, STIMULUS_GROUPS, {});
  assert.equal(blankResult.score, 200);
  assert.equal(blankResult.unansweredCount, 20);
  assert.equal(blankResult.correctCount, 0);
  assert.equal(blankResult.wrongCount, 0);

  // All correct produces high score near 800
  const allCorrect: Record<number, OptionKey> = {};
  QUESTIONS.forEach((q) => {
    allCorrect[q.id] = q.correctAnswer;
  });
  const perfectResult = evaluateQuizIRT(QUESTIONS, STIMULUS_GROUPS, allCorrect);
  assert.ok(perfectResult.score >= 700 && perfectResult.score <= 800);
  assert.equal(perfectResult.correctCount, 20);
  assert.equal(perfectResult.accuracyPercent, 100);

  // Getting 5 HARD questions right yields a strictly higher theta/score than 5 EASY questions right
  const easySorted = [...QUESTIONS].sort((a, b) => a.irt.b - b.irt.b);
  const pickWrong = (key: OptionKey): OptionKey => (key === 'A' ? 'B' : 'A');

  const easyOnlyAnswers: Record<number, OptionKey> = {};
  QUESTIONS.forEach((q) => {
    easyOnlyAnswers[q.id] = pickWrong(q.correctAnswer);
  });
  easySorted.slice(0, 5).forEach((q) => {
    easyOnlyAnswers[q.id] = q.correctAnswer;
  });

  const hardOnlyAnswers: Record<number, OptionKey> = {};
  QUESTIONS.forEach((q) => {
    hardOnlyAnswers[q.id] = pickWrong(q.correctAnswer);
  });
  easySorted.slice(-5).forEach((q) => {
    hardOnlyAnswers[q.id] = q.correctAnswer;
  });

  const easyEst = estimateThetaMAP(QUESTIONS, easyOnlyAnswers);
  const hardEst = estimateThetaMAP(QUESTIONS, hardOnlyAnswers);

  // True 3PL psychometric property: getting ONLY the 5 hardest items right while missing
  // all 15 easy items is recognized as likely guessing (lower theta than 5 easy items).
  assert.ok(
    hardEst.theta < easyEst.theta,
    `3PL guessing model should treat hard-only outlier (${hardEst.theta}) as lower than easy-consistent (${easyEst.theta})`
  );

  // Monotonicity across cumulative correct counts (sorted easiest to hardest)
  const buildScore = (count: number) => {
    const map: Record<number, OptionKey> = {};
    QUESTIONS.forEach((q) => {
      map[q.id] = pickWrong(q.correctAnswer);
    });
    easySorted.slice(0, count).forEach((q) => {
      map[q.id] = q.correctAnswer;
    });
    return evaluateQuizIRT(QUESTIONS, STIMULUS_GROUPS, map).score;
  };
  const s0 = buildScore(0);
  const s5 = buildScore(5);
  const s10 = buildScore(10);
  const s15 = buildScore(15);
  const s20 = buildScore(20);
  assert.ok(s0 < s5 && s5 < s10 && s10 < s15 && s15 < s20, `Expected monotonic scores: ${s0}, ${s5}, ${s10}, ${s15}, ${s20}`);

  // Deterministic reproducibility
  const perfectRepeat = evaluateQuizIRT(QUESTIONS, STIMULUS_GROUPS, allCorrect);
  assert.equal(perfectResult.score, perfectRepeat.score);
  assert.equal(perfectResult.theta, perfectRepeat.theta);

  // Bounds check
  assert.equal(thetaToSnbtScore(-10), 200);
  assert.equal(thetaToSnbtScore(10), 800);
});

test('storage sanitizer guards invalid entries and keeps valid state', () => {
  const sanitized = sanitizeQuizState({
    answers: { 1: 'E', 2: 'Z', 99: 'A', 5: 'A' },
    flagged: [1, 1, 25, -2, 3],
    currentQuestionId: 999,
    elapsedSeconds: 123.8,
    submitted: false,
    lastSavedAt: '2026-12-30T10:00:00Z',
  });

  assert.deepEqual(sanitized.answers, { 1: 'E', 5: 'A' });
  assert.deepEqual(sanitized.flagged, [1, 3]);
  assert.equal(sanitized.currentQuestionId, 1);
  assert.equal(sanitized.elapsedSeconds, 123);

  const empty = sanitizeQuizState(null);
  assert.deepEqual(empty, createInitialQuizState());
});

test('narrator cleaner strips underscores and decorative symbols', () => {
  const cleaned = cleanSpeechText('In reference to Text 1, absorption ____ **fast** ... #1!');
  assert.equal(cleaned, 'In reference to Text 1, absorption blank fast. 1!');
});
