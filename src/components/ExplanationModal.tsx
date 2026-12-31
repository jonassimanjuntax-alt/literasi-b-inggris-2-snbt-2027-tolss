import { useEffect } from 'react';
import { BookCheck, CheckCircle2, Lightbulb, X, XCircle, Zap } from 'lucide-react';
import { OptionKey, QuestionItem } from '../types/quiz';
import { NarratorStatus, SpeechLang } from '../utils/narrator';
import { NarratorBar } from './NarratorBar';

interface ExplanationModalProps {
  question: QuestionItem | null;
  selectedOption?: OptionKey;
  narratorSupported: boolean;
  narratorStatus: NarratorStatus;
  activeSegmentLabel: string | null;
  activeSegmentLang: SpeechLang | null;
  onClose: () => void;
  onNarrateExplanation: (question: QuestionItem) => void;
  onPauseNarrator: () => void;
  onResumeNarrator: () => void;
  onStopNarrator: () => void;
}

export function ExplanationModal({
  question,
  selectedOption,
  narratorSupported,
  narratorStatus,
  activeSegmentLabel,
  activeSegmentLang,
  onClose,
  onNarrateExplanation,
  onPauseNarrator,
  onResumeNarrator,
  onStopNarrator,
}: ExplanationModalProps) {
  useEffect(() => {
    if (!question) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [question, onClose]);

  if (!question) return null;

  const isCorrect = selectedOption === question.correctAnswer;
  const correctOpt = question.options.find((o) => o.key === question.correctAnswer);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-2xl border border-sky-400/35 bg-[#0A1324] shadow-[0_28px_90px_rgba(0,0,0,0.9)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-slate-800 bg-[#0D182D] flex items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-amber-300">
              Pembahasan Soal Nomor {question.id} · {question.competency}
            </p>
            <h2 id="explanation-modal-title" className="text-lg sm:text-xl font-bold text-white mt-0.5">
              Kunci Jawaban &amp; Analisis Dua Pendekatan
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal pembahasan"
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="reading-scroll flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
          {/* Answer Key Summary */}
          <div className="rounded-xl border border-emerald-400/35 bg-emerald-950/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 shrink-0" />
              <div>
                <p className="text-xs font-semibold tracking-wide uppercase text-emerald-300">
                  Kunci Jawaban Benar
                </p>
                <p className="text-base sm:text-lg font-bold text-white mt-0.5">
                  {question.correctAnswer}. {correctOpt?.text}
                </p>
              </div>
            </div>
            <div className="text-xs sm:text-sm shrink-0">
              {selectedOption ? (
                <span
                  className={`inline-flex items-center gap-1.5 font-semibold ${
                    isCorrect ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {isCorrect ? (
                    <>
                      <CheckCircle2 className="w-4 h-4" /> Jawabanmu Benar ({selectedOption})
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4" /> Jawabanmu: {selectedOption}
                    </>
                  )}
                </span>
              ) : (
                <span className="text-slate-400">Belum kamu jawab</span>
              )}
            </div>
          </div>

          {/* Indonesian Narrator Control for Explanation */}
          <NarratorBar
            supported={narratorSupported}
            status={narratorStatus}
            activeLabel={activeSegmentLabel}
            activeLang={activeSegmentLang}
            playLabel="Putar Narator Pembahasan (ID)"
            onPlay={() => onNarrateExplanation(question)}
            onPause={onPauseNarrator}
            onResume={onResumeNarrator}
            onStop={onStopNarrator}
          />

          {/* 1. Pembahasan Formal */}
          <section className="rounded-xl border border-slate-700/75 bg-[#0D172B]/80 p-5">
            <div className="flex items-center gap-2 text-sky-300 mb-2.5">
              <BookCheck className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-bold tracking-wide uppercase">
                1. Pembahasan Formal
              </h3>
            </div>
            <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-200">
              {question.explanation.formal}
            </p>
          </section>

          {/* 2. Pembahasan Cepat / Cara Gacor */}
          <section className="rounded-xl border border-amber-400/30 bg-amber-950/15 p-5">
            <div className="flex items-center gap-2 text-amber-300 mb-2.5">
              <Zap className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-bold tracking-wide uppercase">
                2. Pembahasan Cepat / Cara Gacor
              </h3>
            </div>
            <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-200">
              {question.explanation.fastStrategy}
            </p>
          </section>

          {/* 3. Tips SNBT */}
          <section className="rounded-xl border border-indigo-400/30 bg-indigo-950/20 p-5">
            <div className="flex items-center gap-2 text-indigo-300 mb-2.5">
              <Lightbulb className="w-4 h-4 shrink-0" />
              <h3 className="text-sm font-bold tracking-wide uppercase">
                Tips SNBT 2027
              </h3>
            </div>
            <p className="text-sm sm:text-[15.5px] leading-relaxed text-slate-200">
              {question.explanation.snbtTip}
            </p>
          </section>

          {/* Subtle IRT Metadata */}
          <p className="text-xs text-slate-400 tabular-nums pt-1">
            Tingkat Kesulitan: <span className="text-slate-200">{question.difficultyLabel}</span>
            {' · '}Parameter Simulasi 3PL: a={question.irt.a.toFixed(2)}, b=
            {question.irt.b.toFixed(2)}, c={question.irt.c.toFixed(2)}
          </p>
        </div>

        {/* Footer */}
        <div className="px-5 sm:px-6 py-3.5 border-t border-slate-800 bg-slate-950/70 flex items-center justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-sky-500 text-slate-950 text-sm font-bold hover:bg-sky-400 transition-colors cursor-pointer"
          >
            Tutup Pembahasan
          </button>
        </div>
      </div>
    </div>
  );
}
