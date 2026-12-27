import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, ClipboardList, Copy, Eraser, FileDown, Plus, X } from 'lucide-react';
import { MODULES } from '../data/modules';
import type { VisitPrep } from '../lib/useVisitPrep';
import { downloadText } from '../lib/visitSummary';
import { downloadVisitPdf } from '../lib/pdf';
import { MEDICAL_DISCLAIMER } from '../lib/disclaimer';
import { ModuleIcon } from './ModuleIcon';

const DURATION_SUGGESTIONS = [
  'Started today', '2–3 days', 'About a week', '2–3 weeks', 'About a month', 'Several months', 'Comes and goes',
];
const TRIGGER_SUGGESTIONS = [
  'After meals', 'At night', 'Standing up', 'Exercise', 'Hot/cold weather',
  'Stress', 'Missed meals', 'New medicine', 'Caffeine/alcohol', 'Pollen/dust',
];

interface Props {
  prep: VisitPrep;
  open: boolean;
  onClose: () => void;
}

export function severityWord(v: number) {
  return v <= 3 ? 'mild' : v <= 6 ? 'moderate' : v <= 8 ? 'severe' : 'worst imaginable';
}

/**
 * Your doctor sheet — a temporary slide-over drawer (all viewports).
 * Hidden until opened from the header button / floating button; closes via
 * scrim tap, the X button, or Escape. Secondary tools belong in drawers,
 * not persistent sidebars, so the main canvas stays clean.
 */
export function PrepDrawer({ prep, open, onClose }: Props) {
  const { state, setField, toggleSymptom, toggleTrigger, clearAll, summary, text, markdown } = prep;
  const [copied, setCopied] = useState(false);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  useEffect(() => { if (open) closeRef.current?.focus(); }, [open]);
  const [addFilter, setAddFilter] = useState('');

  const copySummary = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const candidates = MODULES.filter(
    (m) => !state.selectedSymptoms.includes(m.title) && m.title.toLowerCase().includes(addFilter.toLowerCase()),
  ).slice(0, 8);

  const inputCls =
    'w-full rounded-xl border border-line bg-inputbg px-3 py-2.5 text-[13px] text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';
  const labelCls = 'mb-1.5 block text-[13px] font-bold text-ink';

  return (
    <>
      {open && (
        <button
          aria-label="Close doctor visit sheet"
          onClick={onClose}
          className="no-print animate-fade-in fixed inset-0 z-40 bg-black/60 backdrop-blur-[3px]"
        />
      )}

      <aside
        aria-label="Your doctor sheet"
        data-testid="prep-drawer"
        data-open={open ? 'true' : 'false'}
        className={[
          'no-print z-50 flex flex-col overflow-hidden border-l border-line bg-surface shadow-2xl transition-[transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]',
          'fixed inset-y-0 right-0 w-full max-w-md',
          open ? 'visible translate-x-0' : 'invisible translate-x-full',
        ].join(' ')}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-2 border-b border-line px-5 py-4">
          <div>
            <h2 className="flex items-center gap-2 font-display text-[16px] font-extrabold tracking-tight text-ink">
              <ClipboardList size={19} className="text-primary-ink" aria-hidden /> Your doctor sheet
            </h2>
            <p className="mt-1 text-[12.5px] leading-relaxed text-dim">
              A one-page summary to hand to your doctor. It fills in as you browse, and never leaves your device.
            </p>
            <p className="mt-1.5 flex items-center gap-2 font-mono text-[10px] tracking-wide text-faint">
              <span className="rounded-full bg-primary px-2 py-0.5 font-bold text-white">{state.selectedSymptoms.length} selected</span>
              Preview is at the bottom
            </p>
          </div>
          <button ref={closeRef} onClick={onClose} aria-label="Close sheet" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-raised text-dim transition hover:border-danger/50 hover:text-danger">
            <X size={15} aria-hidden />
          </button>
        </div>

        <div className="slim-scroll min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Symptoms */}
          <div>
            <span className={labelCls}>1. Your symptoms</span>
            {state.selectedSymptoms.length === 0 ? (
              <div className="rounded-xl border border-dashed border-line-strong bg-raised px-3.5 py-3">
                <p className="font-display text-[13.5px] font-bold text-dim">Nothing here yet.</p>
                <p className="mt-0.5 text-[13px] leading-relaxed text-faint">
                  Tap + Add on any symptom that sounds familiar and it will appear here. When you are ready, download a one-page PDF for your doctor.
                </p>
              </div>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {state.selectedSymptoms.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-primary py-1 pl-2.5 pr-1.5 text-[12px] font-semibold text-white">
                    {t}
                    <button type="button" aria-label={`Remove ${t}`} onClick={() => toggleSymptom(t)} className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-white/20 p-0.5 transition hover:bg-white/40">
                      <X size={11} strokeWidth={3} aria-hidden />
                    </button>
                  </span>
                ))}
              </div>
            )}
            <input
              aria-label="Filter symptoms to add"
              value={addFilter} onChange={(e) => setAddFilter(e.target.value)}
              placeholder="Search symptoms to add"
              className={`${inputCls} mt-2.5`}
            />
            {candidates.length > 0 && (
              <div className="mt-1.5 space-y-1">
                {candidates.map((m) => (
                  <button
                    key={m.id} type="button" onClick={() => toggleSymptom(m.title)}
                    className="flex w-full items-center justify-between gap-2 rounded-xl border border-line bg-surface px-2.5 py-2 text-left text-[12.5px] font-medium text-dim transition hover:border-primary hover:bg-primary-soft"
                  >
                    <span className="flex min-w-0 items-center gap-2">
                      <ModuleIcon iconKey={m.icon} size={15} className="shrink-0 text-primary-ink" />
                      <span className="truncate">{m.title}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-0.5 font-mono text-[10px] font-bold text-primary-ink"><Plus size={12} strokeWidth={3} aria-hidden /> ADD</span>
                  </button>
                ))}
              </div>
            )}
            <textarea
              aria-label="Custom symptoms"
              value={state.customSymptoms} onChange={(e) => setField('customSymptoms', e.target.value)} rows={2}
              placeholder="Or type your own symptom"
              className={`${inputCls} mt-2.5`}
            />
          </div>

          {/* Onset + duration */}
          <div>
            <label className={labelCls} htmlFor="drawer-onset">2. When did it start?</label>
            <input id="drawer-onset" value={state.onset} onChange={(e) => setField('onset', e.target.value)} placeholder="Last Tuesday, suddenly" className={inputCls} />
          </div>
          <div>
            <span className={labelCls}>3. How long has it lasted?</span>
            <div className="flex flex-wrap gap-1.5">
              {DURATION_SUGGESTIONS.map((d) => {
                const on = state.duration === d;
                return (
                  <button
                    key={d} type="button" aria-pressed={on}
                    onClick={() => setField('duration', on ? '' : d)}
                    className={`rounded-full border px-3 py-1.5 text-[12px] font-semibold transition active:scale-[0.97] ${on ? 'border-primary bg-primary text-white' : 'border-line bg-raised text-dim hover:border-primary hover:text-primary-ink'}`}
                  >
                    {on && <Check size={12} strokeWidth={3} className="mr-0.5 inline -mt-0.5" aria-hidden />}{d}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Severity */}
          <div className="rounded-2xl border border-line bg-raised p-4">
            <div className="flex items-center justify-between gap-2">
              <label className="font-mono text-[10px] font-bold tracking-widest text-faint" htmlFor="drawer-severity">4. How bad is it right now?</label>
              <span className="rounded-full bg-primary px-2.5 py-0.5 font-mono text-[11px] font-bold text-white">
                {state.severity}/10 / {severityWord(state.severity)}
              </span>
            </div>
            <input
              id="drawer-severity" type="range" min={1} max={10} value={state.severity}
              onChange={(e) => setField('severity', Number(e.target.value))}
              className="lux-range mt-3 w-full" aria-label="Severity 1 to 10"
            />
            <div className="mt-1.5 flex justify-between font-mono text-[9px] tracking-wide text-faint"><span>1 MILD</span><span>5</span><span>10 WORST</span></div>
          </div>

          {/* Triggers */}
          <div>
            <span className={labelCls}>5. What seems to trigger it?</span>
            <div className="flex flex-wrap gap-1.5">
              {TRIGGER_SUGGESTIONS.map((t) => {
                const on = state.triggers.includes(t);
                return (
                  <button
                    key={t} type="button" aria-pressed={on} onClick={() => toggleTrigger(t)}
                    className={`rounded-full border px-2.5 py-1.5 text-[12px] font-semibold transition active:scale-[0.97] ${on ? 'border-warn bg-warn text-white' : 'border-line bg-raised text-dim hover:border-warn hover:text-warn-ink'}`}
                  >
                    {on && <Check size={12} strokeWidth={3} className="mr-0.5 inline -mt-0.5" aria-hidden />}{t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes */}
          <details open className="rounded-2xl border border-line">
            <summary className="cursor-pointer px-4 py-3 font-mono text-[10px] font-bold tracking-widest text-dim">Medicines, allergies and extra notes</summary>
            <div className="space-y-3 border-t border-line px-4 py-4">
              <div>
                <label className={labelCls} htmlFor="drawer-meds">Medicines you take</label>
                <textarea id="drawer-meds" rows={2} value={state.medications} onChange={(e) => setField('medications', e.target.value)} placeholder="Metformin twice daily, ibuprofen occasionally" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-allergies">Allergies</label>
                <textarea id="drawer-allergies" rows={2} value={state.allergies} onChange={(e) => setField('allergies', e.target.value)} placeholder="Penicillin (rash)" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-helps">What helps, and what makes it worse</label>
                <textarea id="drawer-helps" rows={2} value={state.helps + (state.worsens ? `\nWorse: ${state.worsens}` : '')} onChange={(e) => {
                  const v = e.target.value; const m = v.match(/^(.*?)(?:\nWorse:\s*(.*))?$/s);
                  setField('helps', m?.[1] ?? v); setField('worsens', m?.[2] ?? '');
                }} placeholder={"Helps: rest\nWorse: standing quickly"} className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-questions">Questions to ask your doctor</label>
                <textarea id="drawer-questions" rows={2} value={state.questions} onChange={(e) => setField('questions', e.target.value)} placeholder="What tests would help?" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-name">Your name (optional)</label>
                <input id="drawer-name" value={state.patientName} onChange={(e) => setField('patientName', e.target.value)} placeholder="For the sheet heading" className={inputCls} />
              </div>
            </div>
          </details>

          {/* Live preview */}
          <div>
            <span className={labelCls}>Preview: what your doctor will see</span>
            <pre data-testid="drawer-preview" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-2xl border border-line bg-raised px-3.5 py-3 font-sans text-[11.5px] leading-relaxed text-dim">{text}</pre>
          </div>

          <p className="flex gap-2 rounded-xl border border-warn/25 bg-warn-soft px-3 py-2.5 text-[11px] leading-relaxed text-warn-ink">
            <AlertTriangle size={14} className="mt-0.5 shrink-0" aria-hidden />
            <span><strong>Medical Disclaimer:</strong> {MEDICAL_DISCLAIMER.replace('Medical Disclaimer: ', '')}</span>
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-2 border-t border-line bg-surface px-5 py-4">
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button" onClick={() => downloadVisitPdf(summary)}
              className="flex items-center justify-center gap-2 rounded-2xl bg-primary px-3 py-3 text-[13.5px] font-extrabold text-white shadow-sm transition hover:bg-primary-strong active:scale-[0.98]"
            >
              <FileDown size={17} aria-hidden /> Download PDF
            </button>
            <button
              type="button" onClick={copySummary}
              className="flex items-center justify-center gap-2 rounded-2xl border border-primary/50 bg-primary-soft px-3 py-3 text-[13.5px] font-extrabold text-primary-ink transition hover:bg-primary hover:text-white active:scale-[0.98]"
            >
              {copied ? <Check size={17} strokeWidth={2.6} aria-hidden /> : <Copy size={16} aria-hidden />}
              {copied ? 'Copied' : 'Copy text'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.md', markdown, 'text/markdown;charset=utf-8')} className="rounded-xl border border-line px-2 py-2 font-mono text-[11px] font-bold text-dim transition hover:border-primary hover:text-primary-ink">.MD</button>
            <button type="button" onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.txt', text)} className="rounded-xl border border-line px-2 py-2 font-mono text-[11px] font-bold text-dim transition hover:border-primary hover:text-primary-ink">.TXT</button>
            <button type="button" onClick={() => { clearAll(); setAddFilter(''); }} className="flex items-center justify-center gap-1 rounded-xl border border-line px-2 py-2 font-mono text-[11px] font-bold text-faint transition hover:border-danger/50 hover:text-danger">
              <Eraser size={12} aria-hidden /> Clear all
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
