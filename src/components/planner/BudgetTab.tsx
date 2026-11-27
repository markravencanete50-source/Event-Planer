"use client";
import { useState } from "react";
import type { BudgetLine, EventPlan } from "@/lib/types";
import { planBudget } from "@/lib/budget";
import { savePlan } from "@/lib/store";
import { money } from "@/lib/format";
import { NumInput, ProgressBar, Stat, TierBadge, btnGhost, btnPrimary, cardCls, labelCls } from "./ui";

export function BudgetTab({ plan }: { plan: EventPlan }) {
  const [offer, setOffer] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const c = plan.country;
  const m = (n: number) => money(n, c);

  const calc = planBudget({ country: c, type: plan.type, area: plan.area, guests: plan.guests, budget: plan.budget });
  const vendorKeys = new Set(plan.vendors.map((v) => v.category));

  const planned = plan.lines.reduce((s, l) => s + l.allocated, 0);
  const quoted = plan.lines.reduce((s, l) => s + l.actual, 0);
  const paid = plan.lines.reduce((s, l) => s + l.paid, 0);
  const projected = plan.lines.reduce((s, l) => s + (l.actual > 0 ? l.actual : l.allocated), 0);
  const over = projected - plan.budget;
  const mismatch = planned !== plan.budget;

  function patch(p: Partial<EventPlan>) {
    savePlan({ ...plan, ...p });
  }
  function setLine(key: string, field: "allocated" | "actual" | "paid", n: number) {
    patch({ lines: plan.lines.map((l) => (l.key === key ? { ...l, [field]: n } : l)) });
  }
  function recalc() {
    const byKey = new Map(calc.lines.map((l) => [l.key, l]));
    const lines: BudgetLine[] = plan.lines.map((l) => {
      const fresh = byKey.get(l.key);
      return fresh ? { ...l, allocated: fresh.allocated } : l;
    });
    for (const l of calc.lines) if (!plan.lines.some((x) => x.key === l.key)) lines.push(l);
    patch({ lines, tier: calc.tier === "under" ? "basic" : calc.tier });
    setOffer(false);
    setConfirming(false);
  }

  return (
    <div className="space-y-5">
      <section className={cardCls} aria-labelledby="budget-sum">
        <h2 id="budget-sum" className="font-display text-xl font-semibold text-ink">
          Your budget
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="total-budget" className={labelCls}>Total budget</label>
            <NumInput
              id="total-budget"
              label="Total budget"
              value={plan.budget}
              onChange={(n) => {
                patch({ budget: n });
                setOffer(true);
              }}
            />
          </div>
          <div>
            <label htmlFor="total-guests" className={labelCls}>Guests</label>
            <NumInput
              id="total-guests"
              label="Guests"
              value={plan.guests}
              onChange={(n) => {
                patch({ guests: n });
                setOffer(true);
              }}
            />
          </div>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-3">
          <Stat label="Projected" value={m(projected)} tone={over > 0 ? "danger" : undefined} />
          <Stat label="Quoted" value={m(quoted)} />
          <Stat label="Paid" value={m(paid)} tone="sage" />
        </div>
        <div className="mt-3">
          <ProgressBar value={paid} secondary={projected} max={Math.max(plan.budget, projected)} danger={over > 0} label="Spending against budget" />
        </div>
        <p className={`mt-2 text-sm font-medium ${over > 0 ? "text-danger" : "text-muted"}`} aria-live="polite">
          {over > 0 ? `Over budget by ${m(over)}` : `${m(-over)} still unplanned or unspent`}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line pt-4 text-sm text-muted">
          <TierBadge tier={calc.tier} />
          <span>
            {m(calc.foodPerGuest)} per guest for food, {m(calc.perGuest)} per guest overall
          </span>
        </div>
      </section>

      {(offer || mismatch) && !confirming && (
        <div role="status" className="rounded-2xl border border-gold/50 bg-gold/10 p-4 text-sm text-ink">
          {mismatch
            ? `Your planned amounts add up to ${m(planned)}, but your budget is ${m(plan.budget)}.`
            : "You changed the budget or guest count."}{" "}
          Recalculate the split to match.
        </div>
      )}

      {calc.warnings.length > 0 && (
        <ul className="space-y-2" aria-label="Budget warnings">
          {calc.warnings.map((w) => (
            <li key={w} className={`rounded-2xl px-4 py-3 text-sm ${calc.tier === "under" ? "bg-danger/10 text-danger" : "bg-gold/15 text-ink"}`}>
              {w}
            </li>
          ))}
        </ul>
      )}

      <div>
        {confirming ? (
          <div className={`${cardCls} border-rose/40 bg-blush/40`}>
            <p className="text-base text-ink">This replaces your planned amounts with a fresh split. Your quotes and payments stay as they are.</p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={recalc} className={`${btnPrimary} !min-h-11 !px-5 text-sm`}>
                Yes, recalculate
              </button>
              <button type="button" onClick={() => setConfirming(false)} className={btnGhost}>
                Keep my amounts
              </button>
            </div>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirming(true)} className={btnGhost}>
            Recalculate split
          </button>
        )}
      </div>

      <section aria-labelledby="lines-h">
        <h2 id="lines-h" className="mb-3 font-display text-xl font-semibold text-ink">
          Where the money goes
        </h2>
        <ul className="space-y-3">
          {plan.lines.map((l) => {
            const fromVendors = vendorKeys.has(l.key);
            const lineOver = l.actual > l.allocated && l.allocated >= 0;
            const share = plan.budget > 0 ? Math.round((l.allocated / plan.budget) * 100) : 0;
            return (
              <li key={l.key} className={`rounded-2xl border bg-card p-4 ${lineOver ? "border-danger/40 bg-danger/[0.03]" : "border-line"}`}>
                <div className="flex items-start justify-between gap-3">
                  <h3 className="min-w-0 text-base font-semibold text-ink">{l.label}</h3>
                  <span className="shrink-0 text-xs font-medium text-muted">{share}% of budget</span>
                </div>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div>
                    <label htmlFor={`a-${l.key}`} className="mb-1 block text-xs font-medium text-muted">Planned</label>
                    <NumInput id={`a-${l.key}`} label={`${l.label} planned`} value={l.allocated} onChange={(n) => setLine(l.key, "allocated", n)} className="!px-3" />
                  </div>
                  <div>
                    <label htmlFor={`q-${l.key}`} className="mb-1 block text-xs font-medium text-muted">Quote</label>
                    <NumInput id={`q-${l.key}`} label={`${l.label} quote`} value={l.actual} disabled={fromVendors} onChange={(n) => setLine(l.key, "actual", n)} className="!px-3" />
                  </div>
                  <div>
                    <label htmlFor={`p-${l.key}`} className="mb-1 block text-xs font-medium text-muted">Paid</label>
                    <NumInput id={`p-${l.key}`} label={`${l.label} paid`} value={l.paid} disabled={fromVendors} onChange={(n) => setLine(l.key, "paid", n)} className="!px-3" />
                  </div>
                </div>
                <div className="mt-3">
                  <ProgressBar value={l.paid} secondary={l.actual} max={Math.max(l.allocated, l.actual)} danger={lineOver} label={`${l.label} spending`} />
                </div>
                <p className={`mt-2 text-xs font-medium ${lineOver ? "text-danger" : "text-muted"}`}>
                  {lineOver
                    ? `Over by ${m(l.actual - l.allocated)}`
                    : l.actual > 0
                      ? `${m(l.allocated - l.actual)} left of planned`
                      : "No quote yet"}
                </p>
                {fromVendors && <p className="mt-1 text-xs text-muted">Quote and paid come from your vendors.</p>}
              </li>
            );
          })}
        </ul>

        <div className={`${cardCls} mt-3 border-ink/15 bg-paper`}>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-muted">Totals</h3>
          <div className="mt-3 grid grid-cols-3 gap-3">
            <Stat label="Planned" value={m(planned)} />
            <Stat label="Quoted" value={m(quoted)} tone={quoted > plan.budget ? "danger" : undefined} />
            <Stat label="Paid" value={m(paid)} tone="sage" />
          </div>
          <p className={`mt-3 text-sm font-medium ${over > 0 ? "text-danger" : "text-muted"}`}>
            {over > 0 ? `Projected spend is ${m(over)} over your ${m(plan.budget)} budget.` : `Projected spend is within your ${m(plan.budget)} budget.`}
          </p>
        </div>
      </section>
    </div>
  );
}
