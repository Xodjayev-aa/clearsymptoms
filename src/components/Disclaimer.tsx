import { AlertTriangle } from 'lucide-react';
import { MEDICAL_DISCLAIMER } from '../lib/disclaimer';

/** Slim, refined amber safety notice bar shown directly under the header. */
export function DisclaimerBanner() {
  return (
    <div role="alert" aria-label="Medical disclaimer" className="border-b border-warn/25 bg-warn-soft">
      <div className="mx-auto flex max-w-[1400px] items-center gap-2.5 px-6 py-2">
        <AlertTriangle size={15} strokeWidth={2.2} className="shrink-0 text-warn" aria-hidden />
        <p className="text-center text-[12px] leading-snug text-warn-ink sm:text-left">
          <span className="font-display font-bold">Medical Safety Notice — </span>
          {MEDICAL_DISCLAIMER.replace('Medical Disclaimer: ', '')}
        </p>
      </div>
    </div>
  );
}

export function DisclaimerBox({ title = 'Medical Disclaimer' }: { title?: string }) {
  return (
    <div role="note" className="flex gap-3 rounded-2xl border border-warn/25 bg-warn-soft p-4">
      <AlertTriangle size={18} strokeWidth={2.1} className="mt-0.5 shrink-0 text-warn" aria-hidden />
      <div>
        <p className="font-display text-[13px] font-extrabold tracking-tight text-warn-ink">{title}</p>
        <p className="mt-1 text-[13px] leading-relaxed text-warn-ink/90">{MEDICAL_DISCLAIMER}</p>
      </div>
    </div>
  );
}
