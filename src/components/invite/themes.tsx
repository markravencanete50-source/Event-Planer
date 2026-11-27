import type { Invitation } from "@/lib/types";

export type TemplateId = Invitation["template"];

/** Class recipes for each invitation template. Only Celebra colour tokens are used. */
export interface Theme {
  root: string;
  display: string;
  eyebrow: string;
  muted: string;
  accent: string;
  sectionTitle: string;
  card: string;
  btn: string;
  btnGhost: string;
  rule: string;
  countBox: string;
  control: string;
  choice: string;
  choiceOn: string;
  dot: string;
  link: string;
}

export const THEMES: Record<TemplateId, Theme> = {
  classic: {
    root: "bg-paper text-ink",
    display: "font-display",
    eyebrow: "text-[0.7rem] font-semibold uppercase tracking-[0.32em] text-gold",
    muted: "text-muted",
    accent: "text-rose",
    sectionTitle: "font-display text-2xl italic text-ink @md:text-3xl",
    card: "border border-gold/50 bg-card px-5 py-7 text-center",
    btn: "inline-flex min-h-11 items-center justify-center bg-ink px-6 text-sm font-semibold tracking-wide text-paper transition-colors hover:bg-rose-dark disabled:opacity-50",
    btnGhost: "inline-flex min-h-11 items-center justify-center border border-gold px-5 text-sm font-semibold text-ink transition-colors hover:bg-blush/60",
    rule: "border-gold/40",
    countBox: "border border-gold/50 bg-card",
    control: "border border-line bg-card text-ink focus:border-gold",
    choice: "border border-line bg-card text-ink",
    choiceOn: "border-ink bg-ink text-paper",
    dot: "bg-gold",
    link: "text-rose-dark underline underline-offset-4",
  },
  garden: {
    root: "bg-sage-soft text-ink",
    display: "font-display",
    eyebrow: "text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-sage",
    muted: "text-ink/65",
    accent: "text-sage",
    sectionTitle: "font-display text-3xl text-sage @md:text-4xl",
    card: "rounded-3xl bg-card/85 px-5 py-7 text-center shadow-[0_14px_36px_-18px] shadow-sage",
    btn: "inline-flex min-h-11 items-center justify-center rounded-full bg-sage px-6 text-sm font-semibold text-card transition-colors hover:bg-ink disabled:opacity-50",
    btnGhost: "inline-flex min-h-11 items-center justify-center rounded-full border border-sage px-5 text-sm font-semibold text-sage transition-colors hover:bg-card",
    rule: "border-sage/30",
    countBox: "rounded-2xl bg-card/85",
    control: "rounded-2xl border border-sage/30 bg-card text-ink focus:border-sage",
    choice: "rounded-2xl border border-sage/30 bg-card text-ink",
    choiceOn: "border-sage bg-sage text-card",
    dot: "bg-sage",
    link: "text-sage underline underline-offset-4",
  },
  modern: {
    root: "bg-ink text-paper",
    display: "font-sans",
    eyebrow: "text-[0.7rem] font-bold uppercase tracking-[0.3em] text-gold",
    muted: "text-paper/65",
    accent: "text-gold",
    sectionTitle: "font-sans text-sm font-bold uppercase tracking-[0.3em] text-paper",
    card: "border border-paper/15 bg-paper/5 px-5 py-6",
    btn: "inline-flex min-h-11 items-center justify-center bg-rose px-6 text-sm font-bold uppercase tracking-widest text-paper transition-colors hover:bg-rose-dark disabled:opacity-50",
    btnGhost: "inline-flex min-h-11 items-center justify-center border border-paper/40 px-5 text-sm font-bold uppercase tracking-widest text-paper transition-colors hover:bg-paper/10",
    rule: "border-paper/15",
    countBox: "border border-paper/20 bg-paper/5",
    control: "border border-paper/30 bg-paper/5 text-paper placeholder:text-paper/40 focus:border-gold",
    choice: "border border-paper/30 bg-paper/5 text-paper",
    choiceOn: "border-rose bg-rose text-paper",
    dot: "bg-rose",
    link: "text-gold underline underline-offset-4",
  },
  playful: {
    root: "bg-blush text-ink",
    display: "font-display font-black",
    eyebrow: "text-sm font-extrabold uppercase tracking-[0.18em] text-rose-dark",
    muted: "text-ink/70",
    accent: "text-rose-dark",
    sectionTitle: "font-display text-3xl font-black text-rose-dark @md:text-4xl",
    card: "rounded-[1.75rem] border-2 border-ink bg-card px-5 py-6 text-center shadow-[4px_4px_0_0_var(--color-ink)]",
    btn: "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink bg-rose px-6 text-sm font-extrabold text-paper shadow-[3px_3px_0_0_var(--color-ink)] transition-transform active:translate-x-px active:translate-y-px disabled:opacity-50",
    btnGhost: "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-ink bg-card px-5 text-sm font-extrabold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-transform active:translate-x-px active:translate-y-px",
    rule: "border-ink/20",
    countBox: "rounded-2xl border-2 border-ink bg-card shadow-[3px_3px_0_0_var(--color-ink)]",
    control: "rounded-2xl border-2 border-ink bg-card text-ink focus:border-rose",
    choice: "rounded-2xl border-2 border-ink bg-card text-ink",
    choiceOn: "bg-gold text-ink",
    dot: "bg-rose",
    link: "text-rose-dark underline underline-offset-4",
  },
};

/* ---------- ornaments ---------- */

export function Flourish({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 16" aria-hidden className={`mx-auto h-4 w-48 text-gold ${className}`} fill="none" stroke="currentColor" strokeWidth="1">
      <path d="M0 8h96M144 8h96" />
      <path d="M120 1l7 7-7 7-7-7z" fill="currentColor" stroke="none" />
      <circle cx="102" cy="8" r="2" fill="currentColor" stroke="none" />
      <circle cx="138" cy="8" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Squiggle({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 14" aria-hidden className={`mx-auto h-3.5 w-40 text-rose ${className}`} fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round">
      <path d="M4 7c10-10 20 10 30 0s20 10 30 0 20 10 30 0 20 10 30 0 20 10 30 0 20 10 30 0" />
    </svg>
  );
}

const LEAVES = [
  { x: 22, y: 118, r: -150 },
  { x: 30, y: 98, r: -20 },
  { x: 40, y: 78, r: -160 },
  { x: 52, y: 60, r: -30 },
  { x: 66, y: 42, r: -165 },
  { x: 80, y: 28, r: -40 },
  { x: 96, y: 14, r: -20 },
];

export function Sprig({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 150" aria-hidden className={className} fill="currentColor">
      <path d="M12 148C24 110 40 60 104 8" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      {LEAVES.map((l, i) => (
        <path key={i} transform={`translate(${l.x} ${l.y}) rotate(${l.r})`} d="M0 0C7-11 21-11 30 0 21 11 7 11 0 0Z" opacity={0.55 + (i % 3) * 0.15} />
      ))}
    </svg>
  );
}

const CONFETTI = [
  { t: "6%", l: "8%", s: 14, c: "bg-rose", k: "round", d: "0s" },
  { t: "12%", l: "82%", s: 18, c: "bg-gold", k: "square", d: "0.6s" },
  { t: "30%", l: "92%", s: 12, c: "bg-sage", k: "round", d: "1.1s" },
  { t: "38%", l: "4%", s: 16, c: "bg-gold", k: "square", d: "0.3s" },
  { t: "58%", l: "90%", s: 14, c: "bg-rose", k: "square", d: "0.9s" },
  { t: "66%", l: "6%", s: 12, c: "bg-sage", k: "round", d: "1.4s" },
  { t: "84%", l: "84%", s: 16, c: "bg-gold", k: "round", d: "0.2s" },
  { t: "90%", l: "14%", s: 14, c: "bg-rose", k: "square", d: "0.7s" },
];

export function Confetti() {
  return (
    <>
      <style>{`
        @keyframes celebra-bob { 0%,100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-8px) rotate(14deg); } }
        @media (prefers-reduced-motion: no-preference) { .celebra-bob { animation: celebra-bob 4.5s ease-in-out infinite; } }
      `}</style>
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        {CONFETTI.map((c, i) => (
          <span
            key={i}
            className={`celebra-bob absolute ${c.c} ${c.k === "round" ? "rounded-full" : "rotate-12 rounded-[3px]"} opacity-80`}
            style={{ top: c.t, left: c.l, width: c.s, height: c.s, animationDelay: c.d }}
          />
        ))}
      </div>
    </>
  );
}

export function Divider({ template }: { template: TemplateId }) {
  if (template === "classic") return <Flourish />;
  if (template === "garden")
    return (
      <div aria-hidden className="mx-auto flex w-40 items-center justify-center gap-2 text-sage">
        <span className="h-px flex-1 bg-sage/40" />
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
          <path d="M12 2c4 4 6 8 0 20C6 10 8 6 12 2z" opacity=".7" />
        </svg>
        <span className="h-px flex-1 bg-sage/40" />
      </div>
    );
  if (template === "modern") return <div aria-hidden className="h-0.5 w-14 bg-rose" />;
  return <Squiggle />;
}
