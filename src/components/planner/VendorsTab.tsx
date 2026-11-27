"use client";
import { useState } from "react";
import type { EventPlan, Vendor } from "@/lib/types";
import { savePlan } from "@/lib/store";
import { fmtDate, money, uid } from "@/lib/format";
import { syncLines } from "./helpers";
import { NumInput, btnDanger, btnGhost, btnPrimary, cardCls, inputCls, labelCls, todayIso } from "./ui";

type Draft = Omit<Vendor, "id"> & { id?: string };

function nextAmount(v: Vendor) {
  if (v.paid < v.deposit) return { label: "Deposit", amount: v.deposit - v.paid };
  return { label: "Balance", amount: Math.max(0, v.cost - v.paid) };
}

export function VendorsTab({ plan }: { plan: EventPlan }) {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [removing, setRemoving] = useState<string | null>(null);
  const today = todayIso();
  const c = plan.country;
  const m = (n: number) => money(n, c);
  const labelOf = (key: string) => plan.lines.find((l) => l.key === key)?.label ?? key;

  const upcoming = plan.vendors
    .filter((v) => v.dueDate && nextAmount(v).amount > 0)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));

  function commit(vendors: Vendor[]) {
    savePlan({ ...plan, vendors, lines: syncLines(plan.lines, plan.vendors, vendors) });
  }
  function save(d: Draft) {
    const v: Vendor = { ...d, id: d.id ?? uid(), name: d.name.trim(), contact: d.contact.trim() };
    const exists = plan.vendors.some((x) => x.id === v.id);
    commit(exists ? plan.vendors.map((x) => (x.id === v.id ? v : x)) : [...plan.vendors, v]);
    setDraft(null);
  }
  function remove(id: string) {
    commit(plan.vendors.filter((v) => v.id !== id));
    setRemoving(null);
  }

  function blank(): Draft {
    return { category: plan.lines[0]?.key ?? "", name: "", contact: "", cost: 0, deposit: 0, dueDate: "", paid: 0 };
  }

  return (
    <div className="space-y-5">
      {upcoming.length > 0 && (
        <section className={cardCls} aria-labelledby="upcoming-h">
          <h2 id="upcoming-h" className="font-display text-xl font-semibold text-ink">
            Upcoming payments
          </h2>
          <ul className="mt-3 divide-y divide-line">
            {upcoming.map((v) => {
              const n = nextAmount(v);
              const late = v.dueDate < today;
              return (
                <li key={v.id} className="flex items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <div className="truncate text-base font-semibold text-ink">{v.name}</div>
                    <div className={`text-sm ${late ? "font-semibold text-danger" : "text-muted"}`}>
                      {late ? "Overdue, was due " : "Due "}
                      {fmtDate(v.dueDate, c)}
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="font-display text-lg font-semibold text-ink">{m(n.amount)}</div>
                    <div className="text-xs text-muted">{n.label}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}

      {draft ? (
        <VendorForm
          key={draft.id ?? "new"}
          draft={draft}
          plan={plan}
          onCancel={() => setDraft(null)}
          onSave={save}
        />
      ) : (
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-display text-xl font-semibold text-ink">Your vendors</h2>
          <button type="button" onClick={() => setDraft(blank())} className={`${btnPrimary} !min-h-11 !px-5 text-sm`}>
            Add vendor
          </button>
        </div>
      )}

      {plan.vendors.length === 0 && !draft && (
        <div className="rounded-2xl border border-dashed border-rose/40 bg-blush/30 p-6 text-center">
          <p className="text-base text-muted">
            Add each supplier with their quote and deposit. Their costs flow into your budget automatically.
          </p>
        </div>
      )}

      <ul className="space-y-3">
        {plan.vendors.map((v) => {
          const balance = Math.max(0, v.cost - v.paid);
          return (
            <li key={v.id} className="rounded-2xl border border-line bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="break-words text-base font-semibold text-ink">{v.name}</h3>
                  <p className="text-sm text-muted">{labelOf(v.category)}</p>
                  {v.contact && <p className="mt-0.5 break-words text-sm text-muted">{v.contact}</p>}
                </div>
                <div className="shrink-0 text-right">
                  <div className="font-display text-lg font-semibold text-ink">{m(v.cost)}</div>
                  <div className="text-xs text-muted">Quote</div>
                </div>
              </div>
              <dl className="mt-3 grid grid-cols-3 gap-2 text-sm">
                <div>
                  <dt className="text-xs text-muted">Deposit</dt>
                  <dd className="font-semibold text-ink">{m(v.deposit)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Paid</dt>
                  <dd className="font-semibold text-sage">{m(v.paid)}</dd>
                </div>
                <div>
                  <dt className="text-xs text-muted">Balance</dt>
                  <dd className={`font-semibold ${balance > 0 ? "text-ink" : "text-sage"}`}>{balance > 0 ? m(balance) : "Settled"}</dd>
                </div>
              </dl>
              {v.dueDate && balance > 0 && <p className="mt-2 text-xs text-muted">Next payment due {fmtDate(v.dueDate, c)}</p>}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {removing === v.id ? (
                  <>
                    <span className="text-sm text-ink">Remove this vendor?</span>
                    <button type="button" onClick={() => remove(v.id)} className={btnDanger}>
                      Yes, remove
                    </button>
                    <button type="button" onClick={() => setRemoving(null)} className={btnGhost}>
                      Keep
                    </button>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={() => setDraft({ ...v })} className={btnGhost} aria-label={`Edit ${v.name}`}>
                      Edit
                    </button>
                    <button type="button" onClick={() => setRemoving(v.id)} className={`${btnGhost} text-danger`} aria-label={`Remove ${v.name}`}>
                      Remove
                    </button>
                  </>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function VendorForm({ draft, plan, onSave, onCancel }: { draft: Draft; plan: EventPlan; onSave: (d: Draft) => void; onCancel: () => void }) {
  const [d, setD] = useState<Draft>(draft);
  const set = (p: Partial<Draft>) => setD((x) => ({ ...x, ...p }));
  const ok = d.name.trim().length > 0 && d.category;
  const editing = !!draft.id;
  const cur = plan.country === "PH" ? "PHP" : "USD";

  return (
    <form
      className={`${cardCls} border-rose/40`}
      aria-label={editing ? "Edit vendor" : "Add vendor"}
      onSubmit={(e) => {
        e.preventDefault();
        if (ok) onSave(d);
      }}
    >
      <h2 className="font-display text-xl font-semibold text-ink">{editing ? "Edit vendor" : "Add a vendor"}</h2>
      <div className="mt-4 grid gap-4">
        <div>
          <label htmlFor="v-cat" className={labelCls}>Category</label>
          <select id="v-cat" className={inputCls} value={d.category} onChange={(e) => set({ category: e.target.value })}>
            {plan.lines.map((l) => (
              <option key={l.key} value={l.key}>
                {l.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="v-name" className={labelCls}>Vendor name</label>
          <input id="v-name" className={inputCls} autoComplete="off" value={d.name} onChange={(e) => set({ name: e.target.value })} />
        </div>
        <div>
          <label htmlFor="v-contact" className={labelCls}>Phone, email or link (optional)</label>
          <input id="v-contact" className={inputCls} autoComplete="off" value={d.contact} onChange={(e) => set({ contact: e.target.value })} />
        </div>
        <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-3">
          <div>
            <label htmlFor="v-cost" className={labelCls}>Quote ({cur})</label>
            <NumInput id="v-cost" label="Quote" value={d.cost} onChange={(n) => set({ cost: n })} />
          </div>
          <div>
            <label htmlFor="v-dep" className={labelCls}>Deposit ({cur})</label>
            <NumInput id="v-dep" label="Deposit" value={d.deposit} onChange={(n) => set({ deposit: n })} />
          </div>
          <div>
            <label htmlFor="v-paid" className={labelCls}>Paid so far ({cur})</label>
            <NumInput id="v-paid" label="Paid so far" value={d.paid} onChange={(n) => set({ paid: n })} />
          </div>
        </div>
        <div>
          <label htmlFor="v-due" className={labelCls}>Next payment due (optional)</label>
          <input id="v-due" type="date" className={inputCls} value={d.dueDate} onChange={(e) => set({ dueDate: e.target.value })} />
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        <button type="submit" disabled={!ok} className={`${btnPrimary} !min-h-11 text-sm`}>
          {editing ? "Save changes" : "Save vendor"}
        </button>
        <button type="button" onClick={onCancel} className={btnGhost}>
          Cancel
        </button>
      </div>
    </form>
  );
}
