"use client";
import Link from "next/link";
import { useParams } from "next/navigation";
import { usePlan } from "@/lib/store";
import { Dashboard } from "@/components/planner/Dashboard";
import { PageShell, Skeleton, btnPrimary } from "@/components/planner/ui";

export default function PlanPage() {
  const params = useParams<{ id: string }>();
  const plan = usePlan(params.id);

  return (
    <PageShell>
      {plan === undefined ? (
        <div className="space-y-6" aria-busy="true" aria-label="Loading your event">
          <Skeleton className="h-52" />
          <Skeleton className="h-12 rounded-full" />
          <Skeleton className="h-64" />
        </div>
      ) : plan === null ? (
        <div className="rounded-[1.5rem] border border-dashed border-rose/40 bg-blush/40 px-6 py-14 text-center">
          <h1 className="font-display text-2xl font-semibold text-ink">We could not find this event</h1>
          <p className="mx-auto mt-2 max-w-sm text-base text-muted">
            Events are saved in the browser you created them in. Open the same browser, or start a new plan.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/plan" className={btnPrimary}>
              My events
            </Link>
            <Link href="/plan/new" className="inline-flex min-h-12 items-center px-4 text-base font-semibold text-rose-dark hover:underline">
              Plan a new event
            </Link>
          </div>
        </div>
      ) : (
        <Dashboard plan={plan} />
      )}
    </PageShell>
  );
}
