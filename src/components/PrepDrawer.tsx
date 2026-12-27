import { useState } from 'react';
import { MODULES } from '../data/modules';
import type { VisitPrep } from '../lib/useVisitPrep';
import { downloadText } from '../lib/visitSummary';
import { downloadVisitPdf } from '../lib/pdf';
import { MEDICAL_DISCLAIMER } from '../lib/disclaimer';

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
 * Live split-screen Doctor Visit Sheet.
 * - lg+: static sticky column in the workspace layout.
 * - <lg: fixed slide-over drawer (single DOM node, class-driven).
 */
export function PrepDrawer({ prep, open, onClose }: Props) {
  const { state, setField, toggleSymptom, toggleTrigger, clearAll, summary, text, markdown } = prep;
  const [copied, setCopied] = useState(false);
  const [addFilter, setAddFilter] = useState('');

  const copyForDoctor = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard unavailable */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const candidates = MODULES.filter(
    (m) => !state.selectedSymptoms.includes(m.title) && m.title.toLowerCase().includes(addFilter.toLowerCase()),
  ).slice(0, 8);

  const inputCls =
    'w-full rounded-lg border border-slate-200 bg-white px-2.5 py-2 text-[13px] text-slate-800 placeholder:text-slate-400 focus:border-teal-600 focus:outline-none focus:ring-2 focus:ring-teal-600/20';
  const labelCls = 'mb-1 block font-mono text-[10px] font-bold tracking-widest text-slate-500';

  return (
    <>
      {/* Mobile backdrop */}
      {open && (
        <button
          aria-label="Close doctor visit sheet"
          onClick={onClose}
          className="no-print fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[2px] lg:hidden"
        />
      )}

      <aside
        aria-label="Your Doctor Visit Sheet"
        data-testid="prep-drawer"
        className={[
          'no-print z-50 flex flex-col overflow-hidden bg-white shadow-[0_20px_50px_-20px_rgba(15,23,42,0.35)]',
          'fixed inset-y-0 right-0 w-full max-w-md border-l border-slate-200 transition-transform duration-300',
          open ? 'translate-x-0' : 'translate-x-full',
          'lg:h-[calc(100vh-10rem)] lg:max-h-[calc(100vh-10rem)] lg:w-[372px] lg:shrink-0 lg:translate-x-0 lg:rounded-2xl lg:border lg:shadow-[0_1px_2px_rgba(15,23,42,0.05)]',
        ].join(' ')}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-[#F8FAFC] px-4 py-3">
          <div>
            <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-slate-900">
              📋 Your Doctor Visit Sheet
              <span className="rounded-full bg-teal-600 px-2 py-0.5 font-mono text-[10px] font-bold text-white">
                {state.selectedSymptoms.length} SELECTED
              </span>
            </h2>
            <p className="mt-0.5 font-mono text-[10px] tracking-wide text-slate-400">UPDATES LIVE · STAYS ON THIS DEVICE</p>
          </div>
          <button onClick={onClose} aria-label="Close sheet" className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-sm font-bold text-slate-600 hover:bg-slate-50 lg:hidden">✕</button>
        </div>

        <div className="slim-scroll flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {/* Symptoms */}
          <div>
            <span className={labelCls}>SYMPTOMS I’M BRINGING UP</span>
            {state.selectedSymptoms.length === 0 ? (
              <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2.5 text-[13px] text-slate-500">
                Nothing checked yet — tap <strong>“+ Add”</strong> on any topic card, or add one below.
              </p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {state.selectedSymptoms.map((t) => (
                  <span key={t} className="inline-flex items-center gap-1 rounded-full bg-teal-700 py-1 pl-2.5 pr-1.5 text-[12px] font-semibold text-white">
                    {t}
                    <button type="button" aria-label={`Remove ${t}`} onClick={() => toggleSymptom(t)} className="rounded-full bg-white/20 px-1.5 leading-none hover:bg-white/40">×</button>
                  </span>
                ))}
              </div>
            )}
            <input
              aria-label="Filter symptoms to add"
              value={addFilter} onChange={(e) => setAddFilter(e.target.value)}
              placeholder="Filter to add a symptom…"
              className={`${inputCls} mt-2`}
            />
            {candidates.length > 0 && (
              <div className="mt-1.5 space-y-1">
                {candidates.map((m) => (
                  <button
                    key={m.id} type="button" onClick={() => toggleSymptom(m.title)}
                    className="flex w-full items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left text-[12.5px] font-medium text-slate-700 transition hover:border-teal-600 hover:bg-teal-50"
                  >
                    <span><span aria-hidden>{m.icon} </span>{m.title}</span>
                    <span className="font-mono text-[10px] font-bold text-teal-700">+ ADD</span>
                  </button>
                ))}
              </div>
            )}
            <textarea
              aria-label="Custom symptoms"
              value={state.customSymptoms} onChange={(e) => setField('customSymptoms', e.target.value)} rows={2}
              placeholder="Or type your own symptom…"
              className={`${inputCls} mt-2`}
            />
          </div>

          {/* Onset + duration */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className={labelCls} htmlFor="drawer-onset">WHEN DID IT START?</label>
              <input id="drawer-onset" value={state.onset} onChange={(e) => setField('onset', e.target.value)} placeholder="Last Tuesday…" className={inputCls} />
            </div>
            <div>
              <span className={labelCls}>HOW LONG?</span>
              <select aria-label="Duration" value={DURATION_SUGGESTIONS.includes(state.duration) ? state.duration : ''} onChange={(e) => setField('duration', e.target.value)} className={inputCls}>
                <option value="">Select…</option>
                {DURATION_SUGGESTIONS.map((d) => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
          </div>

          {/* Severity */}
          <div>
            <label className={labelCls} htmlFor="drawer-severity">
              SEVERITY RIGHT NOW · <span className="text-teal-800">{state.severity}/10 — {severityWord(state.severity)}</span>
            </label>
            <input
              id="drawer-severity" type="range" min={1} max={10} value={state.severity}
              onChange={(e) => setField('severity', Number(e.target.value))}
              className="w-full accent-[#0D9488]" aria-label="Severity 1 to 10"
            />
            <div className="flex justify-between font-mono text-[9px] text-slate-400"><span>1 MILD</span><span>5</span><span>10 WORST</span></div>
          </div>

          {/* Triggers */}
          <div>
            <span className={labelCls}>TRIGGERS / PATTERNS</span>
            <div className="flex flex-wrap gap-1.5">
              {TRIGGER_SUGGESTIONS.map((t) => {
                const on = state.triggers.includes(t);
                return (
                  <button key={t} type="button" aria-pressed={on} onClick={() => toggleTrigger(t)}
                    className={`rounded-full border px-2.5 py-1 text-[12px] font-semibold transition ${on ? 'border-amber-500 bg-amber-500 text-white' : 'border-slate-200 text-slate-600 hover:border-amber-400'}`}>
                    {on ? '✓ ' : ''}{t}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Notes (collapsible, open by default for meds/allergies) */}
          <details open className="rounded-xl border border-slate-200">
            <summary className="cursor-pointer px-3 py-2 font-mono text-[10px] font-bold tracking-widest text-slate-600">NOTES FOR MY DOCTOR</summary>
            <div className="space-y-2.5 border-t border-slate-100 px-3 py-3">
              <div>
                <label className={labelCls} htmlFor="drawer-meds">MEDICATIONS</label>
                <textarea id="drawer-meds" rows={2} value={state.medications} onChange={(e) => setField('medications', e.target.value)} placeholder="Metformin 2× daily, ibuprofen… " className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-allergies">ALLERGIES</label>
                <textarea id="drawer-allergies" rows={2} value={state.allergies} onChange={(e) => setField('allergies', e.target.value)} placeholder="Penicillin (rash)…" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-helps">WHAT HELPS / WORSENS</label>
                <textarea id="drawer-helps" rows={2} value={state.helps + (state.worsens ? `\nWorse: ${state.worsens}` : '')} onChange={(e) => {
                  const v = e.target.value; const m = v.match(/^(.*?)(?:\nWorse:\s*(.*))?$/s);
                  setField('helps', m?.[1] ?? v); setField('worsens', m?.[2] ?? '');
                }} placeholder="Helps: rest. Worse: standing quickly…" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-questions">QUESTIONS TO ASK</label>
                <textarea id="drawer-questions" rows={2} value={state.questions} onChange={(e) => setField('questions', e.target.value)} placeholder="What tests would help?" className={inputCls} />
              </div>
              <div>
                <label className={labelCls} htmlFor="drawer-name">YOUR NAME (OPTIONAL)</label>
                <input id="drawer-name" value={state.patientName} onChange={(e) => setField('patientName', e.target.value)} placeholder="For the sheet heading" className={inputCls} />
              </div>
            </div>
          </details>

          {/* Live preview */}
          <div>
            <span className={labelCls}>LIVE SHEET PREVIEW</span>
            <pre data-testid="drawer-preview" className="max-h-64 overflow-auto whitespace-pre-wrap rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-2.5 font-sans text-[11.5px] leading-relaxed text-slate-700">{text}</pre>
          </div>

          <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[11px] leading-relaxed text-rose-950">
            <strong>⚠ Medical Disclaimer:</strong> {MEDICAL_DISCLAIMER.replace('Medical Disclaimer: ', '')}
          </p>
        </div>

        {/* Actions */}
        <div className="space-y-2 border-t border-slate-100 bg-white px-4 py-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => downloadVisitPdf(summary)}
              className="rounded-xl bg-[#0D9488] px-3 py-2.5 text-[13px] font-extrabold text-white shadow-sm transition hover:bg-teal-800 active:scale-[0.99]"
            >
              ⬇ PDF Export
            </button>
            <button
              type="button"
              onClick={copyForDoctor}
              className="rounded-xl border-2 border-[#0D9488] bg-white px-3 py-2.5 text-[13px] font-extrabold text-teal-800 transition hover:bg-teal-50 active:scale-[0.99]"
            >
              {copied ? '✓ Copied!' : '⧉ Copy for Doctor'}
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.md', markdown, 'text/markdown;charset=utf-8')} className="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] font-bold text-slate-600 hover:border-teal-600 hover:text-teal-800">.MD</button>
            <button type="button" onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.txt', text)} className="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] font-bold text-slate-600 hover:border-teal-600 hover:text-teal-800">.TXT</button>
            <button type="button" onClick={() => { clearAll(); setAddFilter(''); }} className="rounded-lg border border-slate-200 px-2 py-1.5 text-[11px] font-bold text-slate-400 hover:border-rose-300 hover:text-rose-600">Clear all</button>
          </div>
        </div>
      </aside>
    </>
  );
}
