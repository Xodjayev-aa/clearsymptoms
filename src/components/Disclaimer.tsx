import { MEDICAL_DISCLAIMER } from '../lib/disclaimer';

export function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="alert"
      aria-label="Medical disclaimer"
      className={`border-b border-rose-200 bg-rose-50 text-rose-950 ${compact ? 'px-4 py-2' : 'px-4 py-2.5'}`}
    >
      <div className="mx-auto flex max-w-[1440px] items-start gap-3">
        <span aria-hidden className="mt-0.5 shrink-0 rounded-full bg-rose-600 px-2 py-0.5 font-mono text-[10px] font-bold tracking-widest text-white">
          ⚠ READ FIRST
        </span>
        <p className={`${compact ? 'text-xs' : 'text-[13px]'} leading-relaxed`}>{MEDICAL_DISCLAIMER}</p>
      </div>
    </div>
  );
}

export function DisclaimerBox({ title = 'Medical Disclaimer' }: { title?: string }) {
  return (
    <div role="note" className="rounded-2xl border border-rose-200 bg-rose-50 p-4 text-rose-950">
      <p className="mb-1 font-mono text-[11px] font-bold tracking-widest text-rose-700">{title.toUpperCase()}</p>
      <p className="text-[13px] leading-relaxed">{MEDICAL_DISCLAIMER}</p>
    </div>
  );
}
