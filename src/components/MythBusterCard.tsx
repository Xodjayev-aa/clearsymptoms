import { BookOpen, Check, ExternalLink, Pill, Scale, X } from 'lucide-react';
import type { SymptomModule } from '../types';
import { VERDICT_STYLES } from '../data/modules';
import { ModuleIcon } from './ModuleIcon';

const CONFIDENCE: Record<SymptomModule['verdict'], { pct: number; bar: string; note: string }> = {
  debunked: { pct: 92, bar: 'bg-danger-strong', note: 'doctors strongly agree this does not work' },
  backed: { pct: 88, bar: 'bg-good', note: 'doctors strongly agree this works' },
  context: { pct: 62, bar: 'bg-warn', note: 'evidence is mixed — it depends on the situation' },
};

const VERDICT_LINE: Record<SymptomModule['verdict'], string> = {
  debunked: 'Popular advice — but medical evidence does not support it.',
  backed: 'Medical evidence backs this up.',
  context: 'Sometimes true, sometimes not — the details below explain when.',
};

interface Props {
  module: SymptomModule;
  onResearch?: (q: string) => void;
  compact?: boolean;
}

/**
 * Myth vs. evidence, shown immediately in plain words.
 * Left: the popular claim. Right: what the evidence says, with a clear
 * verdict (Myth / It depends / True), confidence level, and sources.
 */
export function MythBusterCard({ module: m, onResearch, compact = false }: Props) {
  const v = VERDICT_STYLES[m.verdict];
  const conf = CONFIDENCE[m.verdict];
  const VerdictIcon = m.verdict === 'debunked' ? X : m.verdict === 'backed' ? Check : Scale;

  const pubmedUrl = `https://pubmed.ncbi.nlm.nih.gov/?term=${encodeURIComponent(m.pubmedQuery)}`;
  const fdaUrl = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(`openfda.brand_name:"${m.drugQuery}"`)}&limit=5`;

  return (
    <section aria-label={`Myth vs evidence: ${m.title}`} className="overflow-hidden rounded-3xl border border-line bg-surface">
      <div className="flex items-center justify-between gap-2 border-b border-line px-5 py-3">
        <p className="flex items-center gap-2 font-mono text-[10px] font-bold tracking-widest text-faint">
          <ModuleIcon iconKey={m.icon} size={14} /> MYTH VS. EVIDENCE
        </p>
        <span className={`flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-extrabold ${v.badge}`}>
          <VerdictIcon size={13} strokeWidth={2.8} aria-hidden /> {v.label}
        </span>
      </div>

      <div className="grid gap-4 p-5 md:grid-cols-2">
        {/* Popular claim */}
        <div className="rounded-2xl border border-danger/20 bg-danger-soft p-4">
          <h3 className="font-display text-sm font-extrabold tracking-tight text-danger">What people often believe</h3>
          <blockquote className="mt-2.5 text-[15px] font-medium italic leading-relaxed text-ink">
            &ldquo;{m.myth}&rdquo;
          </blockquote>
          <p className="mt-2 text-xs leading-relaxed text-dim">{m.mythSourceNote}</p>
        </div>

        {/* What the evidence says */}
        <div className="rounded-2xl border border-good/25 bg-good-soft p-4">
          <h3 className="font-display text-sm font-extrabold tracking-tight text-good">What the evidence says</h3>
          <p className="mt-1.5 text-[13px] font-bold leading-relaxed text-ink">{VERDICT_LINE[m.verdict]}</p>
          <p className="mt-2 text-[15px] font-semibold leading-relaxed text-ink">{m.reality}</p>
          {!compact && <p className="mt-1.5 text-sm leading-relaxed text-dim">{m.realityDetail}</p>}
          <p className="mt-2.5 rounded-xl bg-surface/60 px-3 py-2 text-[13px] leading-relaxed text-dim">
            <strong className="text-ink">In simple words:</strong> {m.everydayMeaning}
          </p>
        </div>
      </div>

      {/* Confidence + sources */}
      <div className="animate-fade-up border-t border-line px-5 pb-5 pt-4">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] font-semibold tracking-wide text-faint">
            <span>HOW CONFIDENT IS THE EVIDENCE?</span>
            <span>{conf.pct}% — {conf.note}</span>
          </div>
          <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-raised" role="progressbar" aria-valuenow={conf.pct} aria-valuemin={0} aria-valuemax={100} aria-label="Evidence confidence">
            <div className={`confidence-bar-fill h-full rounded-full ${conf.bar}`} style={{ width: `${conf.pct}%` }} />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 font-mono text-[10px] font-bold tracking-widest text-faint">CHECK THE SOURCES:</span>
          <a href={pubmedUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary-soft px-2.5 py-1 text-[11px] font-bold text-primary-ink transition hover:bg-primary hover:text-white">
            <BookOpen size={12} aria-hidden /> PubMed studies <ExternalLink size={11} aria-hidden />
          </a>
          <a href={fdaUrl} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 rounded-full border border-warn/30 bg-warn-soft px-2.5 py-1 text-[11px] font-bold text-warn-ink transition hover:bg-warn hover:text-white">
            <Pill size={12} aria-hidden /> FDA medicine label <ExternalLink size={11} aria-hidden />
          </a>
          {onResearch && (
            <button type="button" onClick={() => onResearch(m.pubmedQuery)} className="rounded-full border border-line bg-surface px-2.5 py-1 text-[11px] font-bold text-dim transition hover:border-primary hover:text-primary-ink">
              Search this in the app
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
