import { useEffect, useState } from 'react';
import { Volume2 } from 'lucide-react';
import { StimulusGroup } from '../types/quiz';

interface StimulusPanelProps {
  group: StimulusGroup;
  currentQuestionId: number;
  ifpLargeMode: boolean;
  onNarrateStimulus: () => void;
}

/**
 * Render exact inline emphasis required by reading comprehension items
 * (e.g., italicized target pronoun "They", target title "An American in Paris",
 * vocabulary target "temperance" / "budget-friendly").
 */
function renderFormattedParagraph(
  text: string,
  groupId: string,
  passageLabel: string,
  paragraphIndex: number,
  currentQuestionId: number
) {
  let parts: (string | { text: string; kind: 'italic' | 'highlight' | 'quote' })[] = [text];

  const applyMarker = (
    needle: string,
    kind: 'italic' | 'highlight' | 'quote',
    onlyIf?: boolean
  ) => {
    if (onlyIf === false) return;
    const next: typeof parts = [];
    for (const part of parts) {
      if (typeof part !== 'string') {
        next.push(part);
        continue;
      }
      const idx = part.indexOf(needle);
      if (idx === -1) {
        next.push(part);
      } else {
        if (idx > 0) next.push(part.slice(0, idx));
        next.push({ text: needle, kind });
        if (idx + needle.length < part.length) next.push(part.slice(idx + needle.length));
      }
    }
    parts = next;
  };

  if (groupId === 'group-2' && passageLabel === 'Text 2' && paragraphIndex === 0) {
    applyMarker('They', 'italic');
  }
  if (groupId === 'group-2' && passageLabel === 'Text 2' && paragraphIndex === 1) {
    applyMarker('An American in Paris', 'italic');
  }
  if (groupId === 'group-3' && passageLabel === 'Text 1' && paragraphIndex === 1) {
    applyMarker('budget-friendly', currentQuestionId === 13 ? 'highlight' : 'italic');
  }
  if (groupId === 'group-3' && passageLabel === 'Text 2' && paragraphIndex === 1) {
    applyMarker(
      'Nonetheless, with countless learning apps crowding students’ screens, sustaining genuine curiosity is the key.',
      currentQuestionId === 19 ? 'highlight' : 'quote'
    );
  }

  return parts.map((segment, i) => {
    if (typeof segment === 'string') return <span key={i}>{segment}</span>;
    if (segment.kind === 'highlight') {
      return (
        <mark
          key={i}
          className="rounded px-1 py-0.5 bg-amber-400/20 text-amber-200 underline decoration-amber-400/70 underline-offset-4 font-medium"
        >
          {segment.text}
        </mark>
      );
    }
    if (segment.kind === 'italic') {
      return (
        <em key={i} className="italic text-sky-200 font-medium">
          {segment.text}
        </em>
      );
    }
    return <span key={i}>{segment.text}</span>;
  });
}

function renderForumBody(body: string, highlightedWord: string | undefined, highlightActive: boolean) {
  if (!highlightedWord) return body;
  const idx = body.indexOf(highlightedWord);
  if (idx === -1) return body;
  return (
    <>
      {body.slice(0, idx)}
      {highlightActive ? (
        <mark className="rounded px-1 py-0.5 bg-amber-400/20 text-amber-200 underline decoration-amber-400/70 underline-offset-4 font-semibold">
          {highlightedWord}
        </mark>
      ) : (
        <span className="font-semibold text-sky-200">{highlightedWord}</span>
      )}
      {body.slice(idx + highlightedWord.length)}
    </>
  );
}

export function StimulusPanel({
  group,
  currentQuestionId,
  ifpLargeMode,
  onNarrateStimulus,
}: StimulusPanelProps) {
  const [passageTab, setPassageTab] = useState<'all' | 'Text 1' | 'Text 2'>('all');

  useEffect(() => {
    setPassageTab('all');
  }, [group.id]);

  const bodySizeClass = ifpLargeMode
    ? 'text-lg sm:text-[1.22rem] leading-[1.78]'
    : 'text-[15.5px] sm:text-base leading-[1.75]';

  const passagesToRender =
    group.type === 'paired-passages' && group.passages
      ? passageTab === 'all'
        ? group.passages
        : group.passages.filter((p) => p.label === passageTab)
      : [];

  return (
    <section
      aria-label={`Stimulus ${group.title}`}
      className="flex flex-col h-full rounded-2xl border border-slate-700/70 bg-[#0A1324]/95 shadow-[0_12px_40px_rgba(2,6,23,0.45)] overflow-hidden"
    >
      {/* Stimulus Header */}
      <div className="px-5 sm:px-6 py-4 border-b border-slate-800/90 flex flex-wrap items-center justify-between gap-3 bg-[#0D172B]/80">
        <div className="min-w-0">
          <p className="text-xs font-medium text-amber-300 tracking-wide">
            Kelompok {group.groupNumber} · Soal {group.questionNumbers[0]}–
            {group.questionNumbers[group.questionNumbers.length - 1]}
          </p>
          <h2 className="text-base sm:text-lg font-bold text-white truncate">
            {group.title}
          </h2>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {group.type === 'paired-passages' && (
            <div
              role="tablist"
              aria-label="Filter bacaan"
              className="flex items-center p-0.5 rounded-lg bg-slate-900/90 border border-slate-700/70"
            >
              {(['all', 'Text 1', 'Text 2'] as const).map((tab) => {
                const active = passageTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPassageTab(tab)}
                    className={`px-2.5 py-1 rounded-md text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-sky-500/20 text-sky-200 border border-sky-400/35'
                        : 'text-slate-400 hover:text-slate-200 border border-transparent'
                    }`}
                  >
                    {tab === 'all' ? 'Semua' : tab}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={onNarrateStimulus}
            aria-label="Bacakan stimulus dalam Bahasa Inggris"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-sky-400/35 bg-sky-500/10 text-sky-200 text-xs font-semibold hover:bg-sky-500/20 hover:text-white transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-sky-400"
          >
            <Volume2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Dengar Teks</span>
          </button>
        </div>
      </div>

      {/* Scrollable Stimulus Body */}
      <div className="reading-scroll flex-1 overflow-y-auto px-5 sm:px-6 py-5">
        {group.type === 'forum-table' && group.forumEntries && (
          <div>
            <p className="text-xs text-slate-400 mb-3">
              Bacalah utas diskusi forum daring berikut untuk menjawab soal nomor{' '}
              <span className="text-slate-200 font-medium">
                {group.questionNumbers[0]}–{group.questionNumbers[group.questionNumbers.length - 1]}
              </span>
              .
            </p>
            <div className="overflow-x-auto rounded-xl border border-slate-700/80">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="bg-slate-900/90 border-b border-slate-700/80 text-xs font-semibold tracking-wider text-slate-300 uppercase">
                    <th className="py-3 px-4 w-[180px] sm:w-[200px] border-r border-slate-700/70">
                      Penulis &amp; Tanggal
                    </th>
                    <th className="py-3 px-4">Isi Postingan Forum</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/90">
                  {group.forumEntries.map((entry) => {
                    const isOP = entry.role === 'op';
                    return (
                      <tr
                        key={entry.id}
                        className={
                          isOP
                            ? 'bg-sky-950/35'
                            : 'bg-[#0C1629]/60 hover:bg-[#101E36]/75 transition-colors'
                        }
                      >
                        <td className="py-4 px-4 align-top border-r border-slate-800/80">
                          <div className="font-semibold text-white text-sm sm:text-base">
                            {entry.author}
                            {isOP && (
                              <span className="block text-[11px] font-medium text-sky-300 mt-0.5">
                                Penanya Utama
                              </span>
                            )}
                          </div>
                          <div className="text-xs text-slate-400 mt-1 tabular-nums">
                            {entry.date}
                          </div>
                        </td>
                        <td
                          className={`py-4 px-4 align-top font-serif ${
                            isOP
                              ? 'text-sky-100 font-semibold text-base sm:text-lg leading-relaxed'
                              : `text-slate-200 ${bodySizeClass}`
                          }`}
                        >
                          {renderForumBody(
                            entry.body,
                            entry.highlightedWord,
                            currentQuestionId === 2
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {group.type === 'paired-passages' && (
          <div className="space-y-6">
            <p className="text-xs leading-relaxed text-slate-400">
              Bacalah dua bacaan akademis berikut untuk menjawab soal nomor{' '}
              <span className="text-slate-200 font-medium">
                {group.questionNumbers[0]}–{group.questionNumbers[group.questionNumbers.length - 1]}
              </span>
              . Angka di awal paragraf memudahkan rujukan soal.
            </p>
            {passagesToRender.map((passage) => (
              <article
                key={passage.label}
                className="pb-6 border-b border-slate-800/80 last:border-b-0 last:pb-0"
              >
                <h3 className="text-sm sm:text-base font-bold tracking-wide text-sky-300 mb-3.5">
                  {passage.label}
                </h3>
                <div className="space-y-4 font-serif text-slate-200">
                  {passage.paragraphs.map((para, pIdx) => (
                    <p key={pIdx} className={bodySizeClass}>
                      <span
                        className="inline-block mr-2.5 font-mono text-xs font-semibold text-slate-400 select-none tabular-nums"
                        aria-label={`Paragraf ${pIdx + 1}`}
                      >
                        [{pIdx + 1}]
                      </span>
                      {renderFormattedParagraph(
                        para,
                        group.id,
                        passage.label,
                        pIdx,
                        currentQuestionId
                      )}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
