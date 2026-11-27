"use client";
import { planBudget } from "@/lib/budget";
import { money } from "@/lib/format";
import type { Country, EventType } from "@/lib/types";
import { CountryToggle, useCountry } from "./country";

/** Real numbers from the same budget engine the planner uses. */
const SAMPLES: Record<Country, { title: string; type: EventType; guests: number; budget: number; area: "metro" | "average"; where: string; checklist: [string, string][] }> = {
  PH: {
    title: "Baby Mia's baptism",
    type: "baptism",
    guests: 80,
    budget: 60000,
    area: "metro",
    where: "Quezon City",
    checklist: [
      ["Book the church and get requirements", "due in 2 weeks"],
      ["Choose ninong and ninang", "due in 3 weeks"],
    ],
  },
  US: {
    title: "Mia's christening",
    type: "baptism",
    guests: 50,
    budget: 4000,
    area: "average",
    where: "Austin, TX",
    checklist: [
      ["Book the church and get requirements", "due in 2 weeks"],
      ["Choose godparents", "due in 3 weeks"],
    ],
  },
};

const BAR = ["bg-rose", "bg-gold", "bg-sage", "bg-rose/60", "bg-gold/70", "bg-sage/70"];
const SHOWN = 6;

export default function BudgetCard() {
  const { country } = useCountry();
  const s = SAMPLES[country];
  const r = planBudget({ country, type: s.type, area: s.area, guests: s.guests, budget: s.budget });
  const top = r.lines.slice(0, SHOWN);
  const rest = r.lines.slice(SHOWN);
  const rows = [...top, ...(rest.length ? [{ key: "more", label: `${rest.length} more categories`, allocated: rest.reduce((a, l) => a + l.allocated, 0) }] : [])];
  const max = Math.max(...rows.map((l) => l.allocated), 1);
  const tierName = r.tier === "premium" ? "premium" : r.tier === "standard" ? "standard" : "basic";
  const note =
    r.tier === "under"
      ? "Tight for this guest count. We would show you how to fix it."
      : `Covers a ${tierName} menu at about ${money(r.foodPerGuest, country)} per guest. ${r.tier === "basic" ? "A buffet stretches it best." : "Room for a nicer menu."}`;

  return (
    <div className="relative">
      <div aria-hidden className="absolute -inset-3 -z-10 rotate-1 rounded-[1.75rem] border border-gold/40 bg-blush/50 sm:-inset-4" />
      <div className="rounded-card border border-line bg-card p-5 shadow-[0_24px_60px_-28px] shadow-rose-dark/40 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-gold">Sample plan</p>
            <p className="mt-1 font-display text-2xl leading-tight text-ink">{s.title}</p>
            <p className="mt-0.5 text-sm text-muted">
              {s.guests} guests, {s.where}
            </p>
          </div>
          <CountryToggle />
        </div>

        <div className="mt-5 flex items-end justify-between gap-3 border-y border-line py-4">
          <div>
            <p className="text-xs text-muted">Total budget</p>
            <p className="font-display text-4xl leading-none text-ink">{money(s.budget, country)}</p>
          </div>
          <p className="text-right text-xs text-muted">
            {money(r.perGuest, country)}
            <br />
            per guest in all
          </p>
        </div>

        <ul className="mt-5 space-y-3.5" aria-label="How the budget is split">
          {rows.map((l, i) => (
            <li key={l.key}>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span className="min-w-0 truncate text-ink">{l.label}</span>
                <span className="shrink-0 font-semibold tabular-nums text-ink">{money(l.allocated, country)}</span>
              </div>
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-paper">
                <div className={`h-full rounded-full transition-[width] duration-700 ease-out motion-reduce:transition-none ${BAR[i % BAR.length]}`} style={{ width: `${Math.max(4, (l.allocated / max) * 100)}%` }} />
              </div>
            </li>
          ))}
        </ul>

        <p className="mt-5 rounded-xl bg-sage-soft px-4 py-3 text-sm leading-relaxed text-ink">
          <span className="font-semibold text-sage">Reality check: </span>
          {note}
        </p>

        <div className="mt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Coming up</p>
          <ul className="mt-2 space-y-2">
            {s.checklist.map(([t, due]) => (
              <li key={t} className="flex items-center gap-3 text-sm">
                <span aria-hidden className="h-5 w-5 shrink-0 rounded-full border-2 border-line" />
                <span className="min-w-0 flex-1 text-ink">{t}</span>
                <span className="shrink-0 rounded-full bg-blush px-2.5 py-0.5 text-xs font-medium text-rose-dark">{due}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
