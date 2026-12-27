import { useState } from 'react';
import { BookOpen, Check, ExternalLink, Lock, Pill, RotateCcw, X } from 'lucide-react';
import type { SymptomModule } from '../types';
import { VERDICT_STYLES } from '../data/modules';
import { ModuleIcon } from './ModuleIcon';

type Guess = 'true' | 'myth';

const CONFIDENCE: Record<SymptomModule['verdict'], { pct: number; bar: string; note: string }> = {
  debunked: { pct: 92, bar: 'bg-danger-strong', note: 'Strong clinical consensus against this claim' },
  backed: { pct: 88, bar: 'bg-good', note: 'Strongly supported by clinical evidence' },
  context: { pct: 62, bar: 'bg-warn', note: 'Evidence is mixed — context decides' },
};

interface Props {
  module: SymptomModule;
  onResearch?: (q: string) => void;
  compact?: boolean;
}

/**
 * Interactive "Test Your Instinct" myth check.
 * Left: viral claim. Right: medical reality — locked until the user guesses.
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
          ? 'You called it.'
          : 'Most people get this one wrong — that is why it spreads.';

  const choose = (g: Guess) => { setGuess(g); setRevealed(true); };

  const pubmedUrl = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(m.pubmedQuery)}`;
  const fdaUrl = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(`openfda.brand_name:"${m.drugQuery}"`)}&limit=5`;

  return (
    <section aria-label={`Myth check: ${m.title}`} className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3">
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-primary-ink">
          <ModuleIcon iconKey={m.icon} size={14} /> {m.systemCategory.toUpperCase()} / {m.bodyRegion.toUpperCase()}
        </p>
        <span className="rounded-full border border-line bg-raised px-2.5 py-0.5 font-mono text-[10px] font-semibold text-dim">
          MYTH CHECK
        </span>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-2">
        {/* Viral myth */}
        <div className="rounded-2xl border border-danger/20 bg-danger-soft p-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-sm font-extrabold tracking-tight text-danger">What People Say</h3>
            <span className="flex items-center gap-1 rounded-full bg-danger-strong px-2 py-0.5 text-[10px] font-bold text-white">
              <X size={11} strokeWidth={3} aria-hidden /> VIRAL CLAIM
            </span>
          </div>
          <blockquote className="mt-2.5 text-[15px] font-medium italic leading-relaxed text-ink">
            &ldquo;{m.myth}&rdquo;
          </blockquote>
          <p className="mt-2 text-xs leading-relaxed text-dim">{m.mythSourceNote}</p>
        </div>

        {/* Medical reality — locked until reveal */}
        {!revealed ? (
          <div className="flex flex-col items-start justify-center rounded-2xl border border-dashed border-line-strong bg-raised p-4">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sunken text-faint">
              <Lock size={18} aria-hidden />
            </span>
            <h3 className="mt-3 font-display text-sm font-extrabold tracking-tight text-dim">Medical Reality</h3>
            <p className="mt-1 text-sm leading-relaxed text-faint">
              Locked. Commit to a guess below and the clinical verdict, evidence confidence, and sources reveal instantly.
            </p>
          </div>
        ) : (
          <div className="animate-flip-reveal rounded-2xl border border-good/25 bg-good-soft p-4" role="status">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-extrabold tracking-tight text-good">What Clinical Evidence Says</h3>
              <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${v.badge}`}>{m.verdictLabel}</span>
            </div>
            <p className="mt-2.5 text-[15px] font-semibold leading-relaxed text-ink">{m.reality}</p>
            {!compact && <p className="mt-1.5 text-sm leading-relaxed text-dim">{m.realityDetail}</p>}
            <p className="mt-2.5 rounded-xl bg-surface/60 px-3 py-2 text-[13px] leading-relaxed text-dim">
              <strong className="text-ink">In everyday terms:</strong> {m.everydayMeaning}
            </p>
          </div>
        )}
      </div>

      {/* Guess controls / reveal */}
      {!revealed ? (
        <div className="animate-fade-up border-t border-line px-5 pb-5">
          <p className="font-display text-[15px] font-extrabold tracking-tight text-ink">
            Test Your Instinct — What Do You Think? True or Myth?
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2.5">
            <button
              type="button" onClick={() => choose('true')}
              className="flex items-center justify-center gap-2 rounded-xl border border-good/40 bg-good-soft px-3 py-3 text-sm font-extrabold text-good transition hover:bg-good hover:text-white active:scale-[0.98]"
            >
              <Check size={17} strokeWidth={2.6} aria-hidden /> True — it is real
            </button>
            <button
              type="button" onClick={() => choose('myth')}
              className="flex items-center justify-center gap-2 rounded-xl border border-danger/40 bg-danger-soft px-3 py-3 text-sm font-extrabold text-danger transition hover:bg-danger-strong hover:text-white active:scale-[0.98]"
            >
              <X size={17} strokeWidth={2.6} aria-hidden /> Myth — debunk it
            </button>
          </div>
          <button
            type="button" onClick={() => setRevealed(true)}
            className="mt-2.5 text-xs font-semibold text-faint underline decoration-dotted underline-offset-2 transition hover:text-primary-ink"
          >
            Reveal the verdict without guessing
          </button>
        </div>
      ) : (
        <div className="animate-fade-up border-t border-line px-5 pb-5" role="status">
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {feedback && <span className="font-display text-sm font-extrabold text-ink">{feedback}</span>}
            {guess && (
              <span className="font-mono text-[11px] text-faint">
                you said:{' '}
                <strong className={guess === 'myth' ? 'text-danger' : 'text-good'}>{guess === 'myth' ? 'MYTH' : 'TRUE'}</strong>
              </span>
            )}
          </div>

          <div className="mt-3">
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wide text-faint">
              <span>EVIDENCE CONFIDENCE</span>
              <span>{conf.pct}% / {conf.note}</span>
            </div>
            <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-raised" role="progressbar" aria-valuenow={conf.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Evidence confidence">
              <div className={`confidence-bar-fill h-full rounded-full ${conf.bar}`} style={{ width: `${conf.pct}%` }} />
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-bold tracking-widest text-faint">SOURCES:</span>
            <a href={pubmedUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary-ink transition hover:bg-primary hover:text-white">
              <BookOpen size={12} aria-hidden /> PubMed: {m.pubmedQuery} <ExternalLink size={11} aria-hidden />
            </a>
            <a href={fdaUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full border border-warn/30 bg-warn-soft px-2.5 py-1 text-[11px] font-bold text-warn-ink transition hover:bg-warn hover:text-white">
              <Pill size={12} aria-hidden /> OpenFDA label: {m.drugQuery} <ExternalLink size={11} aria-hidden />
            </a>
            {onResearch && (
              <button type="button" onClick={() => onResearch(m.pubmedQuery)} className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-bold text-dim transition hover:border-primary hover:text-primary-ink">
                Live lookup in ClearSymptom
              </button>
            )}
            <button
              type="button" onClick={() => { setGuess(null); setRevealed(false); }}
              className="ml-auto flex items-center gap-1 rounded-full px-2 py-1 text-[11px] font-semibold text-faint transition hover:text-ink"
            >
              <RotateCcw size={12} aria-hidden /> Try again
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
