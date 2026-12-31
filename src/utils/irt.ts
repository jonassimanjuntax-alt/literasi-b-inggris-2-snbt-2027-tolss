import {
  CompetencyBreakdown,
  GroupBreakdown,
  IRTResultSummary,
  OptionKey,
  QuestionItem,
  StimulusGroup,
} from '../types/quiz';

/**
 * 3-Parameter Logistic (3PL) probability of a correct response:
 * P(theta) = c + (1 - c) / (1 + exp(-a * (theta - b)))
 */
export function probability3PL(theta: number, a: number, b: number, c: number): number {
  const z = Math.max(-35, Math.min(35, a * (theta - b)));
  return c + (1 - c) / (1 + Math.exp(-z));
}

/**
 * First derivative of P(theta) with respect to theta.
 */
export function derivativeProbability3PL(theta: number, a: number, b: number, c: number): number {
  const p = probability3PL(theta, a, b, c);
  const numerator = a * (p - c) * (1 - p);
  const denom = Math.max(1e-9, 1 - c);
  return numerator / denom;
}

/**
 * Compute Fisher Information for one 3PL item at ability theta.
 */
export function itemInformation3PL(theta: number, a: number, b: number, c: number): number {
  const p = probability3PL(theta, a, b, c);
  const q = Math.max(1e-9, 1 - p);
  const pStar = derivativeProbability3PL(theta, a, b, c);
  return (pStar * pStar) / Math.max(1e-9, p * q);
}

/**
 * Estimate latent ability (theta) using Bayesian Maximum A Posteriori (MAP)
 * with a standard normal prior N(0, 1) and grid-seeded Newton-Raphson refinement.
 * Unanswered items are scored as incorrect (0) for conservative try-out scoring.
 */
export function estimateThetaMAP(
  items: QuestionItem[],
  answers: Record<number, OptionKey>
): { theta: number; standardError: number } {
  if (items.length === 0) {
    return { theta: 0, standardError: 1 };
  }

  const responses = items.map((item) => ({
    a: item.irt.a,
    b: item.irt.b,
    c: item.irt.c,
    correct: answers[item.id] === item.correctAnswer ? 1 : 0,
  }));

  // Helper: log-posterior up to an additive constant
  const logPosterior = (theta: number): number => {
    let lp = -0.5 * theta * theta; // N(0, 1) prior
    for (const r of responses) {
      const p = Math.min(1 - 1e-9, Math.max(1e-9, probability3PL(theta, r.a, r.b, r.c)));
      lp += r.correct ? Math.log(p) : Math.log(1 - p);
    }
    return lp;
  };

  // Coarse grid search guarantees finding the global mode even with 3PL guessing
  let bestTheta = 0;
  let bestLP = -Infinity;
  for (let t = -3.6; t <= 3.6 + 1e-9; t += 0.1) {
    const val = logPosterior(t);
    if (val > bestLP) {
      bestLP = val;
      bestTheta = t;
    }
  }

  // Refine with safeguarded Newton-Raphson / finite-difference second derivative
  let theta = bestTheta;
  const h = 1e-4;
  for (let iter = 0; iter < 25; iter++) {
    const f0 = logPosterior(theta);
    const fp = logPosterior(theta + h);
    const fm = logPosterior(theta - h);
    const grad = (fp - fm) / (2 * h);
    const hess = (fp - 2 * f0 + fm) / (h * h);

    if (!Number.isFinite(grad) || !Number.isFinite(hess) || hess >= -1e-6) {
      break;
    }

    const step = Math.max(-0.5, Math.min(0.5, -grad / hess));
    const candidate = Math.max(-3.5, Math.min(3.5, theta + step));
    if (logPosterior(candidate) >= f0) {
      theta = candidate;
    } else {
      break;
    }

    if (Math.abs(step) < 1e-4) {
      break;
    }
  }

  // Posterior Fisher information = prior precision (1) + sum of item information
  let totalInfo = 1.0;
  for (const r of responses) {
    totalInfo += itemInformation3PL(theta, r.a, r.b, r.c);
  }
  const standardError = Math.round((1 / Math.sqrt(Math.max(1e-6, totalInfo))) * 100) / 100;

  return {
    theta: Math.round(theta * 1000) / 1000,
    standardError,
  };
}

/**
 * Map latent ability theta in [-3.5, 3.5] onto the SNBT 200-800 scale.
 * Uses a smooth linear scaling anchored at mean 500 and SD ~115,
 * with exact boundary clamping for guaranteed realistic scores.
 */
export function thetaToSnbtScore(theta: number): number {
  const raw = 500 + theta * 120;
  return Math.max(200, Math.min(800, Math.round(raw)));
}

function getTierEvaluation(score: number): { label: string; description: string } {
  if (score >= 700) {
    return {
      label: 'Sangat Unggul (Siap PTN Favorit)',
      description:
        'Penguasaan penalaran lintas teks, inferensi implisit, dan ketelitian kosakata akademis Anda berada di level atas. Pertahankan konsistensi dan kecepatan baca.',
    };
  }
  if (score >= 600) {
    return {
      label: 'Kompetitif & Kuat',
      description:
        'Fondasi literasi Bahasa Inggris Anda sudah solid untuk bersaing di banyak jurusan unggulan. Optimalkan ketepatan pada soal hubungan antarteks dan parafrasa.',
    };
  }
  if (score >= 500) {
    return {
      label: 'Berkembang Baik',
      description:
        'Pemahaman ide pokok dan informasi eksplisit mulai matang. Tingkatkan kewaspadaan terhadap pengecoh (distractor) bernuansa mirip serta latihan membaca cepat.',
    };
  }
  if (score >= 380) {
    return {
      label: 'Perlu Penguatan Intensif',
      description:
        'Fokuskan latihan pada identifikasi gagasan utama tiap paragraf, rujukan kata ganti (reference), serta pemahaman kosakata berbasis konteks kalimat.',
    };
  }
  return {
    label: 'Tahap Fondasi Awal',
    description:
      'Gunakan fitur Pembahasan Formal dan Cara Gacor pada tiap nomor untuk mengenali pola soal SNBT sebelum melakukan simulasi waktu penuh berikutnya.',
  };
}

export function evaluateQuizIRT(
  questions: QuestionItem[],
  groups: StimulusGroup[],
  answers: Record<number, OptionKey>
): IRTResultSummary {
  const totalQuestions = questions.length;
  let correctCount = 0;
  let wrongCount = 0;
  let unansweredCount = 0;

  for (const q of questions) {
    const picked = answers[q.id];
    if (!picked) {
      unansweredCount += 1;
    } else if (picked === q.correctAnswer) {
      correctCount += 1;
    } else {
      wrongCount += 1;
    }
  }

  const { theta, standardError } = estimateThetaMAP(questions, answers);

  // If zero questions were answered at all, clamp cleanly to minimum 200 floor
  const score =
    correctCount === 0 && unansweredCount === totalQuestions
      ? 200
      : thetaToSnbtScore(theta);

  const accuracyPercent =
    totalQuestions === 0 ? 0 : Math.round((correctCount / totalQuestions) * 100);

  const { label: tierLabel, description: tierDescription } = getTierEvaluation(score);

  const groupBreakdown: GroupBreakdown[] = groups.map((group) => {
    const groupItems = questions.filter((q) => q.groupId === group.id);
    let gCorrect = 0;
    let gWrong = 0;
    let gUnanswered = 0;
    for (const item of groupItems) {
      const picked = answers[item.id];
      if (!picked) gUnanswered += 1;
      else if (picked === item.correctAnswer) gCorrect += 1;
      else gWrong += 1;
    }
    return {
      groupId: group.id,
      groupNumber: group.groupNumber,
      title: group.title,
      total: groupItems.length,
      correct: gCorrect,
      wrong: gWrong,
      unanswered: gUnanswered,
      accuracy:
        groupItems.length === 0 ? 0 : Math.round((gCorrect / groupItems.length) * 100),
    };
  });

  // Aggregate by competency
  const compMap = new Map<string, { total: number; correct: number }>();
  for (const q of questions) {
    const existing = compMap.get(q.competency) ?? { total: 0, correct: 0 };
    existing.total += 1;
    if (answers[q.id] === q.correctAnswer) {
      existing.correct += 1;
    }
    compMap.set(q.competency, existing);
  }

  const competencyBreakdown: CompetencyBreakdown[] = Array.from(compMap.entries())
    .map(([competency, stats]) => ({
      competency,
      total: stats.total,
      correct: stats.correct,
      accuracy: Math.round((stats.correct / stats.total) * 100),
    }))
    .sort((a, b) => a.accuracy - b.accuracy || a.competency.localeCompare(b.competency));

  // Actionable study recommendations based on weakest competencies & blank count
  const recommendations: string[] = [];
  const weakest = competencyBreakdown.filter((c) => c.accuracy < 70).slice(0, 3);
  for (const w of weakest) {
    recommendations.push(
      `Latih kompetensi "${w.competency}" (akurasi ${w.accuracy}%) dengan membandingkan bukti tekstual langsung di stimulus dan eliminasi kata ekstrem pada opsi jawaban.`
    );
  }
  if (unansweredCount > 0) {
    recommendations.push(
      `Masih ada ${unansweredCount} soal kosong. Pada simulasi SNBT tanpa sistem minus, pastikan seluruh nomor terisi menggunakan eliminasi cepat pada 3 menit terakhir.`
    );
  }
  if (recommendations.length === 0) {
    recommendations.push(
      'Seluruh kompetensi utama terjawab sangat baik. Pertahankan ketelitian pada soal tingkat tinggi dan latih efisiensi waktu di bawah 1 menit per nomor.'
    );
  }

  return {
    score,
    theta,
    standardError,
    correctCount,
    wrongCount,
    unansweredCount,
    totalQuestions,
    accuracyPercent,
    tierLabel,
    tierDescription,
    groupBreakdown,
    competencyBreakdown,
    recommendations,
  };
}
