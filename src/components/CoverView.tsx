import { useState } from 'react';
import { ArrowRight, BookOpen, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { COVER_MOTIVATION } from '../data/questions';

interface CoverViewProps {
  answeredCount: number;
  totalQuestions: number;
  submitted: boolean;
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
  onStart: () => void;
  onViewResults: () => void;
  onOpenReset: () => void;
}

export function CoverView({
  answeredCount,
  totalQuestions,
  submitted,
  isFullscreen,
  onToggleFullscreen,
  onStart,
  onViewResults,
  onOpenReset,
}: CoverViewProps) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="academic-grid-bg min-h-screen flex flex-col justify-between bg-[#060C18] text-slate-100">
      {/* Slim 3-zone top bar */}
      <header className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 py-5 flex items-center justify-between gap-6">
        <span className="text-sm font-semibold tracking-wider text-sky-300 whitespace-nowrap shrink-0">
          UTBK-SNBT 2027
        </span>
        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-slate-300">
          <span className="whitespace-nowrap shrink-0">20 Soal Orisinal</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">3 Kelompok Stimulus</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Estimasi IRT 200–800</span>
          <span className="text-slate-600" aria-hidden="true">·</span>
          <span className="whitespace-nowrap shrink-0">Narator Bilingual</span>
        </nav>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleFullscreen}
            aria-label={isFullscreen ? 'Keluar dari layar penuh' : 'Aktifkan layar penuh'}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-700/80 bg-slate-900/70 text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-400"
          >
            {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            <span>{isFullscreen ? 'Keluar Fullscreen' : 'Fullscreen'}</span>
          </button>
        </div>
      </header>

      {/* Main hero split */}
      <main className="w-full max-w-[1380px] mx-auto px-5 sm:px-8 py-6 lg:py-10 flex-1 flex items-center">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left column: Typography & Primary Action */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold tracking-[0.18em] uppercase text-amber-400 mb-4">
              Preparation for UTBK-SNBT 2027
            </p>

            <h1
              className="text-3xl sm:text-5xl xl:text-[3.4rem] font-extrabold tracking-tight leading-[1.08] text-white"
              style={{ textWrap: 'balance' }}
            >
              LITERASI DALAM BAHASA INGGRIS
              <span className="block mt-2 bg-gradient-to-r from-sky-300 via-cyan-200 to-amber-300 bg-clip-text text-transparent">
                GACOR MISTER JONAS 2
              </span>
            </h1>

            <p className="mt-4 text-sm sm:text-base font-medium tracking-[0.12em] uppercase text-slate-300">
              English Literacy Practice &amp; Try Out
            </p>

            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-slate-300/95">
              Latihan terstruktur dengan bentuk stimulus setara naskah SNBT: satu utas forum diskusi
              berbentuk tabel dan dua pasang bacaan akademis. Lengkap dengan pembahasan formal,
              cara gacor, narator dwi-bahasa, penyimpanan otomatis, serta estimasi skor IRT
              200–800.
            </p>

            {/* Primary CTA block */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStart}
                className="group inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-500 text-white font-bold text-base sm:text-lg tracking-wide shadow-[0_0_28px_rgba(56,189,248,0.35)] hover:shadow-[0_0_40px_rgba(56,189,248,0.55)] hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
              >
                <span>
                  {submitted
                    ? 'TINJAU SOAL'
                    : answeredCount > 0
                    ? 'LANJUTKAN LATIHAN'
                    : 'MULAI LATIHAN'}
                </span>
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>

              {submitted && (
                <button
                  type="button"
                  onClick={onViewResults}
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl border border-amber-400/50 bg-amber-500/10 text-amber-200 font-semibold text-sm sm:text-base hover:bg-amber-500/20 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400"
                >
                  <span>Lihat Skor IRT</span>
                </button>
              )}

              {answeredCount > 0 && (
                <button
                  type="button"
                  onClick={onOpenReset}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-lg text-sm font-medium text-slate-400 hover:text-rose-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Reset Progres</span>
                </button>
              )}
            </div>

            {/* Clean unboxed summary metadata */}
            <div className="mt-8 pt-6 border-t border-slate-800/90 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-300 tabular-nums">
              <span>
                <strong className="text-white font-semibold">20</strong> nomor pilihan ganda (A–E)
              </span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span>
                <strong className="text-white font-semibold">20 menit</strong> waktu rekomendasi
              </span>
              {answeredCount > 0 && (
                <>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-sky-300 font-medium">
                    Progres tersimpan: {answeredCount}/{totalQuestions} dijawab
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Right column: Bespoke Illustration in Animated Gold/Electric Frame */}
          <div className="lg:col-span-5 flex items-center">
            <div className="wave-gold-frame w-full shadow-[0_24px_70px_rgba(2,6,23,0.75)]">
              <div className="relative overflow-hidden rounded-[calc(1.25rem-1.5px)] bg-[#081020] aspect-[4/3] lg:h-full lg:min-h-[380px]">
                {!imgFailed ? (
                  <img
                    src="/src/assets/images/cover_literacy_hero_1798680012679.jpg"
                    alt="Ilustrasi buku terbuka futuristik bercahaya biru elektrik dan emas melambangkan literasi Bahasa Inggris dan pengetahuan global"
                    referrerPolicy="no-referrer"
                    onError={() => setImgFailed(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#0B1730] via-[#0F2142] to-[#081020]">
                    <BookOpen className="w-16 h-16 text-sky-400 mb-4" />
                    <p className="text-lg font-semibold text-white">English Literacy &amp; Reasoning</p>
                    <p className="text-sm text-slate-400 mt-1">UTBK-SNBT 2027 Preparation</p>
                  </div>
                )}
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060C18]/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-slate-200/90">
                  <span className="font-medium tracking-wide">Skala Estimasi 3PL IRT</span>
                  <span className="font-mono tabular-nums text-amber-300 font-semibold">200 – 800</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Consistent footer with unique motivational sentence */}
      <footer className="w-full border-t border-slate-800/80 bg-[#050A14]/80">
        <div className="max-w-[1380px] mx-auto px-5 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
          <p className="text-slate-300 italic text-center sm:text-left">
            “{COVER_MOTIVATION}”
          </p>
          <span className="text-slate-500 whitespace-nowrap shrink-0">
            Slide Sampul · Mister Jonas 2
          </span>
        </div>
      </footer>
    </div>
  );
}
