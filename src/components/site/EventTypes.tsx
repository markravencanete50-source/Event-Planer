import Link from "next/link";
import Icon, { type IconName } from "./Icon";
import SectionHeading from "./SectionHeading";

const TYPES: { icon: IconName; label: string; line: string }[] = [
  { icon: "wedding", label: "Weddings", line: "Venue, rings, entourage, coordinator" },
  { icon: "baptism", label: "Baptisms", line: "Church fee, ninongs and ninangs, giveaways" },
  { icon: "birthday", label: "Birthdays", line: "Food, styling, cake, host" },
  { icon: "debut", label: "Debuts", line: "Gown, 18 roses, 18 candles, program" },
  { icon: "kids", label: "Kids' parties", line: "Kiddie meals, mascot, loot bags" },
  { icon: "anniversary", label: "Anniversaries", line: "Dinner, flowers, photos, music" },
];

export default function EventTypes() {
  return (
    <section aria-labelledby="types-title" className="bg-card py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="types-title" eyebrow="Every kind of celebration" title="Made for the parties that matter" center />
        <ul className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {TYPES.map((t) => (
            <li key={t.label}>
              <Link href="/plan/new" className="group flex h-full flex-col items-center rounded-card border border-line bg-paper px-4 py-7 text-center transition-colors hover:border-gold">
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-blush text-rose-dark transition-colors group-hover:bg-rose group-hover:text-card">
                  <Icon name={t.icon} className="h-7 w-7" />
                </span>
                <span className="mt-4 font-display text-lg text-ink">{t.label}</span>
                <span className="mt-1.5 text-sm leading-snug text-muted">{t.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
