import Link from "next/link";
import type { EventPlan } from "@/lib/types";
import { EVENT_LABEL } from "@/lib/budget";
import { fmtDate, money } from "@/lib/format";
import { ProgressBar, daysLabel } from "./ui";

export function EventCard({ plan }: { plan: EventPlan }) {
  const done = plan.tasks.filter((t) => t.done).length;
  const total = plan.tasks.length;
  return (
    <Link
      href={`/plan/${plan.id}`}
      className="group block rounded-[1.25rem] border border-line bg-card p-5 transition hover:-translate-y-0.5 hover:border-rose/40 hover:shadow-[0_12px_30px_-18px_rgba(143,63,44,0.45)]"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <div className="text-xs font-semibold uppercase tracking-[0.14em] text-rose">{EVENT_LABEL[plan.type]}</div>
          <h2 className="mt-1 break-words font-display text-2xl font-semibold leading-tight text-ink">{plan.title}</h2>
        </div>
        <span className="shrink-0 rounded-full bg-blush px-3 py-1 text-xs font-semibold text-rose-dark">{daysLabel(plan.date)}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
        <span>{fmtDate(plan.date, plan.country)}</span>
        <span>{plan.guests} guests</span>
        <span>{money(plan.budget, plan.country)}</span>
      </div>
      <div className="mt-4">
        <div className="mb-1.5 flex justify-between text-xs font-medium text-muted">
          <span>Checklist</span>
          <span>
            {done} of {total} done
          </span>
        </div>
        <ProgressBar value={done} max={total} label={`Checklist progress for ${plan.title}`} />
      </div>
      <div className="mt-4 text-sm font-semibold text-rose-dark group-hover:underline">Open plan</div>
    </Link>
  );
}
