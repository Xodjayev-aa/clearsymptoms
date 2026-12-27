import { ArrowLeft, BookOpen, CheckCircle2, Pill, Plus, ShieldAlert, X, XCircle } from 'lucide-react';
import type { SymptomModule, AudienceMode } from '../types';
import { DisclaimerBox } from './Disclaimer';
import { MythBusterCard } from './MythBusterCard';
import { ModuleIcon } from './ModuleIcon';

interface Props {
  module: SymptomModule;
  mode: AudienceMode;
  onClose: () => void;
  onResearch: (q: string) => void;
  onAddToPrep: (title: string) => void;
}

/** Magazine-quality Clinical Breakdown modal/drawer for a symptom module. */
export function ModuleDetail({ module: m, mode, onClose, onResearch, onAddToPrep }: Props) {
  const isStudent = mode === 'student';
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-label={m.title}>
      <button aria-label="Close clinical breakdown" onClick={onClose} className="animate-fade-in absolute inset-0 bg-black/60 backdrop-blur-[3px]" />
      <article className="animate-modal-in slim-scroll relative max-h-[94vh] w-full max-w-5xl overflow-y-auto rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl">
        {/* Sticky modal header */}
        <div className="sticky top-0 z-10 flex items-center gap-3 border-b border-line bg-surface/85 px-5 py-3 backdrop-blur-xl sm:px-7">
          <button onClick={onClose} autoFocus className="flex items-center gap-1.5 rounded-full border border-line bg-raised px-3 py-1.5 text-[13px] font-semibold text-dim transition hover:border-primary hover:text-primary-ink">
            <ArrowLeft size={15} aria-hidden /> Explorer
          </button>
          <p className="hidden min-w-0 flex-1 truncate font-mono text-[11px] font-semibold tracking-wide text-faint md:block">
            {m.systemCategory.toUpperCase()} / {m.bodyRegion.toUpperCase()}
          </p>
          <span className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold tracking-wide ${isStudent ? 'bg-ink text-canvas' : 'bg-primary-soft text-primary-ink'}`}>
            {isStudent ? 'MED STUDENT / OLDCARTS' : 'PATIENT MODE'}
          </span>
          <button onClick={onClose} aria-label="Close" className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-raised text-dim transition hover:border-danger hover:text-danger">
            <X size={17} aria-hidden />
          </button>
        </div>

        <div className="px-5 py-6 sm:px-7 sm:py-7">
          {/* Magazine header */}
          <header>
            <div className="flex items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-primary/25 bg-primary-soft text-primary-ink">
                <ModuleIcon iconKey={m.icon} size={26} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold tracking-widest text-primary-ink">
                  {m.systemCategory.toUpperCase()} / {m.bodyRegion.toUpperCase()}
                </p>
                <h1 className="mt-1 font-display text-2xl font-extrabold leading-tight tracking-tight text-ink sm:text-[32px]">{m.title}</h1>
              </div>
            </div>
            <p className="mt-4 max-w-3xl text-[15px] leading-relaxed text-dim">{m.patientSummary}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <button onClick={() => onAddToPrep(m.title)} className="flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-strong active:scale-[0.98]">
                <Plus size={16} strokeWidth={2.6} aria-hidden /> Add to Doctor Visit Sheet
              </button>
              <button onClick={() => onResearch(m.pubmedQuery)} className="flex items-center gap-2 rounded-full border border-line bg-raised px-4 py-2.5 text-sm font-semibold text-dim transition hover:border-primary hover:text-primary-ink">
                <BookOpen size={15} aria-hidden /> Research on PubMed
              </button>
              <button onClick={() => onResearch(m.drugQuery)} className="flex items-center gap-2 rounded-full border border-line bg-raised px-4 py-2.5 text-sm font-semibold text-dim transition hover:border-warn hover:text-warn-ink">
                <Pill size={15} aria-hidden /> OpenFDA: {m.drugQuery}
              </button>
            </div>
          </header>

          {/* Myth vs Reality + Test Your Instinct */}
          <div className="mt-6">
            <MythBusterCard module={m} onResearch={onResearch} />
          </div>

          {/* Safe home care vs red-flag warnings */}
          <section className="mt-5 grid gap-4 lg:grid-cols-2" aria-label="Safe care and red flags">
            <div className="rounded-3xl border border-good/20 bg-good-soft p-5">
              <h2 className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-tight text-good">
                <CheckCircle2 size={18} aria-hidden /> Safe Home Care
              </h2>
              <ul className="mt-3 space-y-2.5">
                {m.safeHomeCare.map((s) => (
                  <li key={s} className="flex gap-2 text-sm leading-relaxed text-dim">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-good" aria-hidden />{s}
                  </li>
                ))}
              </ul>
              <h3 className="mt-5 font-display text-[13px] font-extrabold tracking-tight text-danger">What to Avoid</h3>
              <ul className="mt-2 space-y-2.5">
                {m.avoid.map((s) => (
                  <li key={s} className="flex gap-2 text-sm leading-relaxed text-dim">
                    <XCircle size={16} className="mt-0.5 shrink-0 text-danger" aria-hidden />{s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border-2 border-danger/30 bg-danger-soft p-5" aria-label="When to seek immediate care">
              <h2 className="flex items-center gap-2 font-display text-[15px] font-extrabold tracking-tight text-danger">
                <ShieldAlert size={19} aria-hidden /> Red-Flag Doctor Warning Signs
              </h2>
              <p className="mt-1 font-mono text-[10px] font-bold tracking-widest text-danger/80">WHEN TO SEEK IMMEDIATE CARE</p>
              <p className="mt-2 text-sm leading-relaxed text-dim">
                If any of these are present, seek emergency care or contact a doctor immediately. Do not wait for a routine appointment.
              </p>
              <ul className="mt-3 space-y-2">
                {m.redFlags.map((r) => (
                  <li key={r} className="flex gap-2 rounded-xl border border-danger/15 bg-surface/70 px-3 py-2 text-sm font-medium leading-relaxed text-ink">
                    <ShieldAlert size={15} className="mt-0.5 shrink-0 text-danger" aria-hidden />{r}
                  </li>
                ))}
              </ul>
              <div className="mt-4 rounded-xl border border-warn/25 bg-warn-soft p-3">
                <p className="font-mono text-[10px] font-bold tracking-widest text-warn-ink">CONTACT A DOCTOR SOON IF:</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-dim">
                  {m.seeDoctorSoon.map((s) => <li key={s}>{s}</li>)}
                </ul>
              </div>
            </div>
          </section>

          {/* Student-only OLDCARTS */}
          {isStudent && (
            <section aria-label="OLDCARTS history-taking" className="mt-5 rounded-3xl border border-primary/30 bg-surface p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-lg font-extrabold tracking-tight text-primary-ink">OLDCARTS — Structured History-Taking Prompts</h2>
                <span className="rounded-full bg-primary px-3 py-1 font-mono text-[10px] font-bold text-white">STUDENT MODE ONLY</span>
              </div>
              <p className="mt-1 text-sm text-dim">Practice asking each element explicitly. Weak answers here are where real histories fail.</p>
              <dl className="mt-4 overflow-hidden rounded-2xl border border-line">
                <div className="grid border-b border-line bg-primary px-4 py-2 font-mono text-[10px] font-bold tracking-widest text-white sm:grid-cols-[190px_1fr]">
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
                  <div key={k} className="grid gap-1 border-b border-line px-4 py-3 last:border-0 sm:grid-cols-[190px_1fr]">
                    <dt className="text-sm font-bold text-primary-ink">{k}</dt>
                    <dd className="text-sm leading-relaxed text-dim">{val}</dd>
                  </div>
                ))}
              </dl>

              <h3 className="mt-6 font-display font-extrabold tracking-tight text-ink">Key Differential Categories to Ask About</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {m.student.differentials.map((d) => (
                  <li key={d} className="rounded-full border border-primary/25 bg-primary-soft px-3 py-1 text-[13px] font-medium text-primary-ink">{d}</li>
                ))}
              </ul>

              <h3 className="mt-6 font-display font-extrabold tracking-tight text-danger">Clinical Red-Flag Reasoning</h3>
              <ul className="mt-2 space-y-2">
                {m.student.clinicalRedFlagReasoning.map((r) => (
                  <li key={r} className="flex gap-2 rounded-xl bg-danger-soft px-3 py-2 text-sm leading-relaxed text-dim">
                    <ShieldAlert size={15} className="mt-0.5 shrink-0 text-danger" aria-hidden />{r}
                  </li>
                ))}
              </ul>

              <h3 className="mt-6 font-display font-extrabold tracking-tight text-ink">History-Taking Pearls</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-dim">
                {m.student.historyPearls.map((p) => <li key={p}>{p}</li>)}
              </ul>
            </section>
          )}

          {!isStudent && (
            <p className="mt-5 rounded-2xl border border-dashed border-primary/40 bg-primary-soft px-4 py-3 text-center text-sm text-primary-ink">
              Med students: switch to <strong>Medical Student Study Mode</strong> at the top to reveal OLDCARTS prompts, differentials, and clinical red-flag reasoning for this topic.
            </p>
          )}

          <div className="mt-5">
            <DisclaimerBox />
          </div>
        </div>
      </article>
    </div>
  );
}
