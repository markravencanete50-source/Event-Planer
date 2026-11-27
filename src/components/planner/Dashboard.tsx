"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { EventPlan } from "@/lib/types";
import { EVENT_LABEL, planBudget } from "@/lib/budget";
import { deletePlan } from "@/lib/store";
import { fmtDate, money } from "@/lib/format";
import { BudgetTab } from "./BudgetTab";
import { ChecklistTab } from "./ChecklistTab";
import { VendorsTab } from "./VendorsTab";
import { GuestsTab } from "./GuestsTab";
import { PackCard } from "./PackCard";
import { TierBadge, btnDanger, btnGhost, cardCls, daysLabel } from "./ui";

const TABS = [
  { id: "budget", label: "Budget" },
  { id: "checklist", label: "Checklist" },
  { id: "vendors", label: "Vendors" },
  { id: "guests", label: "Guests" },
] as const;
type TabId = (typeof TABS)[number]["id"];

function tabFromHash(): TabId {
  const h = typeof window === "undefined" ? "" : window.location.hash.replace("#", "");
  return TABS.some((t) => t.id === h) ? (h as TabId) : "budget";
}

export function Dashboard({ plan }: { plan: EventPlan }) {
  const router = useRouter();
  const [tab, setTab] = useState<TabId>("budget");
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setTab(tabFromHash());
    const onHash = () => setTab(tabFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  function pick(id: TabId) {
    setTab(id);
    window.history.replaceState(null, "", `#${id}`);
  }

  const calc = planBudget({ country: plan.country, type: plan.type, area: plan.area, guests: plan.guests, budget: plan.budget });
  const done = plan.tasks.filter((t) => t.done).length;

  return (
    <div className="space-y-6">
      <Link href="/plan" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-muted hover:text-ink">
        <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M15 6l-6 6 6 6" />
        </svg>
        My events
      </Link>

      <header className="rounded-[1.5rem] border border-line bg-gradient-to-br from-blush via-paper to-card p-5 sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-rose">{EVENT_LABEL[plan.type]}</span>
          <TierBadge tier={calc.tier} />
        </div>
        <h1 className="mt-2 break-words font-display text-3xl font-semibold leading-tight text-ink sm:text-5xl">{plan.title}</h1>
        {plan.city && <p className="mt-1 text-base text-muted">{plan.city}</p>}
        <dl className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Date</dt>
            <dd className="mt-0.5 text-base font-semibold text-ink">{fmtDate(plan.date, plan.country)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Countdown</dt>
            <dd className="mt-0.5 text-base font-semibold text-rose-dark">{daysLabel(plan.date)}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Guests</dt>
            <dd className="mt-0.5 text-base font-semibold text-ink">{plan.guests}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-muted">Budget</dt>
            <dd className="mt-0.5 text-base font-semibold text-ink">{money(plan.budget, plan.country)}</dd>
          </div>
        </dl>
        <p className="mt-4 text-sm text-muted">
          {done} of {plan.tasks.length} checklist tasks done
        </p>
      </header>

      <div role="tablist" aria-label="Plan sections" className="grid grid-cols-4 gap-1 rounded-full border border-line bg-card p-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`tab-${t.id}`}
            aria-selected={tab === t.id}
            aria-controls={`panel-${t.id}`}
            onClick={() => pick(t.id)}
            className={`min-h-11 rounded-full px-1 text-sm font-semibold transition sm:text-base ${
              tab === t.id ? "bg-rose text-white shadow-sm" : "text-muted hover:bg-blush/50 hover:text-ink"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
        {tab === "budget" && <BudgetTab plan={plan} />}
        {tab === "checklist" && <ChecklistTab plan={plan} />}
        {tab === "vendors" && <VendorsTab plan={plan} />}
        {tab === "guests" && <GuestsTab plan={plan} />}
      </div>

      <PackCard plan={plan} />

      <section className={`${cardCls} border-danger/20`} aria-labelledby="delete-h">
        <h2 id="delete-h" className="text-base font-semibold text-ink">
          Delete this event
        </h2>
        <p className="mt-1 text-sm text-muted">This removes the plan, checklist, vendors and guest replies from this device. It cannot be undone.</p>
        {confirmDelete ? (
          <div className="mt-3 flex flex-wrap items-center gap-2" role="alert">
            <span className="text-sm font-semibold text-ink">Delete {plan.title} for good?</span>
            <button
              type="button"
              onClick={() => {
                deletePlan(plan.id);
                router.push("/plan");
              }}
              className={btnDanger}
            >
              Yes, delete
            </button>
            <button type="button" onClick={() => setConfirmDelete(false)} className={btnGhost}>
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmDelete(true)} className={`${btnGhost} mt-3 text-danger`}>
            Delete event
          </button>
        )}
      </section>
    </div>
  );
}
