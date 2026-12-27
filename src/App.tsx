import { useMemo, useState } from 'react';
import { MODULES, CATEGORIES, VERDICT_STYLES } from './data/modules';
import type { AudienceMode, Verdict } from './types';
import { ModuleDetail } from './components/ModuleDetail';
import { PrepBuilder } from './components/PrepBuilder';
import { ResearchLookup } from './components/ResearchLookup';
import { DisclaimerBanner } from './components/Disclaimer';
import { MEDICAL_DISCLAIMER } from './lib/disclaimer';

type Tab = 'explore' | 'prep' | 'research';

export default function App() {
  const [mode, setMode] = useState<AudienceMode>('patient');
  const [tab, setTab] = useState<Tab>('explore');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<string>('All topics');
  const [verdictFilter, setVerdictFilter] = useState<'all' | Verdict>('all');
  const [prepPreselected, setPrepPreselected] = useState<string[]>([]);
  const [researchQuery, setResearchQuery] = useState('');

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return MODULES.filter((m) => {
      if (category !== 'All topics' && m.category !== category) return false;
      if (verdictFilter !== 'all' && m.verdict !== verdictFilter) return false;
      if (!q) return true;
      const hay = `${m.title} ${m.patientSummary} ${m.myth} ${m.reality} ${m.category} ${m.redFlags.join(' ')}`.toLowerCase();
      return hay.includes(q);
    });
  }, [search, category, verdictFilter]);

  const selected = MODULES.find((m) => m.id === selectedId) ?? null;
  const counts = useMemo(() => ({
    debunked: MODULES.filter((m) => m.verdict === 'debunked').length,
    context: MODULES.filter((m) => m.verdict === 'context').length,
    backed: MODULES.filter((m) => m.verdict === 'backed').length,
  }), []);

  const gotoResearch = (q: string) => { setResearchQuery(q); setTab('research'); };
  const addToPrep = (title: string) => {
    setPrepPreselected((p) => (p.includes(title) ? p : [...p, title]));
    setTab('prep');
  };

  const tabBtn = (t: Tab, label: string) =>
    (
      <button
        onClick={() => { setTab(t); if (t !== 'explore') setSelectedId(null); }}
        aria-current={tab === t ? 'page' : undefined}
        className={`rounded-full px-3.5 py-1.5 text-[13px] font-semibold sm:px-4 sm:text-sm ${tab === t ? 'bg-teal-700 text-white' : 'bg-white text-slate-700 border border-slate-300 hover:border-teal-600'}`}
      >
        {label}
      </button>
    );

  return (
    <div className="min-h-screen bg-[#f6f7f5] text-slate-900 antialiased">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
          <button onClick={() => { setTab('explore'); setSelectedId(null); }} className="flex items-center gap-2.5 text-left" aria-label="ClearSymptom home">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-700 text-xl text-white" aria-hidden>✚</span>
            <span>
              <span className="block text-lg font-extrabold leading-none tracking-tight">ClearSymptom</span>
              <span className="block text-[11px] font-medium text-slate-500">Zero login · Private · Evidence-first</span>
            </span>
          </button>

          {/* Audience mode toggle */}
          <div className="ml-auto flex items-center gap-2" role="group" aria-label="Audience mode">
            <span className="hidden text-xs font-semibold text-slate-500 md:block">I am a:</span>
            <div className="flex rounded-full border border-slate-300 bg-slate-100 p-1">
              <button
                onClick={() => setMode('patient')}
                aria-pressed={mode === 'patient'}
                className={`rounded-full px-3 py-1.5 text-[13px] font-bold sm:px-4 ${mode === 'patient' ? 'bg-teal-700 text-white shadow' : 'text-slate-600 hover:text-teal-800'}`}
              >
                🧑 Patient / Everyday Care
              </button>
              <button
                onClick={() => setMode('student')}
                aria-pressed={mode === 'student'}
                className={`rounded-full px-3 py-1.5 text-[13px] font-bold sm:px-4 ${mode === 'student' ? 'bg-slate-900 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                🎓 Medical Student
              </button>
            </div>
          </div>
        </div>
        <div className="border-t border-slate-100">
          <nav className="mx-auto flex max-w-7xl flex-wrap gap-2 px-4 py-2" aria-label="Main">
            {tabBtn('explore', '🔍 Symptom Explorer')}
            {tabBtn('prep', '📋 Doctor Prep Builder')}
            {tabBtn('research', '🔬 PubMed / OpenFDA Lookup')}
            <span className="ml-auto hidden items-center text-xs text-slate-500 lg:flex">
              {mode === 'student' ? 'Study mode: OLDCARTS + differentials revealed' : 'Plain-language mode: reassuring, everyday explanations'}
            </span>
          </nav>
        </div>
      </header>

      {/* Mandatory persistent warning banner */}
      <DisclaimerBanner />

      {tab === 'explore' && !selected && (
        <main>
          {/* Hero */}
          <section className="border-b border-slate-200 bg-[#eef3f1]">
            <div className="mx-auto max-w-7xl px-4 py-8 sm:py-10">
              <p className="text-xs font-bold tracking-widest text-teal-800">HEALTH EDUCATION · MYTH DEBUNKING · DOCTOR-VISIT PREP</p>
              <h1 className="mt-2 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                Unfamiliar symptoms are confusing. ClearSymptom helps you tell myths from medical reality.
              </h1>
              <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">
                ClearSymptom separates viral myths from clinical evidence across 24 symptom topics, shows you safe at-home steps and red flags in plain language — and turns your experience into a structured sheet you can hand to your doctor. Medical students get OLDCARTS history-taking practice on every topic.
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${VERDICT_STYLES.debunked.badge}`}>✕ {counts.debunked} Debunked Myths</span>
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${VERDICT_STYLES.context.badge}`}>◐ {counts.context} Context Matters</span>
                <span className={`rounded-full border px-3 py-1 text-xs font-bold ${VERDICT_STYLES.backed.badge}`}>✓ {counts.backed} Evidence-Backed</span>
                <span className="rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-bold text-slate-700">24 symptom modules · No sign-up</span>
              </div>
            </div>
          </section>

          {/* Filters */}
          <section className="mx-auto max-w-7xl px-4 pt-6" aria-label="Filter topics">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
              <label className="sr-only" htmlFor="topic-search">Search symptoms</label>
              <input
                id="topic-search" value={search} onChange={(e) => setSearch(e.target.value)}
                placeholder="Search symptoms, myths, red flags… e.g. dizziness, antibiotics, burn"
                className="w-full flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-[15px] focus:border-teal-600 focus:outline-none"
              />
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by verdict">
                {([['all', 'All verdicts'], ['debunked', '✕ Debunked'], ['context', '◐ Context'], ['backed', '✓ Backed']] as const).map(([v, label]) => (
                  <button key={v} onClick={() => setVerdictFilter(v)} aria-pressed={verdictFilter === v}
                    className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${verdictFilter === v ? 'bg-slate-900 text-white' : 'border border-slate-300 bg-white text-slate-700 hover:border-slate-500'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
              {CATEGORIES.map((c) => (
                <button key={c} onClick={() => setCategory(c)} aria-pressed={category === c}
                  className={`rounded-full px-3 py-1.5 text-[13px] font-semibold ${category === c ? 'bg-teal-700 text-white' : 'border border-slate-300 bg-white text-slate-700 hover:border-teal-600'}`}>
                  {c}
                </button>
              ))}
              <span className="ml-auto self-center text-sm text-slate-500">{filtered.length} of {MODULES.length} topics</span>
            </div>
          </section>

          {/* Grid */}
          <section className="mx-auto max-w-7xl px-4 py-6" aria-label="Symptom topics">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center">
                <p className="font-semibold text-slate-800">No topics match “{search}”.</p>
                <p className="mt-1 text-sm text-slate-500">Try a shorter word (“burn”, “fever”, “pain”) or clear the filters.</p>
                <button onClick={() => { setSearch(''); setCategory('All topics'); setVerdictFilter('all'); }} className="mt-3 rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white">Clear filters</button>
              </div>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {filtered.map((m) => {
                  const v = VERDICT_STYLES[m.verdict];
                  return (
                    <button
                      key={m.id} onClick={() => setSelectedId(m.id)}
                      className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-sm transition hover:border-teal-500 hover:shadow"
                    >
                      <span className="flex items-start justify-between gap-2">
                        <span className="text-2xl" aria-hidden>{m.icon}</span>
                        <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${v.badge}`}>{m.verdictLabel}</span>
                      </span>
                      <span className="mt-2 text-[11px] font-bold tracking-wide text-teal-800">{m.category.toUpperCase()}</span>
                      <span className="mt-1 text-[17px] font-extrabold leading-snug text-slate-900 group-hover:text-teal-900">{m.title}</span>
                      <span className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">{m.patientSummary}</span>
                      <span className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-[13px] leading-relaxed text-rose-950">
                        <strong>Myth:</strong> {m.myth.slice(0, 110)}{m.myth.length > 110 ? '…' : ''}
                      </span>
                      <span className="mt-3 flex items-center justify-between text-[13px]">
                        <span className="font-bold text-red-700">🚨 {m.redFlags.length} red flags</span>
                        <span className="font-semibold text-teal-800">{mode === 'student' ? 'View + OLDCARTS →' : 'Myth vs Reality →'}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </section>

          {/* How it works */}
          <section className="mx-auto max-w-7xl px-4 pb-10">
            <div className="grid gap-4 md:grid-cols-3">
              {[
                ['1 · Explore honestly', 'Every topic puts the viral claim next to clinical evidence, with a verdict badge — Debunked, Context Matters, or Evidence-Backed — plus safe steps and what to avoid.'],
                ['2 · Spot red flags fast', 'A high-visibility “When to Seek Immediate Care” box sits at the top of every topic. If a red flag is present, the advice is simple: get care now, don’t wait.'],
                ['3 · Arrive prepared', 'Build a Doctor Visit Summary Sheet — symptoms, timeline, severity 1–10, triggers, medicines, allergies, questions — then download PDF/Markdown/text to take along.'],
              ].map(([t, d]) => (
                <div key={t} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <h2 className="font-extrabold text-slate-900">{t}</h2>
                  <p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p>
                </div>
              ))}
            </div>
            {mode === 'student' && (
              <p className="mt-4 rounded-xl border border-teal-600 bg-teal-50 px-4 py-3 text-sm text-teal-950">
                🎓 <strong>Student Study Mode is on:</strong> open any topic to practice OLDCARTS (Onset, Location, Duration, Character, Aggravating/Relieving, Timing, Severity), differential categories, and clinical red-flag reasoning.
              </p>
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
          <PrepBuilder preselected={prepPreselected} onPreselectedConsumed={() => setPrepPreselected([])} />
        </main>
      )}

      {tab === 'research' && (
        <main>
          <ResearchLookup initialQuery={researchQuery} onConsumeInitial={() => setResearchQuery('')} />
        </main>
      )}

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl space-y-3 px-4 py-6">
          <p className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] leading-relaxed text-rose-950" role="note">
            <strong>{MEDICAL_DISCLAIMER}</strong>
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
            <span><strong className="text-slate-800">ClearSymptom</strong> — educational, zero-login, client-side. Your prep notes never leave this device unless you export them.</span>
            <span>Live literature: PubMed (NCBI E-Utilities) · Drug labels: OpenFDA</span>
            <span>In an emergency call your local emergency number immediately.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
