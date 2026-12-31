import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  Maximize2,
  Minimize2,
  RotateCcw,
  Target,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { RESULTS_MOTIVATION } from '../data/questions';
import { IRTResultSummary, OptionKey, QuestionItem } from '../types/quiz';

interface ResultsViewProps {
  result: IRTResultSummary;
  questions: QuestionItem[];
  answers: Record<number, OptionKey>;
  elapsedSeconds: number;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onBackToPractice: () => void;
  onOpenQuestionReview: (questionId: number) => void;
  onOpenReset: () => void;
}

function formatDuration(totalSeconds: number): string {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ResultsView({
  result,
  questions,
  answers,
  elapsedSeconds,
  isFullscreen,
  onToggleFullscreen,
  onBackToPractice,
  onOpenQuestionReview,
  onOpenReset,
}: ResultsViewProps) {
  const scorePercent = Math.round(((result.score - 200) / 600) * 100);

  return (
    <div className="academic-grid-bg min-h-screen flex flex-col bg-[#060C18] text-slate-100">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-800/90 bg-[#070E1D]/90 backdrop-blur-md">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="min-w-0 flex items-center gap-3">
            <button
              type="button"
              onClick={onBackToPractice}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-300 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Kembali ke Soal</span>
            </button>
            <span className="text-slate-700 hidden sm:inline" aria-hidden="true">|</span>
            <span className="text-sm font-bold text-white truncate hidden sm:inline">
              Hasil Evaluasi Try Out IRT
            </span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-700 text-xs font-medium text-slate-200 hover:border-sky-400/60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
            </button>
            <button
              type="button"
              onClick={onOpenReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-rose-500/40 bg-rose-500/10 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Progres</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-[1380px] mx-auto px-4 sm:px-8 py-8 space-y-8">
        {/* Hero Score Card */}
        <section className="wave-gold-frame shadow-[0_20px_70px_rgba(2,6,23,0.7)]">
          <div className="wave-card-inner p-6 sm:p-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 text-center lg:text-left">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-amber-300">
                  Skor Estimasi IRT (Model 3PL)
                </p>
                <div className="mt-2 flex items-baseline justify-center lg:justify-start gap-3">
                  <span
                    className="text-6xl sm:text-7xl font-extrabold font-mono tabular-nums bg-gradient-to-r from-sky-200 via-white to-amber-300 bg-clip-text text-transparent"
                    data-testid="irt-score-value"
                  >
                    {result.score}
                  </span>
                  <span className="text-lg font-mono text-slate-400 tabular-nums">/ 800</span>
                </div>

                {/* Horizontal scale gauge 200-800 */}
                <div className="mt-5 max-w-sm mx-auto lg:mx-0">
                  <div className="h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-600 via-sky-400 to-amber-400 transition-all duration-500"
                      style={{ width: `${Math.max(3, Math.min(100, scorePercent))}%` }}
                    />
                  </div>
                  <div className="mt-1.5 flex justify-between text-[11px] font-mono text-slate-400 tabular-nums">
                    <span>200</span>
                    <span>500 (Rata-rata)</span>
                    <span>800</span>
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-400 font-mono tabular-nums">
                  Kemampuan θ = {result.theta.toFixed(2)} · SE = {result.standardError.toFixed(2)} · Waktu = {formatDuration(elapsedSeconds)}
                </p>
              </div>

              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2 text-sky-300">
                  <Target className="w-5 h-5 shrink-0" />
                  <h2 className="text-xl sm:text-2xl font-bold text-white">{result.tierLabel}</h2>
                </div>
                <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                  {result.tierDescription}
                </p>
                <p className="text-xs leading-relaxed text-slate-400 pt-2 border-t border-slate-800/80">
                  Catatan Transparansi: Skor ini dihitung menggunakan estimasi Bayesian MAP pada
                  model 3-Parameter Logistic (3PL) dengan parameter simulasi konsisten (a, b, c)
                  sehingga bersifat estimasi latihan—<strong className="text-slate-300">bukan skor resmi UTBK-SNBT</strong>.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4-column summary KPI strip */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-xl border border-emerald-500/25 bg-[#0B1528] p-5">
            <div className="flex items-center gap-2 text-emerald-300 text-xs font-semibold uppercase tracking-wide">
              <CheckCircle2 className="w-4 h-4" />
              <span>Jawaban Benar</span>
            </div>
            <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-white">
              {result.correctCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">dari {result.totalQuestions} soal</p>
          </div>

          <div className="rounded-xl border border-rose-500/25 bg-[#0B1528] p-5">
            <div className="flex items-center gap-2 text-rose-300 text-xs font-semibold uppercase tracking-wide">
              <XCircle className="w-4 h-4" />
              <span>Jawaban Salah</span>
            </div>
            <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-white">
              {result.wrongCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">perlu evaluasi ulang</p>
          </div>

          <div className="rounded-xl border border-slate-700 bg-[#0B1528] p-5">
            <div className="flex items-center gap-2 text-slate-300 text-xs font-semibold uppercase tracking-wide">
              <Circle className="w-4 h-4" />
              <span>Soal Kosong</span>
            </div>
            <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-white">
              {result.unansweredCount}
            </p>
            <p className="text-xs text-slate-400 mt-1">tidak terjawab</p>
          </div>

          <div className="rounded-xl border border-sky-500/30 bg-[#0B1528] p-5">
            <div className="flex items-center gap-2 text-sky-300 text-xs font-semibold uppercase tracking-wide">
              <TrendingUp className="w-4 h-4" />
              <span>Ketepatan</span>
            </div>
            <p className="mt-2 text-3xl font-bold font-mono tabular-nums text-white">
              {result.accuracyPercent}%
            </p>
            <p className="text-xs text-slate-400 mt-1">rasio benar terhadap total</p>
          </div>
        </section>

        {/* Breakdown Grid: Groups & Recommendations */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Group breakdown */}
          <div className="rounded-2xl border border-slate-800 bg-[#0B1426] p-6 space-y-5">
            <h3 className="text-base font-bold text-white">Performa per Kelompok Stimulus</h3>
            <div className="space-y-4">
              {result.groupBreakdown.map((g) => (
                <div key={g.groupId} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="font-medium text-slate-200 truncate">
                      Grup {g.groupNumber}: {g.title}
                    </span>
                    <span className="font-mono tabular-nums text-sky-300 font-semibold shrink-0">
                      {g.correct}/{g.total} ({g.accuracy}%)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-300"
                      style={{ width: `${g.accuracy}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recommendations */}
          <div className="rounded-2xl border border-slate-800 bg-[#0B1426] p-6 space-y-4">
            <h3 className="text-base font-bold text-white">Rekomendasi Peningkatan Kemampuan</h3>
            <ul className="space-y-3 text-sm leading-relaxed text-slate-300">
              {result.recommendations.map((rec, i) => (
                <li key={i} className="pb-3 border-b border-slate-800/80 last:border-b-0 last:pb-0">
                  <span className="font-mono text-amber-300 font-semibold mr-2">0{i + 1}.</span>
                  {rec}
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Detailed Question Review Table */}
        <section className="rounded-2xl border border-slate-800 bg-[#0B1426] overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-white">Tinjauan Jawaban Lengkap (Nomor 1–20)</h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Klik tombol &ldquo;Bahas&rdquo; pada setiap nomor untuk langsung membuka pembahasan formal dan cara gacor.
              </p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-slate-900/80 border-b border-slate-800 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <th className="py-3 px-4">No</th>
                  <th className="py-3 px-4">Kompetensi</th>
                  <th className="py-3 px-4">Kesulitan</th>
                  <th className="py-3 px-4">Jawabanmu</th>
                  <th className="py-3 px-4">Kunci</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70 tabular-nums">
                {questions.map((q) => {
                  const picked = answers[q.id];
                  const correct = picked === q.correctAnswer;
                  return (
                    <tr key={q.id} className="hover:bg-slate-900/50 transition-colors">
                      <td className="py-3 px-4 font-mono font-semibold text-white">{q.id}</td>
                      <td className="py-3 px-4 text-slate-200">{q.competency}</td>
                      <td className="py-3 px-4 text-slate-400">{q.difficultyLabel}</td>
                      <td className="py-3 px-4 font-mono font-semibold text-slate-200">
                        {picked ?? '—'}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-emerald-300">
                        {q.correctAnswer}
                      </td>
                      <td className="py-3 px-4">
                        {!picked ? (
                          <span className="text-slate-400 font-medium">Kosong</span>
                        ) : correct ? (
                          <span className="text-emerald-300 font-semibold">Benar</span>
                        ) : (
                          <span className="text-rose-300 font-semibold">Salah</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-right">
                        <button
                          type="button"
                          onClick={() => onOpenQuestionReview(q.id)}
                          className="px-3 py-1.5 rounded-lg border border-sky-400/40 bg-sky-500/10 text-sky-200 text-xs font-semibold hover:bg-sky-500/25 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Bahas
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer className="w-full border-t border-slate-800/80 bg-[#050A14]/90 mt-6">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="text-slate-300 italic text-center sm:text-left">“{RESULTS_MOTIVATION}”</p>
          <span className="text-slate-500 whitespace-nowrap shrink-0">Hasil Evaluasi · Mister Jonas 2</span>
        </div>
      </footer>
    </div>
  );
}
