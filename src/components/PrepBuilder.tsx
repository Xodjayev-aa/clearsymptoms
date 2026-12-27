import { useEffect, useMemo, useRef, useState } from 'react';
import { MODULES } from '../data/modules';
import type { VisitPrepInput } from '../types';
import { buildVisitSummary, summaryToMarkdown, summaryToText, downloadText } from '../lib/visitSummary';
import { downloadVisitPdf } from '../lib/pdf';
import { MEDICAL_DISCLAIMER } from '../lib/disclaimer';
import { DisclaimerBox } from './Disclaimer';

const TRIGGER_SUGGESTIONS = [
  'After meals', 'At night / lying flat', 'On standing up', 'With exercise', 'Cold / hot weather',
  'Stress or poor sleep', 'Missed meals', 'New medicine', 'Alcohol / caffeine', 'Pollen / dust',
  'After waking up', 'During my period', 'After travel', 'None I can tell',
];

const DURATION_SUGGESTIONS = [
  'Started today', '2–3 days', 'About a week', '2–3 weeks', 'About a month', 'Several months', 'It comes and goes (episodic)',
];

interface Props {
  preselected: string[];
  onPreselectedConsumed: () => void;
}

export function PrepBuilder({ preselected, onPreselectedConsumed }: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const [custom, setCustom] = useState('');
  const [duration, setDuration] = useState('');
  const [onset, setOnset] = useState('');
  const [severity, setSeverity] = useState(5);
  const [triggers, setTriggers] = useState<string[]>([]);
  const [helps, setHelps] = useState('');
  const [worsens, setWorsens] = useState('');
  const [medications, setMedications] = useState('');
  const [allergies, setAllergies] = useState('');
  const [otherConditions, setOtherConditions] = useState('');
  const [questions, setQuestions] = useState('');
  const [patientName, setPatientName] = useState('');
  const [copied, setCopied] = useState(false);
  const [filter, setFilter] = useState('');

  // Merge "Add to prep" selections from module detail into local state, once each batch.
  const consumedRef = useRef<string>('');
  useEffect(() => {
    if (!preselected.length) { consumedRef.current = ''; return; }
    const key = preselected.join('|');
    if (preselected.length && key !== consumedRef.current) {
      consumedRef.current = key;
      setSelected((prev) => {
        const merged = [...prev];
        preselected.forEach((p) => { if (!merged.includes(p)) merged.push(p); });
        return merged;
      });
      onPreselectedConsumed();
    }
  }, [preselected, onPreselectedConsumed]);
  const effectiveSelected = selected;

  const toggle = (t: string) => setSelected((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const toggleTrigger = (t: string) => setTriggers((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));

  const input: VisitPrepInput = {
    selectedSymptoms: effectiveSelected,
    customSymptoms: custom,
    duration, onset, severity, triggers, helps, worsens,
    medications, allergies, otherConditions, questions, patientName,
  };
  const summary = useMemo(() => buildVisitSummary(input), [effectiveSelected.join('|'), custom, duration, onset, severity, triggers.join('|'), helps, worsens, medications, allergies, otherConditions, questions, patientName]);
  const text = useMemo(() => summaryToText(summary), [summary]);
  const md = useMemo(() => summaryToMarkdown(summary), [summary]);

  const filteredModules = MODULES.filter((m) => m.title.toLowerCase().includes(filter.toLowerCase()));

  const copyText = async () => {
    try { await navigator.clipboard.writeText(text); } catch { /* clipboard may be unavailable in insecure contexts */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const severityWord = severity <= 3 ? 'mild' : severity <= 6 ? 'moderate' : severity <= 8 ? 'severe' : 'worst imaginable';

  return (
    <section className="mx-auto max-w-7xl px-4 py-6" aria-label="Doctor visit prep builder">
      <div className="rounded-2xl border border-teal-200 bg-teal-50 px-5 py-4">
        <h2 className="text-xl font-extrabold text-teal-950">📋 “What to Tell Your Doctor” — Visit-Prep Builder</h2>
        <p className="mt-1 text-sm leading-relaxed text-teal-900">
          Short appointments are easy to freeze in. Fill this in, print or save it, and hand it over — structured notes help your clinician help you faster. Everything stays on this device; nothing is uploaded.
        </p>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_420px]">
        {/* Form */}
        <div className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5">
          <div>
            <label className="text-sm font-bold text-slate-900">Your name (optional, for the sheet heading)</label>
            <input value={patientName} onChange={(e) => setPatientName(e.target.value)} placeholder="e.g. Amina K." className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
          </div>

          <fieldset>
            <legend className="text-sm font-bold text-slate-900">1 · Select your symptoms <span className="font-normal text-slate-500">(tap all that apply)</span></legend>
            <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter topics…" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" aria-label="Filter symptom topics" />
            <div className="mt-2 flex max-h-52 flex-wrap gap-2 overflow-y-auto pr-1">
              {filteredModules.map((m) => {
                const on = effectiveSelected.includes(m.title);
                return (
                  <button
                    key={m.id} type="button" aria-pressed={on}
                    onClick={() => toggle(m.title)}
                    className={`rounded-full border px-3 py-1.5 text-[13px] font-medium ${on ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300 bg-white text-slate-700 hover:border-teal-500'}`}
                  >
                    {on ? '✓ ' : ''}{m.title}
                  </button>
                );
              })}
            </div>
            <label className="mt-3 block text-xs font-semibold text-slate-600">Or type your own (one per line or comma-separated)</label>
            <textarea value={custom} onChange={(e) => setCustom(e.target.value)} rows={2} placeholder="e.g. Ringing in my left ear since last week" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-bold text-slate-900">2 · When did it start?</label>
              <input value={onset} onChange={(e) => setOnset(e.target.value)} placeholder="e.g. Last Tuesday morning, suddenly" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-bold text-slate-900">3 · How long has it lasted?</label>
              <div className="mt-1 flex flex-wrap gap-1.5">
                {DURATION_SUGGESTIONS.map((d) => (
                  <button key={d} type="button" onClick={() => setDuration(d)} className={`rounded-full border px-2.5 py-1 text-xs font-medium ${duration === d ? 'border-teal-700 bg-teal-700 text-white' : 'border-slate-300 text-slate-700 hover:border-teal-500'}`}>{d}</button>
                ))}
              </div>
              <input value={duration} onChange={(e) => setDuration(e.target.value)} placeholder="…or describe it yourself" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-slate-900" htmlFor="severity">4 · How severe is it right now? <span className="text-teal-800">{severity}/10 — {severityWord}</span></label>
            <input id="severity" type="range" min={1} max={10} value={severity} onChange={(e) => setSeverity(Number(e.target.value))} className="mt-2 w-full accent-teal-700" aria-label="Severity 1 to 10" />
            <div className="flex justify-between text-[11px] text-slate-500"><span>1 · barely noticeable</span><span>5 · moderate</span><span>10 · worst imaginable</span></div>
          </div>

          <fieldset>
            <legend className="text-sm font-bold text-slate-900">5 · Triggers / patterns you noticed</legend>
            <div className="mt-2 flex flex-wrap gap-2">
              {TRIGGER_SUGGESTIONS.map((t) => {
                const on = triggers.includes(t);
                return <button key={t} type="button" aria-pressed={on} onClick={() => toggleTrigger(t)} className={`rounded-full border px-3 py-1.5 text-[13px] font-medium ${on ? 'border-amber-600 bg-amber-500 text-white' : 'border-slate-300 text-slate-700 hover:border-amber-500'}`}>{on ? '✓ ' : ''}{t}</button>;
              })}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-bold text-slate-900">What helps?</label>
              <textarea value={helps} onChange={(e) => setHelps(e.target.value)} rows={2} placeholder="e.g. Rest, painkiller, warm compress…" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
            </div>
            <div>
              <label className="text-sm font-bold text-slate-900">What makes it worse?</label>
              <textarea value={worsens} onChange={(e) => setWorsens(e.target.value)} rows={2} placeholder="e.g. Standing quickly, large meals, late nights…" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="text-sm font-bold text-slate-900">6 · Current medications</label>
              <textarea value={medications} onChange={(e) => setMedications(e.target.value)} rows={3} placeholder={"e.g. Metformin twice daily\nIbuprofen occasionally\nVitamin D"} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
              <p className="mt-1 text-xs text-slate-500">Include over-the-counter, vitamins, and herbal products.</p>
            </div>
            <div>
              <label className="text-sm font-bold text-slate-900">7 · Allergies</label>
              <textarea value={allergies} onChange={(e) => setAllergies(e.target.value)} rows={3} placeholder="e.g. Penicillin (rash), peanuts, latex" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
            </div>
          </div>

          <div>
            <label className="text-sm font-bold text-slate-900">8 · Other health conditions</label>
            <textarea value={otherConditions} onChange={(e) => setOtherConditions(e.target.value)} rows={2} placeholder="e.g. Asthma, thyroid condition, diabetes…" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
          </div>
          <div>
            <label className="text-sm font-bold text-slate-900">9 · Questions I want to ask my doctor</label>
            <textarea value={questions} onChange={(e) => setQuestions(e.target.value)} rows={3} placeholder="e.g. What else could cause this? What tests would help? What should I watch for at home?" className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-teal-600 focus:outline-none" />
          </div>

          <DisclaimerBox />
        </div>

        {/* Preview + export */}
        <div className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-300 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3">
              <h3 className="text-sm font-extrabold text-slate-900">Your Doctor Visit Summary Sheet</h3>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] font-bold text-emerald-800 border border-emerald-200">LIVE PREVIEW</span>
            </div>
            <pre data-testid="summary-preview" className="max-h-[520px] overflow-auto whitespace-pre-wrap px-4 py-3 font-sans text-[13px] leading-relaxed text-slate-800">{text}</pre>
            <div className="space-y-2 border-t border-slate-200 px-4 py-3">
              <button onClick={() => downloadVisitPdf(summary)} className="w-full rounded-xl bg-teal-700 px-4 py-2.5 text-sm font-bold text-white hover:bg-teal-800">
                ⬇ Download Printable PDF (jsPDF)
              </button>
              <div className="grid grid-cols-2 gap-2">
                <button onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.md', md, 'text/markdown;charset=utf-8')} className="rounded-xl border border-teal-700 bg-white px-3 py-2 text-[13px] font-semibold text-teal-800 hover:bg-teal-50">⬇ Markdown .md</button>
                <button onClick={() => downloadText('ClearSymptom-Doctor-Visit-Summary.txt', text)} className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50">⬇ Text .txt</button>
              </div>
              <button onClick={copyText} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50">
                {copied ? '✓ Copied to clipboard' : 'Copy summary to clipboard'}
              </button>
              <button onClick={() => window.print()} className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-[13px] font-semibold text-slate-700 hover:bg-slate-50">🖨 Print this page</button>
              <p className="text-[11px] leading-relaxed text-slate-500">
                Every export includes the full medical disclaimer. PDF is generated locally by jsPDF — no account, no upload.
              </p>
              <p className="hidden text-[11px] text-rose-700">{MEDICAL_DISCLAIMER}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
