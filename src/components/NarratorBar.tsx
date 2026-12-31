import { Pause, Play, Square, Volume2 } from 'lucide-react';
import { NarratorStatus, SpeechLang } from '../utils/narrator';

interface NarratorBarProps {
  supported: boolean;
  status: NarratorStatus;
  activeLabel: string | null;
  activeLang: SpeechLang | null;
  playLabel: string;
  onPlay: () => void;
  onPause: () => void;
  onResume: () => void;
  onStop: () => void;
  compact?: boolean;
}

export function NarratorBar({
  supported,
  status,
  activeLabel,
  activeLang,
  playLabel,
  onPlay,
  onPause,
  onResume,
  onStop,
  compact = false,
}: NarratorBarProps) {
  if (!supported) {
    return (
      <p className="text-xs text-slate-400">
        Narator suara (Web Speech API) tidak tersedia pada browser ini.
      </p>
    );
  }

  return (
    <div
      className={`flex flex-wrap items-center gap-2 ${
        compact ? '' : 'rounded-xl border border-slate-700/70 bg-slate-900/60 px-3 py-2'
      }`}
    >
      <div className="flex items-center gap-1.5 mr-1 text-xs font-medium text-sky-300 whitespace-nowrap">
        <Volume2 className="w-4 h-4 shrink-0" />
        <span className="hidden sm:inline">Narator</span>
      </div>

      {status === 'idle' && (
        <button
          type="button"
          onClick={onPlay}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 border border-sky-400/40 text-sky-200 text-xs font-semibold hover:bg-sky-500/25 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400"
        >
          <Play className="w-3.5 h-3.5" />
          <span>{playLabel}</span>
        </button>
      )}

      {status === 'playing' && (
        <button
          type="button"
          onClick={onPause}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-400/45 text-amber-200 text-xs font-semibold hover:bg-amber-500/25 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-amber-400"
        >
          <Pause className="w-3.5 h-3.5" />
          <span>Pause</span>
        </button>
      )}

      {status === 'paused' && (
        <button
          type="button"
          onClick={onResume}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/15 border border-emerald-400/45 text-emerald-200 text-xs font-semibold hover:bg-emerald-500/25 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-emerald-400"
        >
          <Play className="w-3.5 h-3.5" />
          <span>Lanjutkan</span>
        </button>
      )}

      {status !== 'idle' && (
        <button
          type="button"
          onClick={onStop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/15 border border-rose-400/40 text-rose-200 text-xs font-semibold hover:bg-rose-500/25 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-rose-400"
        >
          <Square className="w-3.5 h-3.5" />
          <span>Stop</span>
        </button>
      )}

      {status !== 'idle' && activeLabel && (
        <span className="text-xs text-slate-300 ml-1 truncate max-w-[200px]">
          {status === 'paused' ? 'Dijeda:' : 'Membaca:'} {activeLabel}{' '}
          {activeLang ? `(${activeLang === 'en' ? 'EN' : 'ID'})` : ''}
        </span>
      )}
    </div>
  );
}
