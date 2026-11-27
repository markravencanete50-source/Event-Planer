import type { ReactNode } from "react";

export default function SectionHeading({ eyebrow, title, children, center = false, id }: { eyebrow: string; title: ReactNode; children?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">{eyebrow}</p>
      <h2 id={id} className="mt-3 text-balance font-display text-4xl leading-[1.08] tracking-tight text-ink sm:text-5xl">
        {title}
      </h2>
      {children && <p className="mt-4 text-lg leading-relaxed text-muted">{children}</p>}
    </div>
  );
}
