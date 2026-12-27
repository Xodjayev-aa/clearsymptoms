import type { SymptomModule, AudienceMode } from '../types';
import { DisclaimerBox } from './Disclaimer';
import { MythBusterCard } from './MythBusterCard';

interface Props {
  module: SymptomModule;
  mode: AudienceMode;
  onClose: () => void;
  onResearch: (q: string) => void;
  onAddToPrep: (title: string) => void;
}

export function ModuleDetail({ module: m, mode, onClose, onResearch, onAddToPrep }: Props) {
  const isStudent = mode === 'student';
  return (
    <article className="animate-fade-up py-4" aria-label={m.title}>
      <button onClick={onClose} className="mb-4 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-teal-600 hover:text-teal-800">
        ← Back to explorer
      </button>

      <header className="rounded-3xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)] sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-teal-50 text-[22px]" aria-hidden>{m.icon}</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 font-mono text-[11px] font-bold tracking-wide text-teal-800 border border-teal-100">{m.systemCategory.toUpperCase()}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-mono text-[11px] font-semibold text-slate-600">{m.bodyRegion}</span>
          {/* Verdict intentionally hidden here — the Myth Buster below reveals it after a guess */}
          <span className="rounded-full bg-slate-900 px-3 py-1 font-mono text-[11px] font-semibold text-white">
            {isStudent ? 'MED STUDENT · OLDCARTS' : 'PATIENT MODE'}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-[32px] sm:leading-tight">{m.title}</h1>
        <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">{m.patientSummary}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <button
            onClick={() => onAddToPrep(m.title)}
            className="rounded-full bg-[#0D9488] px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.98]"
          >
            📋 Add to Doctor Visit Sheet
          </button>
          <button
            onClick={() => onResearch(m.pubmedQuery)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-teal-600 hover:text-teal-800"
          >
            🔍 Research this on PubMed
          </button>
          <button
            onClick={() => onResearch(m.drugQuery)}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-amber-500 hover:text-amber-800"
          >
            💊 Check drug label (OpenFDA): {m.drugQuery}
          </button>
        </div>
      </header>

      {/* Red flags — always prominent, both modes */}
      <section aria-label="When to seek immediate care" className="mt-5 rounded-3xl border-2 border-red-200 bg-red-50 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-extrabold tracking-tight text-red-800">
          <span aria-hidden>🚨</span> When to Seek Immediate Care — Red Flags
        </h2>
        <p className="mt-1 text-sm text-red-900/80">If any of these are present, seek emergency care or contact a doctor immediately. Do not wait for a routine appointment.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {m.redFlags.map((r) => (
            <li key={r} className="flex gap-2 rounded-xl bg-white/80 px-3 py-2 text-sm font-medium text-red-950 shadow-sm">
              <span aria-hidden className="text-red-600">■</span><span>{r}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-xl bg-amber-50 border border-amber-200 p-3">
          <p className="font-mono text-[11px] font-bold tracking-widest text-amber-800">CONTACT A DOCTOR SOON IF:</p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-amber-950">
            {m.seeDoctorSoon.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      {/* Interactive Myth Buster (guess → reveal verdict) */}
      <div className="mt-5">
        <MythBusterCard module={m} onResearch={onResearch} />
      </div>

      {/* Safe care */}
      <section className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
          <h2 className="font-extrabold tracking-tight text-emerald-900">✓ Safe At-Home Care</h2>
          <ul className="mt-3 space-y-2.5">
            {m.safeHomeCare.map((s) => (
              <li key={s} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-[11px] font-bold text-emerald-700">✓</span>{s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-rose-100 bg-white p-5 shadow-[0_1px_2px_rgba(15,23,42,0.05)]">
          <h2 className="font-extrabold tracking-tight text-rose-800">✕ What to Avoid</h2>
          <ul className="mt-3 space-y-2.5">
            {m.avoid.map((s) => (
              <li key={s} className="flex gap-2 text-sm leading-relaxed text-slate-700"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[11px] font-bold text-rose-600">✕</span>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Student-only OLDCARTS */}
      {isStudent && (
        <section aria-label="OLDCARTS history-taking" className="mt-5 rounded-3xl border-2 border-teal-600 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold tracking-tight text-teal-900">🎓 OLDCARTS — Structured History-Taking Prompts</h2>
            <span className="rounded-full bg-[#0D9488] px-3 py-1 font-mono text-[10px] font-bold text-white">STUDENT MODE ONLY</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">Practice asking each element explicitly. Weak answers here are where real histories fail.</p>
          <dl className="mt-4 overflow-hidden rounded-2xl border border-slate-200">
            <div className="grid border-b border-slate-100 bg-teal-700 px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-white sm:grid-cols-[190px_1fr]">
              <span>OLDCARTS ELEMENT</span><span className="hidden sm:block">ASK THIS / LISTEN FOR</span>
            </div>
            {[
              ['O — Onset', m.student.oldcarts.onset],
              ['L — Location', m.student.oldcarts.location],
              ['D — Duration', m.student.oldcarts.duration],
              ['C — Character', m.student.oldcarts.character],
              ['A/R — Aggravating / Relieving', m.student.oldcarts.aggravatingRelieving],
              ['T — Timing', m.student.oldcarts.timing],
              ['S — Severity', m.student.oldcarts.severity],
            ].map(([k, val]) => (
              <div key={k} className="grid gap-1 border-b border-slate-100 px-4 py-3 last:border-0 sm:grid-cols-[190px_1fr]">
                <dt className="text-sm font-bold text-teal-900">{k}</dt>
                <dd className="text-sm leading-relaxed text-slate-700">{val}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 font-extrabold tracking-tight text-slate-900">Key Differential Categories to Ask About</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {m.student.differentials.map((d) => (
              <li key={d} className="rounded-full border border-teal-100 bg-teal-50 px-3 py-1 text-[13px] font-medium text-teal-950">{d}</li>
            ))}
          </ul>

          <h3 className="mt-6 font-extrabold tracking-tight text-red-800">Clinical Red-Flag Reasoning</h3>
          <ul className="mt-2 space-y-2">
            {m.student.clinicalRedFlagReasoning.map((r) => (
              <li key={r} className="flex gap-2 rounded-xl bg-red-50 px-3 py-2 text-sm leading-relaxed text-red-950"><span aria-hidden>⚠</span>{r}</li>
            ))}
          </ul>

          <h3 className="mt-6 font-extrabold tracking-tight text-slate-900">History-Taking Pearls</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
            {m.student.historyPearls.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      )}

      {!isStudent && (
        <p className="mt-5 rounded-2xl border border-dashed border-teal-300 bg-teal-50 px-4 py-3 text-center text-sm text-teal-900">
          🎓 Medical students: switch to <strong>Medical Student Study Mode</strong> at the top to reveal OLDCARTS prompts, differentials, and clinical red-flag reasoning for this topic.
        </p>
      )}

      <div className="mt-5">
        <DisclaimerBox />
      </div>
    </article>
  );
}
