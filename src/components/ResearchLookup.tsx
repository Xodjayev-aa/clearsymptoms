import { useEffect, useState } from 'react';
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

  return (
    <section className="mx-auto max-w-5xl px-4 py-6" aria-label="Live research lookup">
      <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4">
        <h2 className="text-xl font-extrabold text-teal-950">🔬 Live PubMed &amp; OpenFDA Lookup</h2>
        <p className="mt-1 text-sm leading-relaxed text-teal-900">
          Search peer-reviewed literature via <strong>NCBI PubMed E-Utilities</strong> (esearch + esummary) and OTC safety warnings via the <strong>OpenFDA Drug Label API</strong> — both free, no key required. If you're offline or rate-limited, ClearSymptom silently falls back to curated offline references below; it never invents live results.
        </p>
      </div>

      <form
        className="mt-5 flex flex-col gap-2 sm:flex-row"
        onSubmit={(e) => { e.preventDefault(); void run(query); }}
      >
        <label className="sr-only" htmlFor="research-q">Search PubMed and OpenFDA</label>
        <input
          id="research-q" value={query} onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. night sweats fatigue · or a drug: ibuprofen"
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] focus:border-teal-600 focus:outline-none"
        />
        <button type="submit" disabled={loading || !query.trim()} className="rounded-xl bg-teal-700 px-6 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-50">
          {loading ? 'Searching…' : 'Search live sources'}
        </button>
      </form>
      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
        <span>Try:</span>
        {EXAMPLES.map((ex) => (
          <button key={ex} onClick={() => { setQuery(ex); void run(ex); }} className="rounded-full border border-slate-300 bg-white px-2.5 py-1 font-medium text-slate-700 hover:border-teal-600 hover:text-teal-800">{ex}</button>
        ))}
      </div>

      {loading && <p className="mt-6 rounded-xl border border-slate-200 bg-white px-4 py-6 text-center text-sm text-slate-600" role="status">Querying PubMed E-Utilities and OpenFDA…</p>}

      {!loading && result && (
        <div className="mt-6 space-y-5">
          <p role={offline ? 'alert' : 'status'} className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${offline ? 'border-amber-300 bg-amber-50 text-amber-950' : result.status === 'ok' ? 'border-emerald-200 bg-emerald-50 text-emerald-950' : 'border-slate-200 bg-white text-slate-700'}`}>
            {offline ? '📴 ' : result.status === 'ok' ? '✓ ' : 'ℹ '}{result.message}
          </p>

          {result.status === 'ok' && (
            <>
              <div>
                <h3 className="font-extrabold text-slate-900">📚 PubMed articles <span className="text-sm font-normal text-slate-500">({result.pubmed.length})</span></h3>
                <div className="mt-2 space-y-2">
                  {result.pubmed.map((a) => (
                    <a key={a.pmid} href={a.url} target="_blank" rel="noreferrer" className="block rounded-xl border border-slate-200 bg-white px-4 py-3 hover:border-teal-500">
                      <p className="text-sm font-semibold text-teal-900">{a.title}</p>
                      <p className="mt-0.5 text-xs text-slate-500">{[a.journal, a.year, a.pmid ? `PMID ${a.pmid}` : ''].filter(Boolean).join(' · ')}{a.authors.length ? ` — ${a.authors.join(', ')}` : ''}</p>
                    </a>
                  ))}
                  {!result.pubmed.length && <p className="text-sm text-slate-500">No PubMed hits — try simpler terms or a drug name below.</p>}
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-slate-900">💊 OpenFDA drug labels <span className="text-sm font-normal text-slate-500">({result.fda.length})</span></h3>
                <div className="mt-2 space-y-2">
                  {result.fda.map((d, i) => (
                    <div key={`${d.brandName}-${i}`} className="rounded-xl border border-amber-200 bg-amber-50/60 px-4 py-3">
                      <p className="text-sm font-bold text-slate-900">{d.brandName} {d.genericName ? <span className="font-normal text-slate-600">({d.genericName})</span> : null}</p>
                      {d.purpose && <p className="mt-1 text-[13px] leading-relaxed text-slate-700"><strong>Purpose:</strong> {d.purpose}</p>}
                      {d.warnings && <p className="mt-1 text-[13px] leading-relaxed text-amber-950"><strong>⚠ Warnings (from label):</strong> {d.warnings}</p>}
                      <a href={d.url} target="_blank" rel="noreferrer" className="mt-1 inline-block text-xs font-semibold text-teal-800 underline">View in OpenFDA →</a>
                    </div>
                  ))}
                  {!result.fda.length && <p className="text-sm text-slate-500">No OpenFDA brand match. Drug search matches brand names exactly — try “ibuprofen”, “Tylenol”, “Advil”, “omeprazole”.</p>}
                </div>
              </div>
            </>
          )}

          {(offline || result.status === 'empty') && (
            <div data-testid="offline-fallback">
              <h3 className="font-extrabold text-slate-900">📖 Curated offline references (fallback)</h3>
              <p className="mt-0.5 text-sm text-slate-600">{offline ? OFFLINE_MESSAGE : 'Use these starting points while you refine the search:'}</p>
              <ul className="mt-2 space-y-2">
                {CURATED_REFERENCES.map((c) => (
                  <li key={c.title} className="rounded-xl border border-slate-200 bg-white px-4 py-3">
                    <p className="text-sm font-semibold text-slate-900">{c.title}</p>
                    <p className="text-[13px] text-slate-600">{c.note}</p>
                    <button onClick={() => { setQuery(c.query.replace(/^site:\S+\s*/, '')); void run(c.query.replace(/^site:\S+\s*/, '')); }} className="mt-1 text-xs font-semibold text-teal-800 underline">Retry this search live →</button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {!result && !loading && (
        <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-6 text-center text-sm text-slate-500">
          No search yet. Enter a symptom (“persistent fatigue”, “back pain”) or a drug brand/generic name and press search — results come live from PubMed &amp; OpenFDA in your browser.
        </div>
      )}

      <div className="mt-6"><DisclaimerBox /></div>
    </section>
  );
}
