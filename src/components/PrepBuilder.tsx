import { useState } from 'react';
import { Check, ClipboardList } from 'lucide-react';
import { MODULES } from '../data/modules';
import type { VisitPrep } from '../lib/useVisitPrep';
import { severityWord } from './PrepDrawer';
import { DisclaimerBox } from './Disclaimer';

const TRIGGER_SUGGESTIONS = [
  'After meals', 'At night / lying flat', 'On standing up', 'With exercise', 'Cold / hot weather',
  'Stress or poor sleep', 'Missed meals', 'New medicine', 'Alcohol / caffeine', 'Pollen / dust',
  'After waking up', 'During my period', 'After travel', 'None I can tell',
];
const DURATION_SUGGESTIONS = [
  'Started today', '2–3 days', 'About a week', '2–3 weeks', 'About a month', 'Several months', 'It comes and goes (episodic)',
];

interface Props { prep: VisitPrep; }

/**
 * Full-page visit-prep form (controlled by shared App state, so the sticky
 * Doctor Visit Prep Sheet updates with every keystroke).
 */
export function PrepBuilder({ prep }: Props) {
  const { state, setField, toggleSymptom, toggleTrigger } = prep;
  const [filter, setFilter] = useState('');
  const filteredModules = MODULES.filter((m) => m.title.toLowerCase().includes(filter.toLowerCase()));

  const inputCls = 'mt-1.5 w-full rounded-xl border border-line bg-inputbg px-3 py-2.5 text-sm text-ink placeholder:text-faint focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25';
  const labelCls = 'text-sm font-bold text-ink';

  return (
    <section className="py-2" aria-label="Doctor visit prep builder">
      <div className="rounded-3xl border border-line bg-surface px-6 py-5">
        <h2 className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight text-ink">
          <ClipboardList size={22} className="text-primary-ink" aria-hidden /> What to Tell Your Doctor — Visit Prep Builder
        </h2>
        <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-dim">
          Short appointments are easy to freeze in. Fill this in and hand over the sheet — your{' '}
          <strong className="text-ink">Doctor Visit Prep Sheet updates live</strong> in the panel beside this form (on phones, tap the floating button). Nothing is uploaded; exports are generated on your device.
        </p>
      </div>

      <div className="mt-4 space-y-6 rounded-3xl border border-line bg-surface p-6">
        <div>
          <label className={labelCls}>Your name (optional, for the sheet heading)</label>
          <input value={state.patientName} onChange={(e) => setField('patientName', e.target.value)} placeholder="e.g. Amina K." className={inputCls} />
        </div>

        <fieldset>
          <legend className={labelCls}>1 / Select your symptoms <span className="font-normal text-faint">(tap all that apply — they appear in your sheet instantly)</span></legend>
          <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter topics" className={inputCls} aria-label="Filter symptom topics" />
          <div className="slim-scroll mt-2.5 flex max-h-56 flex-wrap gap-2 overflow-y-auto pr-1">
            {filteredModules.map((m) => {
              const on = state.selectedSymptoms.includes(m.title);
              return (
                <button
                  key={m.id} type="button" aria-pressed={on} onClick={() => toggleSymptom(m.title)}
                  className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-[13px] font-semibold transition active:scale-[0.97] ${on ? 'border-primary bg-primary text-white' : 'border-line bg-raised text-dim hover:border-primary hover:text-primary-ink'}`}
                >
                  {on && <Check size={13} strokeWidth={3} aria-hidden />}{m.title}
                </button>
              );
            })}
          </div>
          <label className="mt-3 block text-xs font-semibold text-faint">Or type your own (one per line or comma-separated)</label>
          <textarea value={state.customSymptoms} onChange={(e) => setField('customSymptoms', e.target.value)} rows={2} placeholder="e.g. Ringing in my left ear since last week" className={inputCls} />
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>2 / When did it start?</label>
            <input value={state.onset} onChange={(e) => setField('onset', e.target.value)} placeholder="e.g. Last Tuesday morning, suddenly" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>3 / How long has it lasted?</label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {DURATION_SUGGESTIONS.map((d) => (
                <button key={d} type="button" onClick={() => setField('duration', state.duration === d ? '' : d)} className={`rounded-full border px-2.5 py-1.5 text-xs font-semibold transition ${state.duration === d ? 'border-primary bg-primary text-white' : 'border-line bg-raised text-dim hover:border-primary hover:text-primary-ink'}`}>{d}</button>
              ))}
            </div>
            <input value={state.duration} onChange={(e) => setField('duration', e.target.value)} placeholder="Or describe it yourself" className={`${inputCls} mt-2`} />
          </div>
        </div>

        <div>
          <label className={labelCls} htmlFor="severity">4 / How severe is it right now? <span className="text-primary-ink">{state.severity}/10 — {severityWord(state.severity)}</span></label>
          <input id="severity" type="range" min={1} max={10} value={state.severity} onChange={(e) => setField('severity', Number(e.target.value))} className="lux-range mt-3 w-full" aria-label="Severity 1 to 10" />
          <div className="mt-1.5 flex justify-between font-mono text-[10px] tracking-wide text-faint"><span>1 / BARELY NOTICEABLE</span><span>5 / MODERATE</span><span>10 / WORST IMAGINABLE</span></div>
        </div>

        <fieldset>
          <legend className={labelCls}>5 / Triggers / patterns you noticed</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {TRIGGER_SUGGESTIONS.map((t) => {
              const on = state.triggers.includes(t);
              return (
                <button key={t} type="button" aria-pressed={on} onClick={() => toggleTrigger(t)} className={`flex items-center gap-1 rounded-full border px-3 py-1.5 text-[13px] font-semibold transition ${on ? 'border-warn bg-warn text-white' : 'border-line bg-raised text-dim hover:border-warn hover:text-warn-ink'}`}>
                  {on && <Check size={13} strokeWidth={3} aria-hidden />}{t}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>What helps?</label>
            <textarea value={state.helps} onChange={(e) => setField('helps', e.target.value)} rows={2} placeholder="e.g. Rest, painkiller, warm compress" className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>What makes it worse?</label>
            <textarea value={state.worsens} onChange={(e) => setField('worsens', e.target.value)} rows={2} placeholder="e.g. Standing quickly, large meals, late nights" className={inputCls} />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>6 / Current medications</label>
            <textarea value={state.medications} onChange={(e) => setField('medications', e.target.value)} rows={3} placeholder={"e.g. Metformin twice daily\nIbuprofen occasionally\nVitamin D"} className={inputCls} />
            <p className="mt-1 text-xs text-faint">Include over-the-counter, vitamins, and herbal products.</p>
          </div>
          <div>
            <label className={labelCls}>7 / Allergies</label>
            <textarea value={state.allergies} onChange={(e) => setField('allergies', e.target.value)} rows={3} placeholder="e.g. Penicillin (rash), peanuts, latex" className={inputCls} />
          </div>
        </div>

        <div>
          <label className={labelCls}>8 / Other health conditions</label>
          <textarea value={state.otherConditions} onChange={(e) => setField('otherConditions', e.target.value)} rows={2} placeholder="e.g. Asthma, thyroid condition, diabetes" className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>9 / Questions I want to ask my doctor</label>
          <textarea value={state.questions} onChange={(e) => setField('questions', e.target.value)} rows={3} placeholder="e.g. What else could cause this? What tests would help? What should I watch for at home?" className={inputCls} />
        </div>

        <DisclaimerBox />
      </div>
    </section>
  );
}
