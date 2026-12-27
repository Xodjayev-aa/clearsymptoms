import { useEffect, useMemo, useRef, useState } from 'react';
import { MODULES, SYSTEM_CATEGORIES, BODY_REGIONS, VERDICT_STYLES } from './data/modules';
import type { AudienceMode, Verdict } from './types';
import { ModuleDetail } from './components/ModuleDetail';
import { PrepBuilder } from './components/PrepBuilder';
import { PrepDrawer } from './components/PrepDrawer';
import { MythBusterCard } from './components/MythBusterCard';
import { useVisitPrep } from './lib/useVisitPrep';
import { ResearchLookup } from './components/ResearchLookup';
import { DisclaimerBanner } from './components/Disclaimer';
import { MEDICAL_DISCLAIMER } from './lib/disclaimer';

type Tab = 'explore' | 'prep' | 'research';

export default function App() {
  const prep = useVisitPrep();
  const [mode, setMode] = useState<AudienceMode>('patient');
  const [tab, setTab] = useState<Tab>('explore');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [systemCategory, setSystemCategory] = useState<string>('All');
  const [bodyRegion, setBodyRegion] = useState<string | null>(null);
  const [verdictFilter, setVerdictFilter] = useState<'all' | Verdict>('all');
  const [researchQuery, setResearchQuery] = useState('');
  const [featuredIdx, setFeaturedIdx] = useState(0);
  const searchRef = useRef<HTMLInputElement | null>(null);

  const debunked = useMemo(() => MODULES.filter((m) => m.verdict === 'debunked'), []);
  const featured = debunked[featuredIdx % debunked.length];

  /* Press "/" anywhere (outside a form field) to jump to search */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== '/') return;
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;
      e.preventDefault();
      setTab('explore');
      setSelectedId(null);
      searchRef.current?.focus();
      window.setTimeout(() => searchRef.current?.focus(), 60);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return MODULES.filter((m) => {
      if (systemCategory !== 'All' && m.systemCategory !== systemCategory) return false;
      if (bodyRegion && m.bodyRegion !== bodyRegion) return false;
      if (verdictFilter !== 'all' && m.verdict !== verdictFilter) return false;
      if (!q) return true;
      const hay = `${m.title} ${m.patientSummary} ${m.myth} ${m.reality} ${m.category} ${m.systemCategory} ${m.bodyRegion} ${m.redFlags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [search, systemCategory, bodyRegion, verdictFilter]);

  const selected = MODULES.find((m) => m.id === selectedId) ?? null;
  const counts = useMemo(() => ({
    debunked: debunked.length,
    context: MODULES.filter((m) => m.verdict === 'context').length,
    backed: MODULES.filter((m) => m.verdict === 'backed').length,
  }), [debunked.length]);

  const regionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    MODULES.forEach((m) => { map[m.bodyRegion] = (map[m.bodyRegion] ?? 0) + 1; });
    return map;
  }, []);
  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = {};
    MODULES.forEach((m) => { map[m.systemCategory] = (map[m.systemCategory] ?? 0) + 1; });
    return map;
  }, []);

  const gotoResearch = (q: string) => { setResearchQuery(q); setTab('research'); setDrawerOpen(false); };
  const addToPrep = (title: string) => { prep.addSymptom(title); setDrawerOpen(true); };
  const clearFilters = () => { setSearch(''); setSystemCategory('All'); setBodyRegion(null); setVerdictFilter('all'); };
  const hasFilters = search.trim() !== '' || systemCategory !== 'All' || bodyRegion !== null || verdictFilter !== 'all';

  const tabBtn = (t: Tab, label: string) => (
    <button
      onClick={() => { setTab(t); if (t !== 'explore') setSelectedId(null); }}
      aria-current={tab === t ? 'page' : undefined}
      className={`rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold tracking-wide transition sm:text-xs ${tab === t ? 'bg-slate-900 text-white shadow-sm' : 'text-slate-600 hover:bg-white hover:text-teal-800'}`}
    >
      {label}
    </button>
  );

  const sheetCount = prep.state.selectedSymptoms.length;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F8FAFC] font-sans text-slate-900 antialiased">
      {/* ── Sticky glass header ─────────────────────────────── */}
      <header className="sticky top-0 z-30 border-b border-slate-200/70 bg-white/75 shadow-[0_1px_12px_rgba(15,23,42,0.04)] backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2.5">
          <button onClick={() => { setTab('explore'); setSelectedId(null); }} className="flex items-center gap-2.5 text-left" aria-label="ClearSymptom home">
            <img src="/favicon.svg" alt="" className="h-10 w-10 drop-shadow-sm" />
            <span>
              <span className="block text-[17px] font-extrabold leading-none tracking-tight">ClearSymptom</span>
              <span className="mt-0.5 block font-mono text-[9px] font-semibold tracking-widest text-slate-400">ZERO LOGIN · EVIDENCE-FIRST</span>
            </span>
          </button>

          {/* Segmented audience toggle */}
          <div className="ml-auto flex items-center gap-2" role="group" aria-label="Audience mode">
            <span className="hidden font-mono text-[9px] font-bold tracking-widest text-slate-400 md:block">YOU ARE A</span>
            <div className="flex rounded-full border border-slate-200 bg-slate-100/80 p-1 shadow-inner">
              <button
                onClick={() => setMode('patient')}
                aria-pressed={mode === 'patient'}
                aria-label="Patient / Everyday Care"
                className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-all duration-200 sm:px-4 ${mode === 'patient' ? 'bg-[#0D9488] text-white shadow' : 'text-slate-600 hover:text-teal-800'}`}
              >
                🧑 Patient Mode
              </button>
              <button
                onClick={() => setMode('student')}
                aria-pressed={mode === 'student'}
                aria-label="Medical Student Study Mode (OLDCARTS)"
                className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-all duration-200 sm:px-4 ${mode === 'student' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                🎓 Med Student · OLDCARTS
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100/80">
          <nav className="mx-auto flex max-w-[1440px] flex-wrap items-center gap-1.5 px-4 py-1.5" aria-label="Main">
            {tabBtn('explore', '◍ EXPLORE')}
            {tabBtn('prep', '▤ PREP BUILDER')}
            {tabBtn('research', '⌕ PUBMED / OPENFDA')}
            <span className="ml-auto hidden items-center gap-2 font-mono text-[10px] text-slate-400 lg:flex">
              <kbd className="rounded border border-slate-200 bg-white px-1.5 py-0.5 font-mono text-[10px] font-bold text-slate-500 shadow-sm">/</kbd> to search
              <span className="text-slate-300">|</span>
              {mode === 'student' ? 'STUDY MODE · OLDCARTS VISIBLE' : 'PLAIN-LANGUAGE MODE'}
            </span>
          </nav>
        </div>
      </header>

      {/* Mandatory persistent warning banner */}
      <DisclaimerBanner />

      {/* ── Split-screen workspace: content + live prep sheet ── */}
      <div className="mx-auto flex max-w-[1440px] items-start gap-5 px-3 sm:px-4">
        <div className="min-w-0 flex-1">
          {tab === 'explore' && !selected && (
            <main>
              {/* Hero + featured Myth Buster */}
              <section className="grid gap-5 py-6 xl:grid-cols-[1.05fr_1fr]">
                <div className="animate-fade-up">
                  <p className="font-mono text-[11px] font-bold tracking-widest text-teal-700">HEALTH EDUCATION · MYTH DEBUNKING · VISIT PREP</p>
                  <h1 className="mt-2 text-[30px] font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-4xl">
                    Unfamiliar symptoms are confusing.
                    <span className="text-[#0D9488]"> Tell myths from medical reality.</span>
                  </h1>
                  <p className="mt-3 max-w-xl leading-relaxed text-slate-600">
                    Viral remedy claims next to clinical evidence across 24 topics — with safe steps, red flags, and a Doctor Visit Sheet that fills itself in as you explore. Students get OLDCARTS practice on every topic.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2 font-mono text-[11px] font-bold">
                    <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.debunked.badge}`}>✕ {counts.debunked} DEBUNKED</span>
                    <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.context.badge}`}>◐ {counts.context} CONTEXT</span>
                    <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.backed.badge}`}>✓ {counts.backed} BACKED</span>
                    <span className="rounded-full border border-slate-200 bg-white px-3 py-1 text-slate-600">24 MODULES · NO SIGN-UP</span>
                  </div>

                  {/* Instant search with / shortcut */}
                  <div className="relative mt-5 max-w-xl">
                    <label className="sr-only" htmlFor="topic-search">Search symptoms</label>
                    <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">⌕</span>
                    <input
                      ref={searchRef}
                      id="topic-search" value={search} onChange={(e) => setSearch(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Escape') setSearch(''); }}
                      placeholder="Search symptoms, myths, red flags… e.g. dizziness, burn"
                      className="w-full rounded-2xl border border-slate-200 bg-white py-3 pl-10 pr-16 text-[15px] shadow-[0_1px_2px_rgba(15,23,42,0.05)] transition focus:border-teal-600 focus:outline-none focus:ring-4 focus:ring-teal-600/10"
                    />
                    <kbd aria-hidden className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-xs font-bold text-slate-400 shadow-sm">/</kbd>
                  </div>
                  <p className="mt-1.5 font-mono text-[10px] tracking-wide text-slate-400">PRESS <kbd className="rounded border border-slate-200 bg-white px-1 font-mono font-bold text-slate-500">/</kbd> ANYWHERE TO SEARCH · ESC CLEARS</p>
                </div>

                <div className="animate-fade-up">
                  <MythBusterCard key={featured.id} module={featured} onResearch={gotoResearch} compact />
                  <div className="mt-2 flex justify-end">
                    <button
                      onClick={() => setFeaturedIdx((i) => i + 1)}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1.5 font-mono text-[11px] font-bold text-slate-600 shadow-sm transition hover:border-teal-600 hover:text-teal-800 active:scale-[0.98]"
                    >
                      ↻ Next myth ({(featuredIdx % debunked.length) + 1}/{debunked.length})
                    </button>
                  </div>
                </div>
              </section>

              {/* Body-region quick selector */}
              <section aria-label="Quick select by body region" className="pb-2">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-mono text-[11px] font-bold tracking-widest text-slate-500">QUICK SELECT · BODY REGION</h2>
                  {bodyRegion && (
                    <button onClick={() => setBodyRegion(null)} className="font-mono text-[11px] font-bold text-teal-800 underline underline-offset-2 hover:text-teal-600">
                      ✕ CLEAR — SHOW ALL REGIONS
                    </button>
                  )}
                </div>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-3 xl:grid-cols-5">
                  {BODY_REGIONS.map((r) => {
                    const active = bodyRegion === r.id;
                    return (
                      <button
                        key={r.id} type="button" aria-pressed={active}
                        onClick={() => setBodyRegion(active ? null : r.id)}
                        className={`card-lift rounded-2xl border p-3.5 text-left ${active ? 'border-[#0D9488] bg-teal-50 ring-2 ring-teal-600/25' : 'border-slate-200/80 bg-white hover:border-teal-400'}`}
                      >
                        <span className="flex items-center justify-between">
                          <span className="text-[22px]" aria-hidden>{r.icon}</span>
                          <span className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-bold ${active ? 'bg-[#0D9488] text-white' : 'bg-slate-100 text-slate-500'}`}>{regionCounts[r.id] ?? 0}</span>
                        </span>
                        <span className="mt-1.5 block text-[13.5px] font-extrabold leading-tight text-slate-900">{r.label}</span>
                        <span className="mt-0.5 block text-[11.5px] leading-snug text-slate-500">{r.blurb}</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Category pills + verdict filter */}
              <section aria-label="Filter topics" className="pt-3">
                <div className="slim-scroll flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
                  <button onClick={() => setSystemCategory('All')} aria-pressed={systemCategory === 'All'}
                    className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-bold transition active:scale-[0.98] ${systemCategory === 'All' ? 'bg-slate-900 text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-600'}`}>
                    ✦ All topics <span className="font-mono text-[10px] opacity-70">24</span>
                  </button>
                  {SYSTEM_CATEGORIES.map((c) => (
                    <button key={c.id} onClick={() => setSystemCategory(c.id)} aria-pressed={systemCategory === c.id}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-bold transition active:scale-[0.98] ${systemCategory === c.id ? 'bg-[#0D9488] text-white shadow-sm' : 'border border-slate-200 bg-white text-slate-700 hover:border-teal-600'}`}>
                      <span aria-hidden>{c.icon} </span>{c.label} <span className="font-mono text-[10px] opacity-70">{categoryCounts[c.id] ?? 0}</span>
                    </button>
                  ))}
                  <span className="mx-1 hidden w-px shrink-0 bg-slate-200 sm:block" aria-hidden />
                  {([['all', 'All verdicts'], ['debunked', '✕ Debunked'], ['context', '◐ Context'], ['backed', '✓ Backed']] as const).map(([v, label]) => (
                    <button key={v} onClick={() => setVerdictFilter(v)} aria-pressed={verdictFilter === v}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-mono text-[11px] font-bold transition ${verdictFilter === v ? 'bg-slate-900 text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-slate-400'}`}>
                      {label}
                    </button>
                  ))}
                </div>
                <p className="mt-1 font-mono text-[11px] text-slate-400">
                  {filtered.length} OF {MODULES.length} TOPICS
                  {bodyRegion ? ` · ${bodyRegion.toUpperCase()}` : ''}
                  {systemCategory !== 'All' ? ` · ${systemCategory.toUpperCase()}` : ''}
                </p>
              </section>

              {/* Grid */}
              <section className="py-4" aria-label="Symptom topics">
                {filtered.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center">
                    <p className="text-2xl" aria-hidden>⌕</p>
                    <p className="mt-1 font-bold text-slate-800">No topics match those filters.</p>
                    <p className="mt-1 text-sm text-slate-500">Try a shorter word (“burn”, “fever”, “pain”) or clear the filters.</p>
                    <button onClick={clearFilters} className="mt-3 rounded-full bg-[#0D9488] px-4 py-2 text-sm font-bold text-white hover:bg-teal-800">Clear all filters</button>
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-3">
                    {filtered.map((m) => {
                      const v = VERDICT_STYLES[m.verdict];
                      const inSheet = prep.state.selectedSymptoms.includes(m.title);
                      return (
                        <article
                          key={m.id}
                          onClick={() => setSelectedId(m.id)}
                          className="card-lift animate-fade-up group flex cursor-pointer flex-col rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-[22px]" aria-hidden>{m.icon}</span>
                            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${v.badge}`}>{m.verdictLabel}</span>
                          </span>
                          <p className="mt-3 font-mono text-[10px] font-bold tracking-widest text-teal-700">
                            {m.systemCategory.toUpperCase()} · {m.bodyRegion.toUpperCase()}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setSelectedId(m.id); }}
                            className="mt-1 text-left text-[17px] font-extrabold leading-snug tracking-tight text-slate-900 group-hover:text-teal-900"
                          >
                            {m.title}
                          </button>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{m.patientSummary}</p>
                          <p className="mt-3 rounded-xl bg-rose-50 px-3 py-2 text-[13px] leading-relaxed text-rose-950">
                            <strong>Myth:</strong> {m.myth.slice(0, 105)}{m.myth.length > 105 ? '…' : ''}
                          </p>
                          <span className="mt-auto flex items-center justify-between gap-2 pt-4 text-[13px]">
                            <span className="font-mono text-[11px] font-bold text-red-700">🚨 {m.redFlags.length} RED FLAGS</span>
                            <span className="flex items-center gap-2">
                              <button
                                type="button"
                                aria-pressed={inSheet}
                                onClick={(e) => { e.stopPropagation(); prep.toggleSymptom(m.title); if (!inSheet) setDrawerOpen(true); }}
                                className={`rounded-full px-2.5 py-1 text-[11.5px] font-bold transition active:scale-[0.97] ${inSheet ? 'bg-teal-700 text-white' : 'border border-teal-600 bg-teal-50 text-teal-800 hover:bg-[#0D9488] hover:text-white'}`}
                              >
                                {inSheet ? '✓ In sheet' : '+ Add to sheet'}
                              </button>
                              <span className="font-bold text-teal-800">{mode === 'student' ? 'OLDCARTS →' : 'Myth vs Reality →'}</span>
                            </span>
                          </span>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              {/* How it works */}
              <section className="pb-10">
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ['01 · Guess, then check', 'Every Myth Buster hides the verdict until you call “True or Myth?” — then shows evidence confidence and PubMed/OpenFDA sources.'],
                    ['02 · Spot red flags fast', 'A high-visibility “When to Seek Immediate Care” box tops every topic. Red flag present? Get care now — don’t wait.'],
                    ['03 · Arrive prepared', 'Your Doctor Visit Sheet on the right updates live as you explore. One tap exports the PDF to hand your doctor.'],
                  ].map(([t, d]) => (
                    <div key={t} className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
                      <h2 className="font-mono text-[12px] font-bold tracking-wide text-teal-800">{t.toUpperCase()}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
                    </div>
                  ))}
                </div>
                {mode === 'student' && (
                  <p className="animate-pop-in mt-4 rounded-2xl border border-teal-600/30 bg-teal-50 px-4 py-3 text-sm text-teal-950">
                    🎓 <strong>Med Student (OLDCARTS) mode is on:</strong> open any topic to practice Onset, Location, Duration, Character, Aggravating/Relieving, Timing &amp; Severity prompts, differentials, and red-flag reasoning.
                  </p>
                )}
                {hasFilters && (
                  <button onClick={clearFilters} className="mt-4 font-mono text-[11px] font-bold text-teal-800 underline underline-offset-2">✕ CLEAR ALL FILTERS</button>
                )}
              </section>
            </main>
          )}

          {tab === 'explore' && selected && (
            <main>
              <ModuleDetail
                module={selected}
                mode={mode}
                onClose={() => setSelectedId(null)}
                onResearch={gotoResearch}
                onAddToPrep={addToPrep}
              />
            </main>
          )}

          {tab === 'prep' && (
            <main>
              <PrepBuilder prep={prep} />
            </main>
          )}

          {tab === 'research' && (
            <main>
              <ResearchLookup initialQuery={researchQuery} onConsumeInitial={() => setResearchQuery('')} />
            </main>
          )}
        </div>

        {/* Persistent live Doctor Visit Sheet (right column on lg, drawer on mobile) */}
        <div className="lg:sticky lg:top-32 lg:self-start lg:py-4">
          <PrepDrawer prep={prep} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </div>
      </div>

      {/* Mobile floating sheet button */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="no-print fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-slate-900 py-3 pl-4 pr-5 text-sm font-extrabold text-white shadow-xl transition active:scale-[0.97] lg:hidden"
        aria-label={`Open your doctor visit sheet, ${sheetCount} symptoms selected`}
      >
        📋 Doctor Sheet
        <span className="rounded-full bg-[#0D9488] px-2 py-0.5 font-mono text-[11px] font-bold">{sheetCount}</span>
      </button>

      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto max-w-[1440px] space-y-3 px-4 py-6">
          <p className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-950" role="note">
            <strong>{MEDICAL_DISCLAIMER}</strong>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] text-slate-400">
            <span><strong className="text-slate-700">CLEARSYMPTOM</strong> — EDUCATIONAL · ZERO-LOGIN · YOUR PREP NOTES NEVER LEAVE THIS DEVICE UNLESS YOU EXPORT THEM</span>
            <span>PUBMED (NCBI E-UTILITIES) · OPENFDA</span>
            <span>EMERGENCY? CALL YOUR LOCAL EMERGENCY NUMBER NOW</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
