import { useState } from 'react';
import type { SymptomModule } from '../types';
import { VERDICT_STYLES } from '../data/modules';

type Guess = 'true' | 'myth';

const CONFIDENCE: Record<SymptomModule['verdict'], { pct: number; color: string; note: string }> = {
  debunked: { pct: 92, color: 'bg-rose-500', note: 'Strong clinical consensus against this claim' },
  backed: { pct: 88, color: 'bg-emerald-500', note: 'Strongly supported by clinical evidence' },
  context: { pct: 62, color: 'bg-amber-500', note: 'Evidence is mixed — context decides' },
};

interface Props {
  module: SymptomModule;
  onResearch?: (q: string) => void;
  compact?: boolean;
}

/**
 * Interactive "What Do You Think? True or Myth?" reveal card.
 * The verdict + reality stay hidden until the user commits to a guess
 * (or chooses to reveal without guessing).
 */
export function MythBusterCard({ module: m, onResearch, compact = false }: Props) {
  const [guess, setGuess] = useState<Guess | null>(null);
  const [revealed, setRevealed] = useState(false);
  const v = VERDICT_STYLES[m.verdict];
  const conf = CONFIDENCE[m.verdict];

  const correctAnswer: Guess | 'depends' =
    m.verdict === 'debunked' ? 'myth' : m.verdict === 'backed' ? 'true' : 'depends';

  const feedback = !revealed
    ? null
    : guess === null
      ? 'No guess — here is the evidence.'
      : correctAnswer === 'depends'
        ? 'It depends — that is exactly why clinicians ask follow-up questions.'
        : guess === correctAnswer
          ? 'You called it. 👏'
          : 'Most people get this one wrong — that is why it spreads.';

  const choose = (g: Guess) => { setGuess(g); setRevealed(true); };

  const pubmedUrl = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(m.pubmedQuery)}`;
  const fdaUrl = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(`openfda.brand_name:"${m.drugQuery}"`)}&limit=5`;

  return (
    <section
      aria-label={`Myth Buster: ${m.title}`}
      className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
    >
      {/* Header strip */}
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-[#F8FAFC] px-4 py-2.5">
        <p className="font-mono text-[11px] font-bold tracking-widest text-teal-800">
          ⚡ MYTH BUSTER · {m.systemCategory.toUpperCase()}
        </p>
        <span className="rounded-full border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500">
          {m.bodyRegion}
        </span>
      </div>

      <div className="p-4 sm:p-5">
        <p className="text-[11px] font-bold tracking-wide text-rose-700">WHAT PEOPLE SAY</p>
        <blockquote className="mt-1.5 text-[15px] font-medium italic leading-relaxed text-slate-800 sm:text-base">
          “{m.myth}”
        </blockquote>
        <p className="mt-1 text-xs text-slate-500">{m.mythSourceNote}</p>

        {!revealed ? (
          <div className="animate-fade-up mt-4">
            <p className="text-sm font-extrabold text-slate-900">What Do You Think? True or Myth?</p>
            <div className="mt-2.5 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => choose('true')}
                className="rounded-xl border-2 border-emerald-600 bg-emerald-50 px-3 py-2.5 text-sm font-extrabold text-emerald-800 transition hover:bg-emerald-600 hover:text-white active:scale-[0.98]"
              >
                ✓ TRUE — it’s real
              </button>
              <button
                type="button"
                onClick={() => choose('myth')}
                className="rounded-xl border-2 border-rose-500 bg-rose-50 px-3 py-2.5 text-sm font-extrabold text-rose-700 transition hover:bg-rose-600 hover:text-white active:scale-[0.98]"
              >
                ✕ MYTH — debunk it
              </button>
            </div>
            <button
              type="button"
              onClick={() => setRevealed(true)}
              className="mt-2 text-xs font-semibold text-slate-500 underline decoration-dotted underline-offset-2 hover:text-teal-800"
            >
              Reveal the verdict without guessing →
            </button>
          </div>
        ) : (
          <div className="animate-flip-reveal mt-4" role="status">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${v.badge}`}>{m.verdictLabel}</span>
              {feedback && <span className="text-[13px] font-bold text-slate-800">{feedback}</span>}
              {guess && (
                <span className="font-mono text-[11px] text-slate-500">
                  you said: <strong className={guess === 'myth' ? 'text-rose-600' : 'text-emerald-700'}>{guess === 'myth' ? 'MYTH' : 'TRUE'}</strong>
                </span>
              )}
            </div>

            {/* Confidence bar */}
            <div className="mt-3">
              <div className="flex items-center justify-between font-mono text-[10px] font-semibold tracking-wide text-slate-500">
                <span>EVIDENCE CONFIDENCE</span>
                <span>{conf.pct}% · {conf.note}</span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-slate-100" role="progressbar" aria-valuenow={conf.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Evidence confidence">
                <div className={`confidence-bar-fill h-full rounded-full ${conf.color}`} style={{ width: `${revealed ? conf.pct : 0}%` }} />
              </div>
            </div>

            {!compact && (
              <>
                <h3 className="mt-4 text-sm font-extrabold text-emerald-900">What Clinical Evidence Says</h3>
                <p className="mt-1 text-sm font-semibold leading-relaxed text-slate-900">{m.reality}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{m.realityDetail}</p>
                <p className="mt-2.5 rounded-lg bg-emerald-50 px-3 py-2 text-[13px] leading-relaxed text-emerald-950">
                  <strong>In everyday terms:</strong> {m.everydayMeaning}
                </p>
              </>
            )}
            {compact && <p className="mt-2 text-sm leading-relaxed text-slate-600">{m.reality}</p>}

            {/* Citations */}
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-dashed border-slate-200 pt-3">
              <span className="mr-1 self-center font-mono text-[10px] font-bold tracking-widest text-slate-400">SOURCES:</span>
              <a href={pubmedUrl} target="_blank" rel="noreferrer" className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-bold text-teal-900 hover:bg-teal-600 hover:text-white">
                📚 PubMed: {m.pubmedQuery}
              </a>
              <a href={fdaUrl} target="_blank" rel="noreferrer" className="rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-900 hover:bg-amber-500 hover:text-white">
                💊 OpenFDA label: {m.drugQuery}
              </a>
              {onResearch && (
                <button type="button" onClick={() => onResearch(m.pubmedQuery)} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-700 hover:border-teal-600 hover:text-teal-800">
                  Live lookup in ClearSymptom →
                </button>
              )}
              <button
                type="button"
                onClick={() => { setGuess(null); setRevealed(false); }}
                className="ml-auto rounded-full px-2 py-1 text-[11px] font-semibold text-slate-400 hover:text-slate-700"
              >
                ↺ Try again
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
