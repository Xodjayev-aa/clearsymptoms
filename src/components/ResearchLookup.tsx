import { useEffect, useState } from 'react';
import { AlertTriangle, BookOpen, ExternalLink, Info, Library, Pill, Search, WifiOff } from 'lucide-react';
import { lookupResearch, CURATED_REFERENCES, OFFLINE_MESSAGE } from '../lib/research';
import type { ResearchResult } from '../types';
import { DisclaimerBox } from './Disclaimer';

interface Props {
  initialQuery: string;
  onConsumeInitial: () => void;
}

const EXAMPLES = ['dizziness vertigo', 'ibuprofen', 'oral rehydration', 'amoxicillin', 'thunderclap headache'];

export function ResearchLookup({ initialQuery, onConsumeInitial }: Props) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);

  const run = async (q: string) => {
    if (!q.trim()) return;
    setLoading(true);
    const r = await lookupResearch(q);
    setResult(r);
    setLoading(false);
  };

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      onConsumeInitial();
      void run(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  const offline = result?.status === 'offline';
  const inputCls = 'w-full rounded-2xl border border-line bg-inputbg px-4 py-3.5 text-[15px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';

  return (
    <section className="py-2" aria-label="Live research lookup">
      <div className="rounded-3xl border border-line bg-surface px-6 py-5">
        <h2 className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-ink">
          <BookOpen size={22} className="text-primary-ink" aria-hidden /> Live PubMed and OpenFDA Lookup
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-dim">
          Search peer-reviewed literature via <strong className="text-ink">NCBI PubMed E-Utilities</strong> (esearch + esummary) and OTC safety warnings via the <strong className="text-ink">OpenFDA Drug Label API</strong> — both free, no key required. If you are offline or rate-limited, ClearSymptom silently falls back to curated offline references; it never invents live results.
        </p>
      </div>

      <form className="mt-4 flex flex-col gap-2 sm:flex-row" onSubmit={(e) => { e.preventDefault(); void run(query); }}>
        <label className="sr-only" htmlFor="research-q">Search PubMed and OpenFDA</label>
        <div className="relative flex-1">
          <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint" aria-hidden />
          <input
            id="research-q" value={query} onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. night sweats fatigue, or a drug: ibuprofen"
            className={`${inputCls} pl-11`}
          />
        </div>
        <button type="submit" disabled={loading || !query.trim()} className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-3.5 text-sm font-bold text-white transition hover:bg-primary-strong disabled:opacity-50">
          <Search size={16} aria-hidden /> {loading ? 'Searching…' : 'Search live sources'}
        </button>
      </form>
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-faint">
        <span>Try:</span>
        {EXAMPLES.map((ex) => (
          <button key={ex} onClick={() => { setQuery(ex); void run(ex); }} className="rounded-full border border-line bg-surface px-2.5 py-1 font-medium text-dim transition hover:border-primary hover:text-primary-ink">{ex}</button>
        ))}
      </div>

      {loading && <p className="mt-6 rounded-2xl border border-line bg-surface px-4 py-8 text-center text-sm text-dim" role="status">Querying PubMed E-Utilities and OpenFDA…</p>}

      {!loading && result && (
        <div className="mt-6 space-y-6">
          <p
            role={offline ? 'alert' : 'status'}
            className={`flex items-start gap-2.5 rounded-2xl border px-4 py-3.5 text-sm leading-relaxed ${offline ? 'border-warn/30 bg-warn-soft text-warn-ink' : result.status === 'ok' ? 'border-good/30 bg-good-soft text-good' : 'border-line bg-surface text-dim'}`}
          >
            {offline ? <WifiOff size={17} className="mt-0.5 shrink-0" aria-hidden /> : <Info size={17} className="mt-0.5 shrink-0" aria-hidden />}
            <span>{result.message}</span>
          </p>

          {result.status === 'ok' && (
            <>
              <div>
                <h3 className="flex items-center gap-2 font-display font-extrabold tracking-tight text-ink">
                  <BookOpen size={18} className="text-primary-ink" aria-hidden /> PubMed articles
                  <span className="font-mono text-xs font-semibold text-faint">({result.pubmed.length})</span>
                </h3>
                <div className="mt-3 space-y-2.5">
                  {result.pubmed.map((a) => (
                    <a key={a.pmid} href={a.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3.5 transition hover:border-primary">
                      <span>
                        <span className="text-sm font-semibold leading-relaxed text-ink group-hover:text-primary-ink">{a.title}</span>
                        <span className="mt-0.5 block font-mono text-[11px] text-faint">
                          {[a.journal, a.year, a.pmid ? `PMID ${a.pmid}` : ''].filter(Boolean).join(' / ')}{a.authors.length ? ` — ${a.authors.join(', ')}` : ''}
                        </span>
                      </span>
                      <ExternalLink size={15} className="mt-1 shrink-0 text-faint" aria-hidden />
                    </a>
                  ))}
                  {!result.pubmed.length && <p className="text-sm text-faint">No PubMed hits — try simpler terms or a drug name below.</p>}
                </div>
              </div>
              <div>
                <h3 className="flex items-center gap-2 font-display font-extrabold tracking-tight text-ink">
                  <Pill size={18} className="text-warn" aria-hidden /> OpenFDA drug labels
                  <span className="font-mono text-xs font-semibold text-faint">({result.fda.length})</span>
                </h3>
                <div className="mt-3 space-y-2.5">
                  {result.fda.map((d, i) => (
                    <div key={`${d.brandName}-${i}`} className="rounded-2xl border border-warn/25 bg-warn-soft px-4 py-3.5">
                      <p className="font-display text-sm font-bold text-ink">{d.brandName} {d.genericName ? <span className="font-normal text-dim">({d.genericName})</span> : null}</p>
                      {d.purpose && <p className="mt-1 text-[13px] leading-relaxed text-dim"><strong className="text-ink">Purpose:</strong> {d.purpose}</p>}
                      {d.warnings && (
                        <p className="mt-1.5 flex gap-1.5 text-[13px] leading-relaxed text-warn-ink">
                          <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden />
                          <span><strong>Warnings (from label):</strong> {d.warnings}</span>
                        </p>
                      )}
                      <a href={d.url} target="_blank" rel="noreferrer" className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-primary-ink underline">View in OpenFDA <ExternalLink size={11} aria-hidden /></a>
                    </div>
                  ))}
                  {!result.fda.length && <p className="text-sm text-faint">No OpenFDA brand match. Drug search matches brand names exactly — try “ibuprofen”, “Tylenol”, “Advil”, “omeprazole”.</p>}
                </div>
              </div>
            </>
          )}

          {(offline || result.status === 'empty') && (
            <div data-testid="offline-fallback">
              <h3 className="flex items-center gap-2 font-display font-extrabold tracking-tight text-ink">
                <Library size={18} className="text-primary-ink" aria-hidden /> Curated offline references (fallback)
              </h3>
              <p className="mt-1 text-sm text-dim">{offline ? OFFLINE_MESSAGE : 'Use these starting points while you refine the search:'}</p>
              <ul className="mt-3 space-y-2.5">
                {CURATED_REFERENCES.map((c) => (
                  <li key={c.title} className="rounded-2xl border border-line bg-surface px-4 py-3.5">
                    <p className="text-sm font-semibold text-ink">{c.title}</p>
                    <p className="mt-0.5 text-[13px] text-dim">{c.note}</p>
                    <button onClick={() => { const q = c.query.replace(/^site:\S+\s*/, ''); setQuery(q); void run(q); }} className="mt-1.5 flex items-center gap-1 text-xs font-semibold text-primary-ink underline">
                      Retry this search live <ExternalLink size={11} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="mt-6 rounded-2xl border border-dashed border-line-strong bg-surface px-4 py-10 text-center text-sm text-faint">
          No search yet. Enter a symptom (“persistent fatigue”, “back pain”) or a drug brand/generic name and press search — results come live from PubMed and OpenFDA in your browser.
        </div>
      )}

      <div className="mt-6"><DisclaimerBox /></div>
    </section>
  );
}
