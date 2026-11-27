"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { CostArea, Country, EventType } from "@/lib/types";
import { AREAS, AREA_LABEL, EVENT_LABEL, planBudget } from "@/lib/budget";
import { createPlan } from "@/lib/store";
import { fmtDate, money } from "@/lib/format";
import { Chip, NumInput, ProgressBar, TierBadge, btnGhost, btnPrimary, cardCls, inputCls, labelCls, todayIso } from "./ui";

const STEPS = 7;
const TYPES: EventType[] = ["wedding", "baptism", "birthday", "debut", "kids_party", "anniversary"];
const TYPE_BLURB: Record<EventType, string> = {
  wedding: "Ceremony and reception",
  baptism: "Christening and celebration",
  birthday: "Any age, any theme",
  debut: "A grand 18th",
  kids_party: "Games, cake and fun",
  anniversary: "Years worth celebrating",
};

const GUEST_CHIPS: Record<EventType, number[]> = {
  wedding: [50, 100, 150, 200, 300],
  debut: [50, 100, 150, 200, 300],
  baptism: [20, 40, 60, 80, 100, 150],
  birthday: [20, 40, 60, 80, 100, 150],
  anniversary: [20, 40, 60, 80, 100, 150],
  kids_party: [15, 25, 40, 60, 80],
};

const BUDGET_CHIPS: Record<Country, Record<EventType, number[]>> = {
  PH: {
    wedding: [300000, 500000, 800000, 1200000, 2000000],
    baptism: [30000, 50000, 80000, 120000, 200000],
    birthday: [30000, 50000, 80000, 120000, 200000],
    debut: [200000, 350000, 500000, 800000, 1200000],
    kids_party: [20000, 35000, 50000, 80000, 120000],
    anniversary: [40000, 80000, 150000, 250000, 400000],
  },
  US: {
    wedding: [15000, 30000, 45000, 70000, 100000],
    baptism: [2000, 4000, 7000, 12000, 20000],
    birthday: [1500, 3000, 5000, 8000, 15000],
    debut: [8000, 15000, 25000, 40000, 60000],
    kids_party: [800, 1500, 3000, 5000, 8000],
    anniversary: [3000, 6000, 10000, 20000, 40000],
  },
};

const COUPLE: EventType[] = ["wedding", "anniversary"];

const NOUN: Record<EventType, string> = {
  wedding: "Wedding",
  baptism: "Baptism",
  birthday: "Birthday",
  debut: "Debut",
  kids_party: "Birthday Party",
  anniversary: "Anniversary",
};

function suggestTitle(type: EventType, names: string[]) {
  const [a, b] = names.map((n) => n.trim());
  const isCouple = COUPLE.includes(type);
  const who = isCouple ? [a, b].filter(Boolean).join(" & ") : a;
  if (!who) return "";
  const poss = !isCouple && who.endsWith("s") ? who + "'" : who + "'s";
  return `${poss} ${NOUN[type]}`;
}

interface Draft {
  country: Country | null;
  type: EventType | null;
  names: string[];
  title: string;
  titleTouched: boolean;
  date: string;
  area: CostArea | null;
  city: string;
  guests: number;
  budget: number;
}

const OPTION =
  "flex min-h-16 w-full items-center gap-4 rounded-2xl border bg-card px-5 py-4 text-left transition active:scale-[.99]";

export function Wizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [saving, setSaving] = useState(false);
  const [d, setD] = useState<Draft>({
    country: null,
    type: null,
    names: ["", ""],
    title: "",
    titleTouched: false,
    date: "",
    area: null,
    city: "",
    guests: 0,
    budget: 0,
  });
  const set = (p: Partial<Draft>) => setD((prev) => ({ ...prev, ...p }));
  const today = todayIso();

  const country = d.country ?? "PH";
  const couple = d.type ? COUPLE.includes(d.type) : false;

  function setNames(names: string[]) {
    const nextDraft: Partial<Draft> = { names };
    if (!d.titleTouched && d.type) nextDraft.title = suggestTitle(d.type, names);
    set(nextDraft);
  }

  const canNext = [
    !!d.country,
    !!d.type,
    d.title.trim().length > 0,
    !!d.date && d.date >= today,
    !!d.area,
    d.guests >= 1,
    d.budget >= 1,
  ][step];

  function next() {
    if (!canNext) return;
    if (step < STEPS - 1) {
      setStep(step + 1);
      window.scrollTo({ top: 0 });
    } else finish();
  }
  function back() {
    setStep(step - 1);
    window.scrollTo({ top: 0 });
  }
  function finish() {
    if (!d.country || !d.type || !d.area || saving) return;
    setSaving(true);
    const plan = createPlan({
      country: d.country,
      type: d.type,
      area: d.area,
      city: d.city.trim(),
      title: d.title.trim(),
      honorees: d.names.map((n) => n.trim()).filter(Boolean),
      date: d.date,
      guests: d.guests,
      budget: d.budget,
    });
    router.push(`/plan/${plan.id}`);
  }

  const calc =
    step === 6 && d.country && d.type && d.area && d.guests > 0
      ? planBudget({ country: d.country, type: d.type, area: d.area, guests: d.guests, budget: d.budget })
      : null;

  return (
    <div className="mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col px-4 pb-8 pt-4">
      <div className="flex items-center justify-between">
        {step === 0 ? (
          <Link href="/" className="inline-flex min-h-11 items-center gap-1 pr-3 text-sm font-semibold text-muted hover:text-ink">
            <Arrow /> Home
          </Link>
        ) : (
          <button type="button" onClick={back} className="inline-flex min-h-11 items-center gap-1 pr-3 text-sm font-semibold text-muted hover:text-ink">
            <Arrow /> Back
          </button>
        )}
        <Link href="/" className="font-display text-xl font-semibold text-ink">
          Celebra
        </Link>
        <span className="w-16 text-right text-sm font-medium text-muted" aria-live="polite">
          {step + 1} of {STEPS}
        </span>
      </div>
      <div className="mt-2">
        <ProgressBar value={step + 1} max={STEPS} label="Setup progress" />
      </div>

      <form
        className="flex flex-1 flex-col"
        onSubmit={(e) => {
          e.preventDefault();
          next();
        }}
      >
        <div className="flex-1 pt-8">
          {step === 0 && (
            <Screen title="Where is your celebration?" hint="This sets your currency and local price ranges.">
              <div role="radiogroup" aria-label="Country" className="grid gap-3">
                {(
                  [
                    ["PH", "Philippines", "Prices in PHP"],
                    ["US", "United States", "Prices in USD"],
                  ] as [Country, string, string][]
                ).map(([c, name, sub]) => (
                  <button
                    key={c}
                    type="button"
                    role="radio"
                    aria-checked={d.country === c}
                    onClick={() => {
                      set({ country: c, area: d.country === c ? d.area : null, budget: d.country === c ? d.budget : 0 });
                      setStep(1);
                    }}
                    className={`${OPTION} ${d.country === c ? "border-rose bg-blush/50" : "border-line hover:border-rose/50"}`}
                  >
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-blush font-display text-sm font-semibold text-rose-dark">{c}</span>
                    <span>
                      <span className="block font-display text-xl font-semibold text-ink">{name}</span>
                      <span className="block text-sm text-muted">{sub}</span>
                    </span>
                  </button>
                ))}
              </div>
            </Screen>
          )}

          {step === 1 && (
            <Screen title="What are you celebrating?" hint="We will build the right budget split and checklist for it.">
              <div role="radiogroup" aria-label="Event type" className="grid grid-cols-2 gap-3">
                {TYPES.map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="radio"
                    aria-checked={d.type === t}
                    onClick={() => {
                      set({ type: t, title: d.titleTouched ? d.title : suggestTitle(t, d.names), budget: d.type === t ? d.budget : 0 });
                      setStep(2);
                    }}
                    className={`flex min-h-28 flex-col justify-between rounded-2xl border bg-card p-4 text-left transition active:scale-[.98] ${
                      d.type === t ? "border-rose bg-blush/50" : "border-line hover:border-rose/50"
                    }`}
                  >
                    <span className="font-display text-lg font-semibold leading-snug text-ink">{EVENT_LABEL[t]}</span>
                    <span className="mt-2 text-xs text-muted">{TYPE_BLURB[t]}</span>
                  </button>
                ))}
              </div>
            </Screen>
          )}

          {step === 2 && d.type && (
            <Screen
              title={couple ? "Who is celebrating?" : d.type === "baptism" ? "Who is the little one?" : "Who is the celebrant?"}
              hint="You can change the title anytime."
            >
              <div className="grid gap-4">
                {couple ? (
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="n1" className={labelCls}>First name</label>
                      <input id="n1" className={inputCls} autoComplete="off" value={d.names[0]} onChange={(e) => setNames([e.target.value, d.names[1]])} />
                    </div>
                    <div>
                      <label htmlFor="n2" className={labelCls}>Partner&apos;s name</label>
                      <input id="n2" className={inputCls} autoComplete="off" value={d.names[1]} onChange={(e) => setNames([d.names[0], e.target.value])} />
                    </div>
                  </div>
                ) : (
                  <div>
                    <label htmlFor="n1" className={labelCls}>{d.type === "baptism" || d.type === "kids_party" ? "Child's name" : "Celebrant's name"}</label>
                    <input id="n1" className={inputCls} autoComplete="off" value={d.names[0]} onChange={(e) => setNames([e.target.value, ""])} />
                  </div>
                )}
                <div>
                  <label htmlFor="title" className={labelCls}>Event title</label>
                  <input
                    id="title"
                    className={inputCls}
                    autoComplete="off"
                    value={d.title}
                    placeholder={EVENT_LABEL[d.type]}
                    onChange={(e) => set({ title: e.target.value, titleTouched: e.target.value.length > 0 })}
                  />
                </div>
              </div>
            </Screen>
          )}

          {step === 3 && (
            <Screen title="When is the big day?" hint="Pick the date. Your checklist counts back from it.">
              <label htmlFor="date" className={labelCls}>Event date</label>
              <input id="date" type="date" min={today} className={inputCls} value={d.date} onChange={(e) => set({ date: e.target.value })} />
              {d.date && d.date < today && <p className="mt-2 text-sm text-danger">Choose today or a later date.</p>}
              {d.date && d.date >= today && <p className="mt-2 text-sm text-muted">{fmtDate(d.date, country)}</p>}
              <div className="mt-5 flex flex-wrap gap-2">
                {[3, 6, 9, 12].map((m) => {
                  const dt = new Date();
                  dt.setMonth(dt.getMonth() + m);
                  const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
                  return (
                    <Chip key={m} active={d.date === iso} onClick={() => set({ date: iso })}>
                      In {m} months
                    </Chip>
                  );
                })}
              </div>
            </Screen>
          )}

          {step === 4 && d.country && (
            <Screen title="Where will it be?" hint="Venue and food prices change a lot by area.">
              <div role="radiogroup" aria-label="Area" className="grid gap-3">
                {AREAS[d.country].map((a) => (
                  <button
                    key={a}
                    type="button"
                    role="radio"
                    aria-checked={d.area === a}
                    onClick={() => set({ area: a })}
                    className={`${OPTION} ${d.area === a ? "border-rose bg-blush/50" : "border-line hover:border-rose/50"}`}
                  >
                    <span
                      aria-hidden="true"
                      className={`flex size-6 shrink-0 items-center justify-center rounded-full border-2 ${d.area === a ? "border-rose bg-rose" : "border-line"}`}
                    >
                      {d.area === a && <span className="size-2 rounded-full bg-white" />}
                    </span>
                    <span className="text-base font-semibold text-ink">{AREA_LABEL[a]}</span>
                  </button>
                ))}
              </div>
              <div className="mt-5">
                <label htmlFor="city" className={labelCls}>City or town (optional)</label>
                <input id="city" className={inputCls} autoComplete="address-level2" value={d.city} onChange={(e) => set({ city: e.target.value })} />
              </div>
            </Screen>
          )}

          {step === 5 && d.type && (
            <Screen title="How many guests?" hint="A rough number is fine. You can change it later.">
              <label htmlFor="guests" className={labelCls}>Number of guests</label>
              <NumInput id="guests" label="Number of guests" value={d.guests} onChange={(n) => set({ guests: n })} placeholder="e.g. 100" />
              <div className="mt-5 flex flex-wrap gap-2">
                {GUEST_CHIPS[d.type].map((n) => (
                  <Chip key={n} active={d.guests === n} onClick={() => set({ guests: n })}>
                    {n}
                  </Chip>
                ))}
              </div>
            </Screen>
          )}

          {step === 6 && d.type && d.country && (
            <Screen title="What is your total budget?" hint="Everything included. We will split it for you.">
              <label htmlFor="budget" className={labelCls}>Total budget ({d.country === "PH" ? "PHP" : "USD"})</label>
              <NumInput id="budget" label="Total budget" value={d.budget} onChange={(n) => set({ budget: n })} placeholder={d.country === "PH" ? "e.g. 250000" : "e.g. 15000"} />
              <div className="mt-4 flex flex-wrap gap-2">
                {BUDGET_CHIPS[d.country][d.type].map((n) => (
                  <Chip key={n} active={d.budget === n} onClick={() => set({ budget: n })}>
                    {money(n, d.country!, { compact: true })}
                  </Chip>
                ))}
              </div>

              {calc && (
                <div className={`${cardCls} mt-6 bg-paper`} aria-live="polite">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-muted">Live check</span>
                    {d.budget > 0 && <TierBadge tier={calc.tier} />}
                  </div>
                  {d.budget > 0 ? (
                    <>
                      <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
                        <span className="font-display text-3xl font-semibold text-ink">{money(calc.foodPerGuest, d.country)}</span>
                        <span className="text-sm text-muted">for food per guest</span>
                      </div>
                      <p className="mt-1 text-sm text-muted">
                        {money(calc.perGuest, d.country)} per guest in total, {d.guests} guests
                      </p>
                      {calc.warnings.length > 0 && (
                        <ul className="mt-3 space-y-2">
                          {calc.warnings.map((w) => (
                            <li key={w} className={`rounded-xl px-3 py-2.5 text-sm ${calc.tier === "under" ? "bg-danger/10 text-danger" : "bg-gold/15 text-ink"}`}>
                              {w}
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <p className="mt-2 text-sm text-muted">Enter a budget to see how far it goes for {d.guests} guests.</p>
                  )}
                  <div className="mt-4 border-t border-line pt-4">
                    <div className="mb-2 text-sm font-semibold text-ink">Budget for {d.guests} guests</div>
                    <div className="flex flex-wrap gap-2">
                      {(["basic", "standard", "premium"] as const).map((t) => (
                        <Chip key={t} active={d.budget === calc.suggested[t]} onClick={() => set({ budget: calc.suggested[t] })}>
                          {t[0].toUpperCase() + t.slice(1)} {money(calc.suggested[t], d.country!, { compact: true })}
                        </Chip>
                      ))}
                    </div>
                    <p className="mt-2 text-xs text-muted">Tap one to use it. These are planning estimates, not quotes.</p>
                  </div>
                </div>
              )}
            </Screen>
          )}
        </div>

        {step > 0 && (
          <div className="sticky bottom-0 -mx-4 mt-6 border-t border-line bg-paper/95 px-4 py-3 backdrop-blur">
            <button type="submit" disabled={!canNext || saving} className={`${btnPrimary} w-full`}>
              {step === STEPS - 1 ? (saving ? "Creating your plan..." : "Create my plan") : "Continue"}
            </button>
          </div>
        )}
      </form>
      {step === 0 && (
        <p className="mt-6 text-center text-sm text-muted">
          Already planning?{" "}
          <Link href="/plan" className={`${btnGhost} ml-1`}>
            My events
          </Link>
        </p>
      )}
    </div>
  );
}

function Screen({ title, hint, children }: { title: string; hint: string; children: React.ReactNode }) {
  return (
    <section>
      <h1 className="font-display text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h1>
      <p className="mb-6 mt-2 text-base text-muted">{hint}</p>
      {children}
    </section>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}
