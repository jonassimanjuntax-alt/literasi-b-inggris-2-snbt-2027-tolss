import { AlertTriangle, X } from 'lucide-react';

interface ResetConfirmModalProps {
  open: boolean;
  answeredCount: number;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetConfirmModal({
  open,
  answeredCount,
  onCancel,
  onConfirm,
}: ResetConfirmModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
      onClick={onCancel}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-rose-500/35 bg-[#0C1628] shadow-[0_24px_80px_rgba(0,0,0,0.85)] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-rose-300">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <h2 id="reset-dialog-title" className="text-base font-bold text-white">
              Konfirmasi Reset Progres
            </h2>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Tutup dialog konfirmasi"
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-3 text-sm text-slate-300 leading-relaxed">
          <p>
            Seluruh jawaban tersimpan (<strong className="text-white tabular-nums">{answeredCount}</strong> soal dijawab),
            tanda tinjau ulang, waktu latihan, dan status hasil Anda akan{' '}
            <strong className="text-rose-300">dihapus secara permanen</strong> dari perangkat ini.
          </p>
          <p className="text-xs text-slate-400">
            Setelah dikonfirmasi, latihan akan dikembalikan ke kondisi awal (nomor 1).
          </p>
        </div>

        <div className="px-6 py-4 bg-slate-950/60 border-t border-slate-800 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2.5 rounded-lg border border-slate-700 text-sm font-medium text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-5 py-2.5 rounded-lg bg-rose-600 text-sm font-semibold text-white hover:bg-rose-500 transition-colors cursor-pointer"
          >
            Ya, Hapus Semua Progres
          </button>
        </div>
      </div>
    </div>
  );
}
