"use client";
import Link from "next/link";
import { usePlans } from "@/lib/store";
import { EventCard } from "@/components/planner/EventCard";
import { PageShell, Skeleton, btnPrimary } from "@/components/planner/ui";

export default function MyEventsPage() {
  const plans = usePlans();
  return (
    <PageShell>
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">Your planner</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-ink sm:text-4xl">My events</h1>
        </div>
        {plans && plans.length > 0 && (
          <Link href="/plan/new" className={`${btnPrimary} shrink-0 !min-h-11 !px-5 text-sm`}>
            New event
          </Link>
        )}
      </div>

      <div className="mt-6">
        {plans === null ? (
          <div className="grid gap-4 sm:grid-cols-2" aria-busy="true" aria-label="Loading your events">
            <Skeleton className="h-44" />
            <Skeleton className="h-44" />
          </div>
        ) : plans.length === 0 ? (
          <div className="rounded-[1.5rem] border border-dashed border-rose/40 bg-blush/40 px-6 py-14 text-center">
            <div className="mx-auto mb-5 flex size-14 items-center justify-center rounded-full bg-card text-rose" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3l1.8 4.6L18.5 9l-4.7 1.4L12 15l-1.8-4.6L5.5 9l4.7-1.4L12 3z" />
                <path d="M19 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2z" />
              </svg>
            </div>
            <h2 className="font-display text-2xl font-semibold text-ink">No events yet</h2>
            <p className="mx-auto mt-2 max-w-sm text-base text-muted">
              Tell us your budget and guest count. We will split it across every expense and build your checklist.
            </p>
            <Link href="/plan/new" className={`${btnPrimary} mt-6`}>
              Plan your first event
            </Link>
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2">
            {plans.map((p) => (
              <EventCard key={p.id} plan={p} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
