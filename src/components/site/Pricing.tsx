"use client";
import Link from "next/link";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { CountryToggle, useCountry } from "./country";

const FREE = ["Budget planner and smart split", "Checklist with due dates", "Vendor and payment tracker", "Basic online invitation with RSVP link"];
const PACK: { text: string; soon?: boolean }[] = [
  { text: "Everything in Free" },
  { text: "Premium invitation designs" },
  { text: "Unlimited RSVPs" },
  { text: "HD tarpaulin and welcome sign files", soon: true },
  { text: "60-second event video, no watermark", soon: true },
];

export default function Pricing() {
  const { country } = useCountry();
  const price = country === "PH" ? "PHP 699" : "USD 39";
  return (
    <section id="pricing" aria-labelledby="pricing-title" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading id="pricing-title" eyebrow="Pricing" title="Free to plan. Pay once, only if you want the extras." center>
          No subscription. The Event Pack is a one-time payment for a single event.
        </SectionHeading>
        <div className="mt-8 flex justify-center">
          <CountryToggle />
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-card border border-line bg-card p-7 sm:p-8">
            <h3 className="font-display text-2xl text-ink">Free</h3>
            <p className="mt-3 font-display text-5xl leading-none text-ink">
              {country === "PH" ? "PHP 0" : "USD 0"}
            </p>
            <p className="mt-2 text-sm text-muted">No card needed</p>
            <ul className="mt-7 flex-1 space-y-3.5">
              {FREE.map((t) => (
                <li key={t} className="flex gap-3 text-ink">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-sage" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/plan/new" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-paper transition-colors hover:bg-rose-dark">
              Plan my event free
            </Link>
          </div>

          <div className="relative flex flex-col rounded-card border-2 border-rose bg-card p-7 shadow-[0_24px_60px_-34px] shadow-rose-dark/50 sm:p-8">
            <span className="absolute -top-3.5 left-7 rounded-full bg-rose px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-card">Event Pack</span>
            <h3 className="font-display text-2xl text-ink">Event Pack</h3>
            <p className="mt-3 font-display text-5xl leading-none text-ink">{price}</p>
            <p className="mt-2 text-sm text-muted">One-time, per event</p>
            <ul className="mt-7 flex-1 space-y-3.5">
              {PACK.map((p) => (
                <li key={p.text} className="flex gap-3 text-ink">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-rose" />
                  <span>
                    {p.text}
                    {p.soon && <span className="ml-2 inline-block rounded-full bg-gold/15 px-2.5 py-0.5 align-middle text-xs font-semibold text-ink">Coming soon</span>}
                  </span>
                </li>
              ))}
            </ul>
            <a href="#early-access" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-full bg-rose px-6 text-sm font-semibold text-card transition-colors hover:bg-rose-dark">
              Get early access
            </a>
            <p className="mt-3 text-center text-xs text-muted">The pack is not on sale yet. Join early access and we will tell you when it opens.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
