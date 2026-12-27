import type { SymptomModule, AudienceMode } from '../types';
import { VERDICT_STYLES } from '../data/modules';
import { DisclaimerBox } from './Disclaimer';

interface Props {
  module: SymptomModule;
  mode: AudienceMode;
  onClose: () => void;
  onResearch: (q: string) => void;
  onAddToPrep: (title: string) => void;
}

export function ModuleDetail({ module: m, mode, onClose, onResearch, onAddToPrep }: Props) {
  const v = VERDICT_STYLES[m.verdict];
  const isStudent = mode === 'student';
  return (
    <article className="mx-auto max-w-5xl px-4 py-6" aria-label={m.title}>
      <button onClick={onClose} className="mb-4 rounded-full border border-slate-300 bg-white px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50">
        ← Back to explorer
      </button>

      <header className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-3xl" aria-hidden>{m.icon}</span>
          <span className="rounded-full bg-teal-50 px-3 py-1 text-xs font-semibold text-teal-800 border border-teal-200">{m.category}</span>
          <span className={`rounded-full px-3 py-1 text-xs font-bold border ${v.badge}`}>{m.verdictLabel}</span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            {isStudent ? 'Medical Student Study Mode' : 'Patient / Everyday Care'}
          </span>
        </div>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{m.title}</h1>
        <p className="mt-3 leading-relaxed text-slate-700">{m.patientSummary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            onClick={() => onAddToPrep(m.title)}
            className="rounded-full bg-teal-700 px-4 py-2 text-sm font-semibold text-white hover:bg-teal-800"
          >
            + Add to Doctor Prep Sheet
          </button>
          <button
            onClick={() => onResearch(m.pubmedQuery)}
            className="rounded-full border border-teal-700 bg-white px-4 py-2 text-sm font-semibold text-teal-800 hover:bg-teal-50"
          >
            🔍 Research this on PubMed
          </button>
          <button
            onClick={() => onResearch(m.drugQuery)}
            className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            💊 Check drug label (OpenFDA): {m.drugQuery}
          </button>
        </div>
      </header>

      {/* Red flags — always prominent, both modes */}
      <section aria-label="When to seek immediate care" className="mt-5 rounded-2xl border-2 border-red-300 bg-red-50 p-5 sm:p-6">
        <h2 className="flex items-center gap-2 text-lg font-extrabold text-red-800">
          <span aria-hidden>🚨</span> When to Seek Immediate Care — Red Flags
        </h2>
        <p className="mt-1 text-sm text-red-900/80">If any of these are present, seek emergency care or contact a doctor immediately. Do not wait for a routine appointment.</p>
        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
          {m.redFlags.map((r) => (
            <li key={r} className="flex gap-2 rounded-lg bg-white/70 px-3 py-2 text-sm font-medium text-red-950">
              <span aria-hidden className="text-red-600">■</span><span>{r}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 rounded-lg bg-amber-50 border border-amber-200 p-3">
          <p className="text-xs font-bold tracking-wide text-amber-800">CONTACT A DOCTOR SOON IF:</p>
          <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-amber-950">
            {m.seeDoctorSoon.map((s) => <li key={s}>{s}</li>)}
          </ul>
        </div>
      </section>

      {/* Myth vs Reality */}
      <section aria-label="Myth versus reality" className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border-2 border-rose-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold text-rose-800">What People Say</h2>
            <span className="rounded-full bg-rose-600 px-2.5 py-0.5 text-[11px] font-bold text-white">COMMON MYTH</span>
          </div>
          <p className="mt-3 text-[15px] italic leading-relaxed text-slate-800">“{m.myth}”</p>
          <p className="mt-3 rounded-lg bg-rose-50 px-3 py-2 text-xs leading-relaxed text-rose-900">{m.mythSourceNote}</p>
        </div>
        <div className="rounded-2xl border-2 border-emerald-200 bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-extrabold text-emerald-800">What Clinical Evidence Says</h2>
            <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${v.badge}`}>{m.verdictLabel}</span>
          </div>
          <p className="mt-3 text-[15px] font-semibold leading-relaxed text-slate-900">{m.reality}</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">{m.realityDetail}</p>
          <p className="mt-3 rounded-lg bg-emerald-50 px-3 py-2 text-[13px] leading-relaxed text-emerald-950">
            <strong>In everyday terms:</strong> {m.everydayMeaning}
          </p>
        </div>
      </section>

      {/* Safe care */}
      <section className="mt-5 grid gap-4 md:grid-cols-2">
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
          <h2 className="font-extrabold text-emerald-900">✓ Safe At-Home Care</h2>
          <ul className="mt-3 space-y-2">
            {m.safeHomeCare.map((s) => (
              <li key={s} className="flex gap-2 text-sm leading-relaxed text-slate-800"><span className="font-bold text-emerald-700">✓</span>{s}</li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl border border-rose-200 bg-rose-50/60 p-5">
          <h2 className="font-extrabold text-rose-900">✕ What to Avoid</h2>
          <ul className="mt-3 space-y-2">
            {m.avoid.map((s) => (
              <li key={s} className="flex gap-2 text-sm leading-relaxed text-slate-800"><span className="font-bold text-rose-600">✕</span>{s}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Student-only OLDCARTS */}
      {isStudent && (
        <section aria-label="OLDCARTS history-taking" className="mt-5 rounded-2xl border-2 border-teal-600 bg-white p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-lg font-extrabold text-teal-900">🎓 OLDCARTS — Structured History-Taking Prompts</h2>
            <span className="rounded-full bg-teal-700 px-3 py-1 text-[11px] font-bold text-white">STUDENT MODE ONLY</span>
          </div>
          <p className="mt-1 text-sm text-slate-600">Practice asking each element explicitly. Weak answers here are where real histories fail.</p>
          <dl className="mt-4 overflow-hidden rounded-xl border border-slate-200">
            <div className="grid border-b border-slate-100 bg-teal-700 px-4 py-2 text-[11px] font-bold tracking-widest text-white sm:grid-cols-[180px_1fr]">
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
              <div key={k} className="grid gap-1 border-b border-slate-100 px-4 py-3 last:border-0 sm:grid-cols-[180px_1fr]">
                <dt className="text-sm font-bold text-teal-900">{k}</dt>
                <dd className="text-sm leading-relaxed text-slate-700">{val}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-6 font-extrabold text-slate-900">Key Differential Categories to Ask About</h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {m.student.differentials.map((d) => (
              <li key={d} className="rounded-full border border-teal-200 bg-teal-50 px-3 py-1 text-[13px] font-medium text-teal-950">{d}</li>
            ))}
          </ul>

          <h3 className="mt-6 font-extrabold text-red-800">Clinical Red-Flag Reasoning</h3>
          <ul className="mt-2 space-y-2">
            {m.student.clinicalRedFlagReasoning.map((r) => (
              <li key={r} className="flex gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm leading-relaxed text-red-950"><span aria-hidden>⚠</span>{r}</li>
            ))}
          </ul>

          <h3 className="mt-6 font-extrabold text-slate-900">History-Taking Pearls</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
            {m.student.historyPearls.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </section>
      )}

      {!isStudent && (
        <p className="mt-5 rounded-xl border border-dashed border-teal-300 bg-teal-50 px-4 py-3 text-center text-sm text-teal-900">
          🎓 Medical students: switch to <strong>Medical Student Study Mode</strong> at the top to reveal OLDCARTS prompts, differentials, and clinical red-flag reasoning for this topic.
        </p>
      )}

      <div className="mt-5">
        <DisclaimerBox />
      </div>
    </article>
  );
}
