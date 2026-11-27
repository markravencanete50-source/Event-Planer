import type { ReactNode } from "react";

export const inputCls =
  "min-h-12 w-full rounded-xl border border-line bg-card px-4 text-base text-ink outline-none transition-colors placeholder:text-muted/60 focus:border-rose";

export function Field({ label, htmlFor, hint, children, className = "" }: { label: string; htmlFor: string; hint?: string; children: ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {hint && <p className="mt-1.5 text-xs leading-relaxed text-muted">{hint}</p>}
    </div>
  );
}

export function Panel({ title, subtitle, children }: { title: string; subtitle?: string; children: ReactNode }) {
  return (
    <section className="rounded-card border border-line bg-card p-5 shadow-[0_1px_0_0_var(--color-line)] sm:p-6">
      <h2 className="font-display text-xl text-ink">{title}</h2>
      {subtitle && <p className="mt-1 text-sm leading-relaxed text-muted">{subtitle}</p>}
      <div className="mt-5 space-y-5">{children}</div>
    </section>
  );
}

export function Switch({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button type="button" role="switch" aria-checked={checked} aria-label={label} onClick={() => onChange(!checked)} className="inline-flex h-11 w-[3.75rem] shrink-0 items-center justify-center rounded-full">
      <span className={`relative inline-flex h-8 w-14 items-center rounded-full border transition-colors ${checked ? "border-sage bg-sage" : "border-line bg-line"}`}>
        <span className={`inline-block h-6 w-6 rounded-full bg-card shadow transition-transform motion-reduce:transition-none ${checked ? "translate-x-7" : "translate-x-1"}`} />
      </span>
    </button>
  );
}

export const smallBtn =
  "inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-card px-4 text-sm font-semibold text-ink transition-colors hover:border-rose hover:text-rose-dark";
