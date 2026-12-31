import { useState } from 'react';
import {
  Award,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  Home,
  Maximize2,
  Minimize2,
  RotateCcw,
  Type,
} from 'lucide-react';
import { QUESTIONS, STIMULUS_GROUPS, getGroupForQuestion } from '../data/questions';
import { OptionKey, QuestionItem, StimulusGroup } from '../types/quiz';
import { NarratorStatus, SpeechLang } from '../utils/narrator';
import { NarratorBar } from './NarratorBar';
import { StimulusPanel } from './StimulusPanel';

interface PracticeWorkspaceProps {
  currentQuestionId: number;
  answers: Record<number, OptionKey>;
  flagged: number[];
  elapsedSeconds: number;
  ifpLargeMode: boolean;
  isFullscreen: boolean;
  narratorSupported: boolean;
  narratorStatus: NarratorStatus;
  activeSegmentLabel: string | null;
  activeSegmentLang: SpeechLang | null;
  onGoCover: () => void;
  onSelectQuestion: (id: number) => void;
  onSelectAnswer: (questionId: number, option: OptionKey) => void;
  onToggleFlag: (questionId: number) => void;
  onOpenExplanation: (question: QuestionItem) => void;
  onSubmitTryOut: () => void;
  onOpenReset: () => void;
  onToggleIfpMode: () => void;
  onToggleFullscreen: () => void;
  onNarrateStimulus: (group: StimulusGroup) => void;
  onNarrateQuestion: (question: QuestionItem) => void;
  onPauseNarrator: () => void;
  onResumeNarrator: () => void;
  onStopNarrator: () => void;
}

const RECOMMENDED_SECONDS = 20 * 60;

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function PracticeWorkspace({
  currentQuestionId,
  answers,
  flagged,
  elapsedSeconds,
  ifpLargeMode,
  isFullscreen,
  narratorSupported,
  narratorStatus,
  activeSegmentLabel,
  activeSegmentLang,
  onGoCover,
  onSelectQuestion,
  onSelectAnswer,
  onToggleFlag,
  onOpenExplanation,
  onSubmitTryOut,
  onOpenReset,
  onToggleIfpMode,
  onToggleFullscreen,
  onNarrateStimulus,
  onNarrateQuestion,
  onPauseNarrator,
  onResumeNarrator,
  onStopNarrator,
}: PracticeWorkspaceProps) {
  const [mobilePane, setMobilePane] = useState<'stimulus' | 'question'>('question');

  const question = QUESTIONS.find((q) => q.id === currentQuestionId) ?? QUESTIONS[0];
  const group = getGroupForQuestion(question.id);
  const selectedOption = answers[question.id];
  const isFlagged = flagged.includes(question.id);
  const answeredCount = Object.keys(answers).length;
  const remainingSeconds = Math.max(0, RECOMMENDED_SECONDS - elapsedSeconds);
  const isOvertime = elapsedSeconds >= RECOMMENDED_SECONDS;
  const progressPercent = Math.round((answeredCount / QUESTIONS.length) * 100);

  const handleStep = (delta: number) => {
    const nextId = Math.max(1, Math.min(QUESTIONS.length, currentQuestionId + delta));
    onSelectQuestion(nextId);
  };

  return (
    <div className="academic-grid-bg min-h-screen lg:h-screen flex flex-col bg-[#060C18] text-slate-100 lg:overflow-hidden">
      {/* Slim Workspace Header */}
      <header className="sticky top-0 z-30 shrink-0 border-b border-slate-800/90 bg-[#070E1D]/95 backdrop-blur-md">
        <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-6 h-15 flex items-center justify-between gap-3">
          {/* Left: Home & App Name */}
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onGoCover}
              aria-label="Kembali ke halaman sampul"
              className="p-2 rounded-lg border border-slate-700/70 bg-slate-900/70 text-slate-300 hover:text-white hover:border-sky-400/60 transition-colors cursor-pointer shrink-0"
            >
              <Home className="w-4 h-4" />
            </button>
            <div className="min-w-0 leading-tight">
              <p className="text-xs sm:text-sm font-bold text-white whitespace-nowrap truncate">
                <span className="hidden sm:inline">GACOR </span>MISTER JONAS 2
              </p>
              <p className="text-[11px] text-slate-400 truncate hidden sm:block">
                Soal {question.id}/{QUESTIONS.length} · Grup {group.groupNumber} · {answeredCount}/{QUESTIONS.length} Dijawab ({progressPercent}%)
              </p>
            </div>
          </div>

          {/* Right: Compact Utility Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <div
              title="Sisa waktu rekomendasi 20 menit"
              className={`hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-mono tabular-nums ${
                isOvertime
                  ? 'border-amber-500/40 bg-amber-500/10 text-amber-200'
                  : 'border-slate-700/80 bg-slate-900/70 text-slate-200'
              }`}
            >
              <Clock className="w-3.5 h-3.5 shrink-0" />
              <span>{isOvertime ? `+${formatTimer(elapsedSeconds - RECOMMENDED_SECONDS)}` : formatTimer(remainingSeconds)}</span>
            </div>

            <button
              type="button"
              onClick={onToggleIfpMode}
              aria-label={ifpLargeMode ? 'Kembali ke ukuran teks standar' : 'Aktifkan mode teks besar untuk IFP'}
              title="Toggle ukuran teks besar untuk layar IFP 75 inci"
              className={`hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                ifpLargeMode
                  ? 'border-amber-400/60 bg-amber-500/15 text-amber-200'
                  : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:text-white hover:border-sky-400/50'
              }`}
            >
              <Type className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{ifpLargeMode ? 'IFP Besar' : 'Teks IFP'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleFullscreen}
              aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
              title="Fullscreen"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-700/80 bg-slate-900/70 text-xs font-medium text-slate-300 hover:text-white hover:border-sky-400/50 transition-colors cursor-pointer whitespace-nowrap"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span className="hidden xl:inline">{isFullscreen ? 'Keluar' : 'Fullscreen'}</span>
            </button>

            <button
              type="button"
              onClick={onOpenReset}
              aria-label="Reset seluruh progres latihan"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-rose-500/35 bg-rose-500/10 text-xs font-semibold text-rose-200 hover:bg-rose-500/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Reset</span>
            </button>

            <button
              type="button"
              onClick={onSubmitTryOut}
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 text-xs font-bold hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <Award className="w-3.5 h-3.5" />
              <span>Selesai &amp; Skor</span>
            </button>
          </div>
        </div>

        {/* Hairline Progress Bar */}
        <div className="h-[2px] w-full bg-slate-800/80">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-cyan-400 to-amber-400 transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </header>

      {/* Mobile/Tablet Pane Switcher (< lg) */}
      <div className="lg:hidden px-3 pt-3 shrink-0">
        <div
          role="tablist"
          aria-label="Pilih tampilan stimulus atau pertanyaan"
          className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-slate-900 border border-slate-800"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'stimulus'}
            onClick={() => setMobilePane('stimulus')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mobilePane === 'stimulus'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                : 'text-slate-400 border border-transparent'
            }`}
          >
            Stimulus (G{group.groupNumber})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mobilePane === 'question'}
            onClick={() => setMobilePane('question')}
            className={`py-2 px-3 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              mobilePane === 'question'
                ? 'bg-sky-500/20 text-sky-200 border border-sky-400/40'
                : 'text-slate-400 border border-transparent'
            }`}
          >
            Soal No. {question.id}
          </button>
        </div>
      </div>

      {/* Main Split Workspace (Desktop & IFP Landscape) */}
      <main className="flex-1 min-h-0 w-full max-w-[1680px] mx-auto px-3 sm:px-6 py-4 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Left Pane: Shared Stimulus (Stays Pinned for All Questions in Group) */}
        <div
          className={`lg:col-span-6 xl:col-span-6 min-h-0 ${
            mobilePane === 'stimulus' ? 'block' : 'hidden lg:block'
          }`}
        >
          <StimulusPanel
            group={group}
            currentQuestionId={question.id}
            ifpLargeMode={ifpLargeMode}
            onNarrateStimulus={() => onNarrateStimulus(group)}
          />
        </div>

        {/* Right Pane: Animated Light-Wave Question Box */}
        <div
          className={`lg:col-span-6 xl:col-span-6 min-h-0 flex flex-col ${
            mobilePane === 'question' ? 'flex' : 'hidden lg:flex'
          }`}
        >
          <div className="wave-card-frame flex-1 min-h-0 flex flex-col shadow-[0_18px_50px_rgba(2,6,23,0.75)]">
            <div className="wave-card-inner flex-1 min-h-0 flex flex-col overflow-hidden">
              {/* Question Top Metadata Strip */}
              <div className="px-5 sm:px-6 py-4 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-2 shrink-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm">
                  <span className="font-mono font-bold text-sky-300 tabular-nums">
                    NOMOR {question.id}
                  </span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="font-medium text-slate-300">{question.competency}</span>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-amber-300/90">{question.difficultyLabel}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleFlag(question.id)}
                  aria-pressed={isFlagged}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    isFlagged
                      ? 'border-amber-400/70 bg-amber-500/20 text-amber-200'
                      : 'border-slate-700/80 bg-slate-900/70 text-slate-300 hover:border-amber-400/50 hover:text-amber-200'
                  }`}
                >
                  <Flag className={`w-3.5 h-3.5 ${isFlagged ? 'fill-amber-300 text-amber-300' : ''}`} />
                  <span>{isFlagged ? 'Ditandai' : 'Tandai Soal'}</span>
                </button>
              </div>

              {/* Scrollable Prompt + Options */}
              <div className="reading-scroll flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
                <p
                  className={`font-semibold text-white leading-relaxed ${
                    ifpLargeMode ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                  }`}
                >
                  {question.prompt}
                </p>

                {/* Options List */}
                <div
                  role="radiogroup"
                  aria-label={`Pilihan jawaban untuk soal nomor ${question.id}`}
                  className="space-y-3"
                >
                  {question.options.map((opt) => {
                    const isSelected = selectedOption === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => onSelectAnswer(question.id, opt.key)}
                        className={`w-full text-left flex items-start gap-3.5 rounded-xl border p-3.5 sm:p-4 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400 ${
                          isSelected
                            ? 'border-sky-400 bg-sky-500/18 shadow-[0_0_20px_rgba(56,189,248,0.18)]'
                            : 'border-slate-700/75 bg-slate-900/55 hover:border-sky-400/50 hover:bg-slate-800/75'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-lg flex items-center justify-center font-mono text-sm font-bold shrink-0 transition-colors ${
                            isSelected
                              ? 'bg-sky-400 text-slate-950'
                              : 'bg-slate-800 text-slate-300 border border-slate-700'
                          }`}
                        >
                          {opt.key}
                        </span>
                        <span
                          className={`flex-1 leading-relaxed pt-0.5 ${
                            ifpLargeMode ? 'text-lg sm:text-xl' : 'text-sm sm:text-[15.5px]'
                          } ${isSelected ? 'text-white font-medium' : 'text-slate-200'}`}
                        >
                          {opt.text}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* English Narrator Control Bar */}
                <NarratorBar
                  supported={narratorSupported}
                  status={narratorStatus}
                  activeLabel={activeSegmentLabel}
                  activeLang={activeSegmentLang}
                  playLabel="Putar Narator Soal (EN)"
                  onPlay={() => onNarrateQuestion(question)}
                  onPause={onPauseNarrator}
                  onResume={onResumeNarrator}
                  onStop={onStopNarrator}
                />
              </div>

              {/* Action & Stepper Footer Inside Question Card */}
              <div className="px-5 sm:px-6 py-3.5 border-t border-slate-800/90 bg-[#081020]/90 flex flex-wrap items-center justify-between gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => onOpenExplanation(question)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-amber-400/50 bg-amber-500/12 text-amber-200 text-xs sm:text-sm font-bold hover:bg-amber-500/22 hover:text-amber-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <BookOpen className="w-4 h-4" />
                  <span>BUKA PEMBAHASAN</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    disabled={currentQuestionId <= 1}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-slate-900/80 text-xs sm:text-sm font-semibold text-slate-200 hover:border-sky-400/60 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Sebelumnya</span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      currentQuestionId === QUESTIONS.length ? onSubmitTryOut() : handleStep(1)
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 text-white text-xs sm:text-sm font-bold hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
                  >
                    <span>
                      {currentQuestionId === QUESTIONS.length ? 'Lihat Skor IRT' : 'Berikutnya'}
                    </span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Docked Grouped Question Navigator + Unique Motivational Footer */}
      <footer className="shrink-0 border-t border-slate-800/90 bg-[#050B16]/95">
        <div className="w-full max-w-[1680px] mx-auto px-3 sm:px-6 py-2.5 space-y-2">
          {/* Grouped Navigator Strip (1–20) */}
          <div className="flex items-center gap-2 overflow-x-auto pb-0.5 reading-scroll" aria-label="Navigasi nomor soal 1 sampai 20">
            {STIMULUS_GROUPS.map((g, gIdx) => (
              <div key={g.id} className="flex items-center gap-1.5 shrink-0">
                {gIdx > 0 && <span className="h-5 w-px bg-slate-700/80 mx-1" aria-hidden="true" />}
                <span className="text-[10px] font-semibold tracking-wider text-slate-500 uppercase mr-0.5 whitespace-nowrap">
                  G{g.groupNumber}
                </span>
                {g.questionNumbers.map((num) => {
                  const isActive = num === currentQuestionId;
                  const isAnswered = Boolean(answers[num]);
                  const isNumFlagged = flagged.includes(num);
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectQuestion(num)}
                      aria-label={`Soal ${num}${isAnswered ? ', sudah dijawab' : ', belum dijawab'}${
                        isNumFlagged ? ', ditandai' : ''
                      }`}
                      aria-current={isActive ? 'step' : undefined}
                      className={`relative w-8 h-8 rounded-lg font-mono text-xs font-bold tabular-nums transition-all cursor-pointer shrink-0 flex items-center justify-center ${
                        isActive
                          ? 'bg-sky-400 text-slate-950 ring-2 ring-sky-200/70'
                          : isNumFlagged
                          ? 'bg-amber-500/25 border border-amber-400 text-amber-200 hover:bg-amber-500/35'
                          : isAnswered
                          ? 'bg-emerald-500/20 border border-emerald-400/60 text-emerald-200 hover:bg-emerald-500/30'
                          : 'bg-slate-900 border border-slate-700/80 text-slate-400 hover:border-slate-500 hover:text-slate-200'
                      }`}
                    >
                      {num}
                      {isNumFlagged && !isActive && (
                        <span
                          className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-amber-400"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Unique Motivation Line for Every Single Slide */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-xs border-t border-slate-800/70 pt-2">
            <p className="text-sky-200/90 italic truncate" title={question.motivation}>
              “{question.motivation}”
            </p>
            <div className="flex items-center gap-3 text-[11px] text-slate-500 whitespace-nowrap shrink-0">
              <span>Slide {question.id}/20</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">Hijau: Dijawab · Kuning: Ditandai</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
