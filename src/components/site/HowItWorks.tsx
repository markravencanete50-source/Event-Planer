import Link from "next/link";
import SectionHeading from "./SectionHeading";

const STEPS = [
  {
    n: "1",
    title: "Tell us your budget",
    body: "Pick the kind of event, the date, how many guests and how much you can spend. It takes about a minute.",
  },
  {
    n: "2",
    title: "Get your plan",
    body: "We split the money across the expenses that matter for your event and country, tell you honestly if the food budget is too tight, and build a checklist counted back from your date.",
  },
  {
    n: "3",
    title: "Invite and track",
    body: "Design your invitation, share the link, and watch the replies come in. Keep your suppliers and payments in one place.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" aria-labelledby="how-title" className="scroll-mt-16 bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="how-title" eyebrow="How it works" title="From one number to a full plan" center />
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-card border border-line bg-paper p-7">
              <span aria-hidden className="font-display text-6xl italic leading-none text-gold/70">
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-2xl text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 text-center">
          <Link href="/plan/new" className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-7 text-sm font-semibold text-paper transition-colors hover:bg-rose-dark">
            Start with my budget
          </Link>
        </div>
      </div>
    </section>
  );
}
