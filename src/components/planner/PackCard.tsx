"use client";
import Link from "next/link";
import type { EventPlan } from "@/lib/types";
import { money } from "@/lib/format";

export function PackCard({ plan }: { plan: EventPlan }) {
  const price = plan.country === "PH" ? money(699, "PH") : money(39, "US");
  const signage = plan.country === "PH" ? "Tarpaulin designer" : "Signage designer";
  return (
    <section
      aria-labelledby="pack-h"
      className="relative overflow-hidden rounded-[1.5rem] border border-gold/40 bg-gradient-to-br from-blush via-paper to-card p-5 sm:p-7"
    >
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">Event Pack</p>
      <h2 id="pack-h" className="mt-1 font-display text-2xl font-semibold text-ink sm:text-3xl">
        Make it yours
      </h2>
      <p className="mt-1 text-base text-muted">Everything your guests will see, designed in minutes.</p>

      <ul className="mt-5 space-y-3">
        <li className="flex items-start justify-between gap-3 rounded-2xl bg-card/80 p-4">
          <div className="min-w-0">
            <div className="text-base font-semibold text-ink">Online invitation</div>
            <div className="text-sm text-muted">A beautiful link with details, map and RSVP.</div>
            <Link href={`/plan/${plan.id}/invite`} className="mt-1 inline-flex min-h-11 items-center text-sm font-semibold text-rose-dark hover:underline">
              Design your invitation
            </Link>
          </div>
        </li>
        <li className="flex items-start justify-between gap-3 rounded-2xl bg-card/80 p-4">
          <div className="min-w-0">
            <div className="text-base font-semibold text-ink">{signage}</div>
            <div className="text-sm text-muted">Print-ready size, ready for the shop.</div>
          </div>
          <span className="shrink-0 rounded-full bg-line/70 px-3 py-1 text-xs font-semibold text-muted">Coming soon</span>
        </li>
        <li className="flex items-start justify-between gap-3 rounded-2xl bg-card/80 p-4">
          <div className="min-w-0">
            <div className="text-base font-semibold text-ink">60-second event video</div>
            <div className="text-sm text-muted">A short film from your photos to share with everyone.</div>
          </div>
          <span className="shrink-0 rounded-full bg-line/70 px-3 py-1 text-xs font-semibold text-muted">Coming soon</span>
        </li>
      </ul>

      <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-display text-3xl font-semibold text-ink">{price}</div>
          <div className="text-sm text-muted">One time, for this event</div>
        </div>
        <button
          type="button"
          disabled
          className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-ink/90 px-6 text-base font-semibold text-white opacity-60 sm:w-auto"
        >
          Payments open soon
        </button>
      </div>
    </section>
  );
}
