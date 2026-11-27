import Link from "next/link";
import BudgetCard from "./BudgetCard";
import Icon from "./Icon";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[radial-gradient(48rem_26rem_at_85%_-8%,var(--color-blush),transparent),radial-gradient(40rem_22rem_at_-10%_100%,var(--color-sage-soft),transparent)]">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 pb-20 pt-12 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:pb-28 lg:pt-20">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-card/70 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-rose-dark">
            For the Philippines and the US
          </p>
          <h1 className="mt-6 text-balance font-display text-[2.75rem] leading-[1.02] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            Tell us your budget. <em className="font-normal text-rose">We plan the rest.</em>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
            Weddings, baptisms, birthdays, debuts and kids&apos; parties. Celebra splits your budget across every expense, builds a checklist with due dates, and gives you an invitation your guests can answer from their phone.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/plan/new" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-rose px-8 text-base font-semibold text-card shadow-lg shadow-rose/25 transition-colors hover:bg-rose-dark">
              Plan my event free
              <Icon name="arrow" className="h-5 w-5" />
            </Link>
            <a href="#how" className="inline-flex min-h-14 items-center justify-center rounded-full border border-ink/20 bg-card/60 px-8 text-base font-semibold text-ink transition-colors hover:border-ink">
              See how it works
            </a>
          </div>
          <ul className="mt-8 flex flex-col gap-2 text-sm text-muted sm:flex-row sm:flex-wrap sm:gap-x-6">
            {["Free to start", "Nothing to install, works in your phone browser", "Prices in pesos or dollars"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 shrink-0 text-sage" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mx-auto w-full max-w-md lg:max-w-none">
          <BudgetCard />
        </div>
      </div>
    </section>
  );
}
