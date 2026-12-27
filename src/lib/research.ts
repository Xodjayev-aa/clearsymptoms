import type { FdaLabel, PubMedArticle, ResearchResult } from '../types';
import { MODULES } from '../data/modules';

type FetchFn = typeof fetch;

export const OFFLINE_MESSAGE =
  'Live research is unavailable right now (offline, rate-limited, or network blocked). Showing curated offline references instead — no data left your device beyond the failed lookup attempt, and nothing was fabricated as a live result.';

export const CURATED_REFERENCES: { title: string; note: string; query: string }[] = [
  { title: 'NCBI PubMed — E-Utilities documentation', note: 'How esearch/esummary work and rate limits (3/sec without key, 10/sec with).', query: 'site:ncbi.nlm.nih.gov eutilities' },
  { title: 'openFDA Drug Label API', note: 'Structured label sections: indications, warnings, adverse events for brand/generic drugs.', query: 'api.fda.gov drug label' },
  { title: 'WHO — Oral rehydration and community health guidance', note: 'Evidence base for ORS in diarrhoeal dehydration.', query: 'WHO oral rehydration salts' },
  { title: 'CDC — Adult & clinical urgency guidance', note: 'When symptoms warrant urgent evaluation vs self-care.', query: 'CDC when to seek care symptoms' },
];

function abortAfter(ms: number) {
  const c = new AbortController();
  const t = setTimeout(() => c.abort(), ms);
  return { signal: c.signal, done: () => clearTimeout(t) };
}

/** Parse PubMed esummary JSON (shape-tolerant for tests/mocks). */
export function parsePubMedSummary(json: any): PubMedArticle[] {
  const result = json?.result;
  if (!result || !Array.isArray(result.uids)) return [];
  return result.uids
    .map((uid: string) => result[uid])
    .filter(Boolean)
    .map((item: any) => ({
      pmid: String(item.uid ?? ''),
      title: String(item.title ?? 'Untitled article'),
      authors: Array.isArray(item.authors) ? item.authors.map((a: any) => String(a.name ?? a)).slice(0, 4) : [],
      journal: String(item.fulljournalname ?? item.source ?? ''),
      year: String(item.pubdate ?? '').slice(0, 4),
      url: `https://pubmed.ncbi.nlm.nih.gov/${item.uid}/`,
    }));
}

export function parseFdaLabels(json: any): FdaLabel[] {
  const results = json?.results;
  if (!Array.isArray(results)) return [];
  return results.slice(0, 5).map((r: any) => {
    const brand = Array.isArray(r.openfda?.brand_name) ? r.openfda.brand_name[0] : 'Unknown brand';
    const generic = Array.isArray(r.openfda?.generic_name) ? r.openfda.generic_name[0] : '';
    const purpose = Array.isArray(r.purpose) ? r.purpose.join(' ') : '';
    const warnings = Array.isArray(r.warnings) ? r.warnings.join(' ') : Array.isArray(r.do_not_use) ? r.do_not_use.join(' ') : '';
    return {
      brandName: String(brand),
      genericName: String(generic),
      purpose: purpose.slice(0, 320),
      warnings: warnings.slice(0, 480),
      url: 'https://open.fda.gov/apis/drug/label/',
    };
  });
}

export async function fetchPubMed(query: string, fetchFn: FetchFn = fetch): Promise<PubMedArticle[]> {
  const { signal, done } = abortAfter(9000);
  try {
    const esearch = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi?db=pubmed&term=${encodeURIComponent(query)}&retmode=json&retmax=6&sort=date`;
    const r1 = await fetchFn(esearch, { signal });
    if (!r1.ok) throw new Error(`PubMed esearch HTTP ${r1.status}`);
    const j1: any = await r1.json();
    const ids: string[] = j1?.esearchresult?.idlist ?? [];
    if (!ids.length) return [];
    const esummary = `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=${ids.join(',')}&retmode=json`;
    const r2 = await fetchFn(esummary, { signal });
    if (!r2.ok) throw new Error(`PubMed esummary HTTP ${r2.status}`);
    return parsePubMedSummary(await r2.json());
  } finally {
    done();
  }
}

export async function fetchOpenFDA(query: string, fetchFn: FetchFn = fetch): Promise<FdaLabel[]> {
  const term = query.trim();
  if (!term) return [];
  const { signal, done } = abortAfter(9000);
  try {
    const url = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(`openfda.brand_name:"${term}"`)}&limit=5`;
    const r = await fetchFn(url, { signal });
    if (r.status === 404) return []; // openFDA returns 404 for no matches — not an error
    if (!r.ok) throw new Error(`OpenFDA HTTP ${r.status}`);
    return parseFdaLabels(await r.json());
  } finally {
    done();
  }
}

const emptyResult = (status: ResearchResult['status'], message: string): ResearchResult => ({
  status,
  pubmed: [],
  fda: [],
  message,
  queriedAt: new Date().toISOString(),
});

/** Live lookup with silent offline fallback — never throws. */
export async function lookupResearch(query: string, fetchFn: FetchFn = fetch): Promise<ResearchResult> {
  const q = query.trim();
  if (!q) return emptyResult('empty', 'Type a symptom, condition, or drug name to search PubMed and OpenFDA.');
  try {
    const [pubmed, fda] = await Promise.allSettled([fetchPubMed(q, fetchFn), fetchOpenFDA(q, fetchFn)]);
    const pub = pubmed.status === 'fulfilled' ? pubmed.value : null;
    const drug = fda.status === 'fulfilled' ? fda.value : null;
    if (pub === null && drug === null) {
      return { ...emptyResult('offline', OFFLINE_MESSAGE), pubmed: [], fda: [] };
    }
    const p = pub ?? [];
    const d = drug ?? [];
    if (!p.length && !d.length) {
      return emptyResult('empty', `No live PubMed/OpenFDA hits for “${q}”. Try a drug brand/generic name (e.g. “ibuprofen”) or a simpler symptom term — or use a curated topic below.`);
    }
    return {
      status: 'ok',
      pubmed: p,
      fda: d,
      message: `Live results for “${q}” — PubMed (NCBI E-Utilities) and OpenFDA drug labels. Always open the source to verify.`,
      queriedAt: new Date().toISOString(),
    };
  } catch {
    return emptyResult('offline', OFFLINE_MESSAGE);
  }
}

export function suggestedQueriesFor(moduleId: string): { pubmed: string; drug: string } | undefined {
  const m = MODULES.find((x) => x.id === moduleId);
  return m ? { pubmed: m.pubmedQuery, drug: m.drugQuery } : undefined;
}
