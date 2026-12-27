import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight, Check, ClipboardList, Moon, Plus, RotateCcw, Search, ShieldAlert, Sun,
} from 'lucide-react';
import { MODULES, SYSTEM_CATEGORIES, BODY_REGIONS, VERDICT_STYLES } from './data/modules';
import type { AudienceMode, Verdict } from './types';
import { ModuleDetail } from './components/ModuleDetail';
import { PrepBuilder } from './components/PrepBuilder';
import { PrepDrawer } from './components/PrepDrawer';
import { MythBusterCard } from './components/MythBusterCard';
import { ModuleIcon } from './components/ModuleIcon';
import { useVisitPrep } from './lib/useVisitPrep';
import { ResearchLookup } from './components/ResearchLookup';
import { DisclaimerBanner } from './components/Disclaimer';
import { MEDICAL_DISCLAIMER } from './lib/disclaimer';

type Tab = 'explore' | 'prep' | 'research';
type Theme = 'dark' | 'light';

const SEARCH_EXAMPLES = ['dizziness', 'burn first aid', 'antibiotics', 'headache'];

export default function App() {
  const prep = useVisitPrep();
  const [theme, setTheme] = useState<Theme>('dark');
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

  /* Theme: apply to <html data-theme> + persist */
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('dark', theme === 'dark');
    try { localStorage.setItem('clearsymptom-theme', theme); } catch { /* private mode */ }
  }, [theme]);

  /* Scroll lock while the clinical breakdown modal is open */
  useEffect(() => {
    document.body.style.overflow = selectedId ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [selectedId]);

  /* Keyboard: "/" jumps to search; Escape closes modal, then drawer */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedId) { setSelectedId(null); return; }
      if (e.key === 'Escape' && drawerOpen) { setDrawerOpen(false); return; }
      if (e.key !== '/' || selectedId) return;
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;
      e.preventDefault();
      setTab('explore');
      searchRef.current?.focus();
      window.setTimeout(() => searchRef.current?.focus(), 60);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId, drawerOpen]);

  const debunked = useMemo(() => MODULES.filter((m) => m.verdict === 'debunked'), []);
  const featured = debunked[featuredIdx % debunked.length];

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

  const gotoResearch = (q: string) => { setResearchQuery(q); setTab('research'); setDrawerOpen(false); setSelectedId(null); };
  const addToPrep = (title: string) => { prep.addSymptom(title); setSelectedId(null); setDrawerOpen(true); };
  const clearFilters = () => { setSearch(''); setSystemCategory('All'); setBodyRegion(null); setVerdictFilter('all'); };
  const hasFilters = search.trim() !== '' || systemCategory !== 'All' || bodyRegion !== null || verdictFilter !== 'all';

  const tabBtn = (t: Tab, label: string) => (
    <button
      onClick={() => setTab(t)}
      aria-current={tab === t ? 'page' : undefined}
      className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold transition ${tab === t ? 'bg-raised text-ink shadow-sm ring-1 ring-line-strong' : 'text-dim hover:bg-raised hover:text-ink'}`}
    >
      {label}
    </button>
  );

  const sheetCount = prep.state.selectedSymptoms.length;

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas font-sans text-ink antialiased">
      {/* -- Header (h-16) ----------------------------------- */}
      <header className="sticky top-0 z-30 border-b border-line bg-headerbg backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-3 px-6">
          <button onClick={() => { setTab('explore'); setSelectedId(null); }} className="flex shrink-0 items-center gap-2.5" aria-label="ClearSymptom home">
            <img src="/favicon.svg" alt="" className="h-9 w-9" />
            <span className="hidden font-display text-[17px] font-extrabold tracking-tight text-ink min-[420px]:block">ClearSymptom</span>
          </button>

          <nav className="mx-auto hidden items-center gap-1 lg:flex" aria-label="Main">
            {tabBtn('explore', 'Explore Symptoms')}
            {tabBtn('prep', 'Visit Prep Builder')}
            {tabBtn('research', 'PubMed & FDA Lookup')}
          </nav>

          <div className="ml-auto flex shrink-0 items-center gap-2 lg:ml-0">
            {/* Segmented audience toggle */}
            <div className="flex rounded-full border border-line bg-raised p-1" role="group" aria-label="Audience mode">
              <button
                onClick={() => setMode('patient')}
                aria-pressed={mode === 'patient'}
                aria-label="Patient / Everyday Care"
                className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-all duration-200 ${mode === 'patient' ? 'bg-primary text-white shadow' : 'text-dim hover:text-ink'}`}
              >
                Patient
              </button>
              <button
                onClick={() => setMode('student')}
                aria-pressed={mode === 'student'}
                aria-label="Medical Student Study Mode (OLDCARTS)"
                className={`rounded-full px-3 py-1.5 text-[12.5px] font-bold transition-all duration-200 ${mode === 'student' ? 'bg-ink text-canvas shadow' : 'text-dim hover:text-ink'}`}
              >
                Med Student (OLDCARTS)
              </button>
            </div>

            {/* Doctor Visit Prep Sheet — opens the slide-over drawer on demand */}
            <button
              onClick={() => setDrawerOpen(true)}
              aria-label={`Open doctor visit sheet, ${sheetCount} symptoms selected`}
              className="flex h-9 items-center gap-2 rounded-full border border-primary/40 bg-primary-soft px-3.5 text-[13px] font-bold text-primary-ink transition hover:bg-primary hover:text-white active:scale-[0.97]"
            >
              <ClipboardList size={16} aria-hidden />
              <span className="hidden sm:inline">Prep Sheet</span>
              <span key={sheetCount} className="animate-pop-in rounded-full bg-primary px-1.5 py-0.5 font-mono text-[10px] font-bold text-white tnum">{sheetCount}</span>
            </button>

            {/* Theme toggle */}
            <button
              onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-raised text-dim transition hover:border-primary hover:text-primary-ink active:scale-[0.94]"
            >
              {theme === 'dark' ? <Sun size={17} aria-hidden /> : <Moon size={17} aria-hidden />}
            </button>
          </div>
        </div>
        {/* Mobile nav row */}
        <nav className="flex items-center gap-1 overflow-x-auto border-t border-line px-4 py-1.5 lg:hidden" aria-label="Main mobile">
          {tabBtn('explore', 'Explore Symptoms')}
          {tabBtn('prep', 'Visit Prep Builder')}
          {tabBtn('research', 'PubMed & FDA Lookup')}
        </nav>
      </header>

      {/* Slim medical safety notice */}
      <DisclaimerBanner />

      {/* -- Main canvas (prep sheet is an on-demand drawer, not a column) -- */}
      <div className="mx-auto max-w-[1400px] px-6">
        <div className="min-w-0">
          {tab === 'explore' && (
            <main>
              {/* Hero */}
              <section className="animate-fade-up pt-8">
                <p className="font-mono text-[11px] font-bold tracking-widest text-primary-ink">EVIDENCE, IN PLAIN ENGLISH</p>
                <h1 className="display-tight mt-3 max-w-3xl font-display text-[38px] font-semibold leading-[1.04] text-ink sm:text-[52px]">
                  Symptoms, checked<br className="hidden sm:block" /> against{' '}
                  <em className="font-serif font-medium italic tracking-normal text-primary-ink">evidence.</em>
                </h1>
                <p className="mt-4 max-w-xl text-[16px] leading-[1.7] text-dim">
                  Separate viral remedies from what actually works — then walk into your appointment with a clear, one-page brief. No account. Nothing leaves your device.
                </p>
                <div className="tnum mt-5 flex flex-wrap gap-2 font-mono text-[11px] font-bold">
                  <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.debunked.badge}`}>{counts.debunked} DEBUNKED MYTHS</span>
                  <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.context.badge}`}>{counts.context} CONTEXT MATTERS</span>
                  <span className={`rounded-full border px-3 py-1 ${VERDICT_STYLES.backed.badge}`}>{counts.backed} EVIDENCE-BACKED</span>
                </div>

                {/* Glassmorphic command search */}
                <div className="mt-6 rounded-2xl border border-line-strong bg-surface/70 p-1.5 shadow-lg ring-1 ring-white/5 backdrop-blur-xl">
                  <div className="relative">
                    <Search size={19} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-faint" aria-hidden />
                    <label className="sr-only" htmlFor="topic-search">Search symptoms</label>
                    <input
                      ref={searchRef}
                      id="topic-search" value={search} onChange={(e) => setSearch(e.target.value)}
                      onKeyDown={(e) => { if (e.key === 'Escape') setSearch(''); }}
                      placeholder="Search a symptom, a myth, or a worry..."
                      className="w-full rounded-xl bg-transparent py-3 pl-11 pr-14 text-[15px] text-ink placeholder:text-faint focus:outline-none"
                    />
                    <kbd aria-hidden className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rounded-md border border-line bg-raised px-2 py-0.5 font-mono text-xs font-bold text-faint">/</kbd>
                  </div>
                </div>
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5 text-xs text-faint">
                  <span className="font-mono text-[10px] tracking-wide">TRY:</span>
                  {SEARCH_EXAMPLES.map((ex) => (
                    <button key={ex} onClick={() => setSearch(ex)} className="rounded-full border border-line bg-surface px-2.5 py-1 font-medium text-dim transition hover:border-primary hover:text-primary-ink">{ex}</button>
                  ))}
                  <span className="ml-auto hidden font-mono text-[10px] tracking-wide sm:block">PRESS / TO SEARCH</span>
                </div>
              </section>

              {/* Body-system cards (5-column) */}
              <section aria-label="Quick select by body system" className="pt-8">
                <div className="flex items-baseline justify-between gap-3">
                  <h2 className="font-mono text-[11px] font-bold tracking-widest text-faint">START WITH A BODY SYSTEM</h2>
                  {bodyRegion && (
                    <button onClick={() => setBodyRegion(null)} className="font-mono text-[11px] font-bold text-primary-ink underline underline-offset-2 hover:text-primary">
                      CLEAR FILTER
                    </button>
                  )}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-5">
                  {BODY_REGIONS.map((r) => {
                    const active = bodyRegion === r.id;
                    return (
                      <button
                        key={r.id} type="button" aria-pressed={active}
                        onClick={() => setBodyRegion(active ? null : r.id)}
                        className={`rounded-3xl border p-4 text-left transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg active:scale-[0.98] ${active ? 'border-primary bg-primary-soft ring-2 ring-primary/30' : 'border-line bg-surface hover:border-primary/50'}`}
                      >
                        <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${active ? 'bg-primary text-white' : 'bg-primary-soft text-primary-ink'}`}>
                          <ModuleIcon iconKey={r.icon} size={19} />
                        </span>
                        <span className="mt-3 block font-display text-[14px] font-extrabold leading-tight tracking-tight text-ink">{r.label}</span>
                        <span className="mt-1 block text-[11.5px] leading-snug text-faint">{r.blurb}</span>
                        <span className="mt-2 block font-mono text-[10px] font-bold text-faint">{regionCounts[r.id] ?? 0} TOPICS</span>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Featured Myth Check */}
              <section className="pt-8" aria-label="Featured myth check">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="font-mono text-[11px] font-bold tracking-widest text-faint">ONE MYTH, CHECKED</h2>
                  <button
                    onClick={() => setFeaturedIdx((i) => i + 1)}
                    className="flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-[11px] font-bold text-dim transition hover:border-primary hover:text-primary-ink active:scale-[0.97]"
                  >
                    <RotateCcw size={12} aria-hidden /> NEXT MYTH ({(featuredIdx % debunked.length) + 1}/{debunked.length})
                  </button>
                </div>
                <MythBusterCard key={featured.id} module={featured} onResearch={gotoResearch} />
              </section>

              {/* Category pills + verdict */}
              <section aria-label="Filter topics" className="pt-8">
                <div className="slim-scroll flex gap-1.5 overflow-x-auto pb-1" role="group" aria-label="Filter by category">
                  <button onClick={() => setSystemCategory('All')} aria-pressed={systemCategory === 'All'}
                    className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-bold transition active:scale-[0.98] ${systemCategory === 'All' ? 'bg-ink text-canvas shadow-sm' : 'border border-line bg-surface text-dim hover:border-primary hover:text-ink'}`}>
                    All topics <span className="font-mono text-[10px] opacity-70">24</span>
                  </button>
                  {SYSTEM_CATEGORIES.map((c) => (
                    <button key={c.id} onClick={() => setSystemCategory(c.id)} aria-pressed={systemCategory === c.id}
                      className={`flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-bold transition active:scale-[0.98] ${systemCategory === 'All' ? '' : ''} ${systemCategory === c.id ? 'bg-primary text-white shadow-sm' : 'border border-line bg-surface text-dim hover:border-primary hover:text-ink'}`}>
                      <ModuleIcon iconKey={c.icon} size={15} /> {c.label} <span className="font-mono text-[10px] opacity-70">{categoryCounts[c.id] ?? 0}</span>
                    </button>
                  ))}
                  <span className="mx-1 hidden w-px shrink-0 bg-line-strong sm:block" aria-hidden />
                  {([['all', 'All verdicts'], ['debunked', 'Debunked'], ['context', 'Context'], ['backed', 'Backed']] as const).map(([v, label]) => (
                    <button key={v} onClick={() => setVerdictFilter(v)} aria-pressed={verdictFilter === v}
                      className={`shrink-0 whitespace-nowrap rounded-full px-3 py-2 font-mono text-[11px] font-bold transition ${verdictFilter === v ? 'bg-ink text-canvas' : 'border border-line bg-surface text-dim hover:border-line-strong hover:text-ink'}`}>
                      {label}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 font-mono text-[11px] tracking-wide text-faint">
                  {filtered.length} OF {MODULES.length} TOPICS{bodyRegion ? ` / ${bodyRegion.toUpperCase()}` : ''}{systemCategory !== 'All' ? ` / ${systemCategory.toUpperCase()}` : ''}
                </p>
              </section>

              {/* Symptom cards — spacious 2-column grid */}
              <section className="py-5" aria-label="Symptom topics">
                {filtered.length === 0 ? (
                  <div className="rounded-3xl border border-dashed border-line-strong bg-surface px-4 py-12 text-center">
                    <Search size={26} className="mx-auto text-faint" aria-hidden />
                    <p className="mt-2 font-display font-bold text-ink">No topics match those filters.</p>
                    <p className="mt-1 text-sm text-dim">Try a shorter word (“burn”, “fever”, “pain”) or clear the filters.</p>
                    <button onClick={clearFilters} className="mt-4 rounded-full bg-primary px-4 py-2 text-sm font-bold text-white transition hover:bg-primary-strong">Clear all filters</button>
                  </div>
                ) : (
                  <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                    {filtered.map((m) => {
                      const v = VERDICT_STYLES[m.verdict];
                      const inSheet = prep.state.selectedSymptoms.includes(m.title);
                      return (
                        <article
                          key={m.id}
                          onClick={() => setSelectedId(m.id)}
                          className="group animate-fade-up flex cursor-pointer flex-col rounded-3xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg"
                        >
                          <span className="flex items-start justify-between gap-2">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary-soft text-primary-ink">
                              <ModuleIcon iconKey={m.icon} size={23} />
                            </span>
                            <span className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${v.badge}`}>{m.verdictLabel}</span>
                          </span>
                          <p className="mt-4 font-mono text-[10px] font-bold tracking-widest text-faint">
                            {m.systemCategory.toUpperCase()} / {m.bodyRegion.toUpperCase()}
                          </p>
                          <button
                            type="button"
                            onClick={(e) => { e.stopPropagation(); setSelectedId(m.id); }}
                            className="mt-1.5 text-left font-display text-[18px] font-extrabold leading-snug tracking-tight text-ink transition group-hover:text-primary-ink"
                          >
                            {m.title}
                          </button>
                          <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-dim">{m.patientSummary}</p>
                          <p className="mt-4 rounded-2xl border border-danger/15 bg-danger-soft px-3.5 py-2.5 text-[13px] leading-relaxed text-dim">
                            <span className="font-bold text-danger">Myth:</span> {m.myth.slice(0, 105)}{m.myth.length > 105 ? '...' : ''}
                          </p>
                          <span className="mt-auto flex items-center justify-between gap-2 pt-5 text-[13px]">
                            <span className="flex items-center gap-1.5 font-mono text-[11px] font-bold text-danger">
                              <ShieldAlert size={14} aria-hidden /> {m.redFlags.length} RED FLAGS
                            </span>
                            <span className="flex items-center gap-2.5">
                              <button
                                type="button" aria-pressed={inSheet} aria-label={inSheet ? `Remove ${m.title} from sheet` : `Add ${m.title} to sheet`}
                                onClick={(e) => { e.stopPropagation(); prep.toggleSymptom(m.title); }}
                                className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[12px] font-bold transition active:scale-[0.96] ${inSheet ? 'bg-primary text-white' : 'border border-primary/50 bg-primary-soft text-primary-ink hover:bg-primary hover:text-white'}`}
                              >
                                {inSheet ? <Check size={13} strokeWidth={3} aria-hidden /> : <Plus size={13} strokeWidth={3} aria-hidden />}
                                {inSheet ? 'In sheet' : 'Add to sheet'}
                              </button>
                              <span className="flex items-center gap-1 font-bold text-primary-ink">
                                {mode === 'student' ? 'OLDCARTS' : 'Breakdown'} <ArrowRight size={15} aria-hidden />
                              </span>
                            </span>
                          </span>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>

              <section className="pb-10">
                <div className="grid gap-4 md:grid-cols-3">
                  {[
                    ['01', 'Guess, then check', 'Every Myth Check hides the verdict until you call True or Myth — then shows evidence confidence and PubMed/OpenFDA sources.'],
                    ['02', 'Spot red flags fast', 'A high-visibility red-flag panel tops every clinical breakdown. Red flag present? Get care now — do not wait.'],
                    ['03', 'Arrive prepared', 'Tap Prep Sheet (top right) anytime. It fills in as you explore, and exports to a one-page PDF for your doctor.'],
                  ].map(([n, t, d]) => (
                    <div key={t} className="rounded-3xl border border-line bg-surface p-5">
                      <p className="font-mono text-[11px] font-bold tracking-widest text-primary-ink">{n}</p>
                      <h2 className="mt-1.5 font-display font-extrabold tracking-tight text-ink">{t}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-dim">{d}</p>
                    </div>
                  ))}
                </div>
                {mode === 'student' && (
                  <p className="animate-pop-in mt-4 flex items-start gap-2.5 rounded-2xl border border-primary/30 bg-primary-soft px-4 py-3 text-sm text-primary-ink">
                    <ModuleIcon iconKey="Brain" size={17} className="mt-0.5 shrink-0" />
                    <span><strong>Med Student (OLDCARTS) mode is on:</strong> open any topic for Onset, Location, Duration, Character, Aggravating/Relieving, Timing and Severity prompts, differentials, and red-flag reasoning.</span>
                  </p>
                )}
                {hasFilters && (
                  <button onClick={clearFilters} className="mt-4 font-mono text-[11px] font-bold text-primary-ink underline underline-offset-2">CLEAR ALL FILTERS</button>
                )}
              </section>
            </main>
          )}

          {tab === 'prep' && (
            <main><PrepBuilder prep={prep} /></main>
          )}

          {tab === 'research' && (
            <main><ResearchLookup initialQuery={researchQuery} onConsumeInitial={() => setResearchQuery('')} /></main>
          )}
        </div>

        {/* Right sticky column (32%) — Doctor Visit Prep Sheet */}
        <div className="lg:sticky lg:top-24 lg:w-[32%] lg:min-w-[350px] lg:shrink-0 lg:self-start lg:pt-8">
          <PrepDrawer prep={prep} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
        </div>
      </div>

      {/* Clinical Breakdown modal */}
      {selected && (
        <ModuleDetail
          module={selected}
          mode={mode}
          onClose={() => setSelectedId(null)}
          onResearch={gotoResearch}
          onAddToPrep={addToPrep}
        />
      )}

      {/* Mobile floating sheet button */}
      <button
        onClick={() => setDrawerOpen(true)}
        className="no-print fixed bottom-4 right-4 z-40 flex items-center gap-2 rounded-full bg-ink py-3 pl-4 pr-5 text-sm font-extrabold text-canvas shadow-xl transition active:scale-[0.97] lg:hidden"
        aria-label={`Open your doctor visit sheet, ${sheetCount} symptoms selected`}
      >
        <ClipboardList size={18} aria-hidden /> Doctor Sheet
        <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[11px] font-bold text-white">{sheetCount}</span>
      </button>

      <footer className="border-t border-line bg-surface">
        <div className="mx-auto max-w-[1400px] space-y-3 px-6 py-6">
          <p className="rounded-2xl border border-warn/25 bg-warn-soft px-4 py-3 text-[12.5px] leading-relaxed text-warn-ink" role="note">
            <strong>{MEDICAL_DISCLAIMER}</strong>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10.5px] tracking-wide text-faint">
            <span>CLEARSYMPTOM — EDUCATIONAL / ZERO-LOGIN / ON-DEVICE</span>
            <span>PUBMED (NCBI E-UTILITIES) / OPENFDA</span>
            <span>EMERGENCY? CALL YOUR LOCAL EMERGENCY NUMBER NOW</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
