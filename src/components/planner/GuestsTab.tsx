"use client";
import Link from "next/link";
import type { EventPlan } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { btnPrimary, cardCls, Stat } from "./ui";

export function GuestsTab({ plan }: { plan: EventPlan }) {
  const yes = plan.rsvps.filter((r) => r.attending);
  const no = plan.rsvps.filter((r) => !r.attending);
  const attending = yes.reduce((s, r) => s + (r.count || 1), 0);
  const withMessage = plan.rsvps.filter((r) => r.message.trim());
  const sorted = [...plan.rsvps].sort((a, b) => b.at.localeCompare(a.at));

  return (
    <div className="space-y-5">
      <section className={cardCls}>
        <h2 className="font-display text-xl font-semibold text-ink">Guest replies</h2>
        <div className="mt-4 grid grid-cols-3 gap-3">
          <Stat label="Attending" value={String(attending)} tone="sage" />
          <Stat label="Declined" value={String(no.length)} />
          <Stat label="Messages" value={String(withMessage.length)} />
        </div>
        <p className="mt-3 text-sm text-muted">
          {attending} of your {plan.guests} planned guests have said yes so far.
        </p>
        <Link href={`/plan/${plan.id}/invite`} className={`${btnPrimary} mt-4 w-full sm:w-auto`}>
          Design invitation
        </Link>
      </section>

      {sorted.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-rose/40 bg-blush/30 p-6 text-center">
          <p className="text-base text-muted">
            No replies yet. Once you publish your online invitation, guest replies and messages show up here.
          </p>
        </div>
      ) : (
        <ul className="space-y-3">
          {sorted.map((r) => (
            <li key={r.id} className="rounded-2xl border border-line bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words text-base font-semibold text-ink">{r.name}</h3>
                  <p className="text-xs text-muted">{fmtDate(r.at.slice(0, 10), plan.country)}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                    r.attending ? "bg-sage-soft text-sage" : "bg-line/70 text-muted"
                  }`}
                >
                  {r.attending ? `Attending, ${r.count || 1}` : "Can't make it"}
                </span>
              </div>
              {r.message.trim() && <p className="mt-2 break-words rounded-xl bg-paper px-3 py-2 text-sm text-ink">{r.message}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
