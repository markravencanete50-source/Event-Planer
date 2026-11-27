import type { EventPlan, EventType } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import Countdown from "./Countdown";
import { Confetti, Flourish, Sprig, THEMES } from "./themes";
import { eventStart, fmtWeekday, honoreeLine } from "./utils";

const EYEBROW: Record<EventType, string> = {
  wedding: "Together with their families",
  baptism: "Join us in celebrating",
  birthday: "Come celebrate with us",
  debut: "You are invited to a debut",
  kids_party: "Let's party!",
  anniversary: "Celebrate with us",
};

function Photo({ src, alt, className }: { src: string; alt: string; className: string }) {
  // Data URLs and user-supplied URLs cannot go through next/image.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} className={className} />;
}

export default function Hero({ plan }: { plan: EventPlan }) {
  const inv = plan.invitation;
  const T = THEMES[inv.template];
  const headline = inv.headline.trim() || plan.title;
  const names = honoreeLine(plan.honorees);
  const showNames = names && !plan.honorees.every((h) => headline.toLowerCase().includes(h.trim().toLowerCase()));
  const date = plan.date ? fmtDate(plan.date, plan.country) : "";
  const weekday = plan.date ? fmtWeekday(plan.date, plan.country) : "";
  const eyebrow = EYEBROW[plan.type];
  const alt = names ? `Photo of ${names}` : "Photo for the invitation";
  const initial = (plan.honorees[0] || headline || "C").trim().charAt(0).toUpperCase();
  const target = eventStart(plan);

  if (inv.template === "classic") {
    return (
      <header className="px-4 py-8 @md:px-8 @md:py-12">
        <div className="mx-auto max-w-xl border border-gold/60 p-1.5">
          <div className="border border-gold/35 px-5 py-12 text-center @md:px-10 @md:py-16">
            <p className={T.eyebrow}>{eyebrow}</p>
            <h1 className="mt-5 text-balance font-display text-[2.6rem] italic leading-[1.06] @md:text-6xl">{headline}</h1>
            {showNames && <p className="mt-3 font-display text-xl text-muted">{names}</p>}
            <Flourish className="my-7" />
            {inv.photoUrl ? (
              <div className="mx-auto mb-8 h-72 w-56 rounded-[999px] border border-gold p-1.5">
                <Photo src={inv.photoUrl} alt={alt} className="h-full w-full rounded-[999px] object-cover" />
              </div>
            ) : (
              <div aria-hidden className="mx-auto mb-8 flex h-24 w-24 items-center justify-center rounded-full border border-gold/70 p-1.5">
                <span className="flex h-full w-full items-center justify-center rounded-full border border-gold/40 font-display text-4xl italic text-gold">{initial}</span>
              </div>
            )}
            {date && (
              <>
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.3em] text-muted">{weekday}</p>
                <p className="mt-1 font-display text-3xl">{date}</p>
              </>
            )}
            <Countdown target={target} template="classic" />
          </div>
        </div>
      </header>
    );
  }

  if (inv.template === "garden") {
    return (
      <header className="relative overflow-hidden px-5 pb-14 pt-16 text-center">
        <Sprig className="absolute -left-3 -top-2 h-44 w-36 text-sage/40" />
        <Sprig className="absolute -right-3 -top-2 h-44 w-36 -scale-x-100 text-sage/40" />
        <div className="relative mx-auto max-w-xl">
          <p className={T.eyebrow}>{eyebrow}</p>
          <h1 className="mt-4 text-balance font-display text-[2.6rem] leading-[1.05] text-sage @md:text-6xl">{headline}</h1>
          {showNames && <p className="mt-3 font-display text-xl text-ink/70">{names}</p>}
          {inv.photoUrl ? (
            <div className="mx-auto mt-9 h-80 w-64 overflow-hidden rounded-b-3xl rounded-t-[999px] border-[6px] border-card shadow-xl shadow-sage/30">
              <Photo src={inv.photoUrl} alt={alt} className="h-full w-full object-cover" />
            </div>
          ) : (
            <div aria-hidden className="mx-auto mt-9 flex h-56 w-48 items-end justify-center overflow-hidden rounded-b-3xl rounded-t-[999px] border-[6px] border-card bg-card/60 text-sage/50">
              <Sprig className="h-40 w-32" />
            </div>
          )}
          {date && (
            <p className="mx-auto mt-8 inline-flex flex-col rounded-full bg-card px-7 py-3 text-sage shadow-sm">
              <span className="text-[0.65rem] font-semibold uppercase tracking-[0.28em]">{weekday}</span>
              <span className="font-display text-2xl">{date}</span>
            </p>
          )}
          <Countdown target={target} template="garden" />
        </div>
      </header>
    );
  }

  if (inv.template === "modern") {
    return (
      <header className="relative isolate flex min-h-[34rem] flex-col justify-end overflow-hidden @md:min-h-[42rem]">
        {inv.photoUrl ? (
          <>
            <Photo src={inv.photoUrl} alt={alt} className="absolute inset-0 -z-20 h-full w-full object-cover" />
            <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/75 to-ink/10" />
          </>
        ) : (
          <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-rose" />
            <div className="absolute -right-10 top-24 h-64 w-64 rounded-full border border-gold" />
            <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-ink via-ink/90 to-transparent" />
          </div>
        )}
        <div className="mx-auto w-full max-w-xl px-6 pb-14 pt-28">
          <p className={T.eyebrow}>{eyebrow}</p>
          <h1 className="mt-4 text-balance font-sans text-[2.9rem] font-extrabold uppercase leading-[0.95] tracking-tight @md:text-7xl">{headline}</h1>
          <div aria-hidden className="mt-6 h-1 w-16 bg-rose" />
          {showNames && <p className="mt-5 text-lg font-light text-paper/80">{names}</p>}
          {date && (
            <p className="mt-5">
              <span className="block text-[0.7rem] font-bold uppercase tracking-[0.3em] text-gold">{weekday}</span>
              <span className="mt-1 block text-3xl font-light">{date}</span>
            </p>
          )}
          <Countdown target={target} template="modern" align="left" />
        </div>
      </header>
    );
  }

  return (
    <header className="relative overflow-hidden px-5 pb-14 pt-14 text-center">
      <Confetti />
      <div className="relative mx-auto max-w-xl">
        <p className={T.eyebrow}>{eyebrow}</p>
        <h1 className="mt-3 -rotate-2 text-balance font-display text-5xl font-black leading-[0.98] text-rose-dark @md:text-7xl">{headline}</h1>
        {showNames && <p className="mt-4 font-display text-xl font-bold">{names}</p>}
        {inv.photoUrl ? (
          <div className="mx-auto mt-9 h-60 w-60 rotate-3 overflow-hidden rounded-full border-4 border-ink shadow-[6px_6px_0_0_var(--color-ink)]">
            <Photo src={inv.photoUrl} alt={alt} className="h-full w-full object-cover" />
          </div>
        ) : (
          <div aria-hidden className="mx-auto mt-9 flex h-48 w-48 rotate-3 items-center justify-center rounded-full border-4 border-ink bg-gold shadow-[6px_6px_0_0_var(--color-ink)]">
            <svg viewBox="0 0 24 24" className="h-24 w-24 text-card" fill="currentColor">
              <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.7 7-6.3-3.8-6.3 3.8 1.7-7L2 9.2l7.1-.6z" />
            </svg>
          </div>
        )}
        {date && (
          <p className="mt-9 inline-block -rotate-2 rounded-2xl border-2 border-ink bg-gold px-6 py-2.5 shadow-[4px_4px_0_0_var(--color-ink)]">
            <span className="block text-xs font-extrabold uppercase tracking-[0.2em]">{weekday}</span>
            <span className="block font-display text-2xl font-black">{date}</span>
          </p>
        )}
        <Countdown target={target} template="playful" />
      </div>
    </header>
  );
}
