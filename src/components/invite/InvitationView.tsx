"use client";
import Link from "next/link";
import type { ReactNode } from "react";
import type { EventPlan } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import Hero from "./Hero";
import { Divider, THEMES, type Theme } from "./themes";
import { downloadIcs, fmtTime, venueMapLinks } from "./utils";

function Section({ T, left, n, title, children }: { T: Theme; left: boolean; n: string; title: string; children: ReactNode }) {
  return (
    <section className="px-5 py-10 @md:py-14">
      <div className="mx-auto max-w-xl">
        <div className={`mb-7 ${left ? "text-left" : "text-center"}`}>
          {left && <p className="mb-2 text-xs font-bold tracking-[0.3em] text-rose">{n}</p>}
          <h2 className={T.sectionTitle}>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function VenueCard({ T, label, venue, when, mapUrl }: { T: Theme; label: string; venue: string; when: string; mapUrl: string | null }) {
  return (
    <div className={T.card}>
      <p className={T.eyebrow}>{label}</p>
      <p className={`mt-3 ${T.display} text-xl leading-snug`}>{venue}</p>
      {when && <p className={`mt-1.5 text-sm ${T.muted}`}>{when}</p>}
      {mapUrl && (
        <a href={mapUrl} target="_blank" rel="noopener noreferrer" className={`${T.btnGhost} mt-5`}>
          Open in Maps
        </a>
      )}
    </div>
  );
}

/**
 * The invitation exactly as a guest sees it. Used by the public page and the editor preview.
 * Layout uses container queries, so it adapts to the width of its box (phone frame or full screen).
 * `rsvp` is the reply form, passed in so the editor can show a non-saving version.
 */
export default function InvitationView({ plan, rsvp, preview = false }: { plan: EventPlan; rsvp: ReactNode; preview?: boolean }) {
  const inv = plan.invitation;
  const T = THEMES[inv.template];
  const left = inv.template === "modern";
  const align = left ? "text-left" : "text-center";
  const links = venueMapLinks(inv);
  const dateLabel = plan.date ? fmtDate(plan.date, plan.country) : "";
  const ceremonyWhen = [dateLabel, fmtTime(inv.ceremonyTime)].filter(Boolean).join(" at ");
  const receptionWhen = [inv.receptionTime ? dateLabel : "", fmtTime(inv.receptionTime)].filter(Boolean).join(" at ");

  const schedule = inv.schedule.filter((s) => s.label.trim() || s.time);
  const groups = new Map<string, string[]>();
  for (const e of inv.entourage) {
    const name = e.name.trim();
    if (!name) continue;
    const role = e.role.trim() || "With us";
    groups.set(role, [...(groups.get(role) ?? []), name]);
  }

  const hasDetails = Boolean(inv.ceremonyVenue.trim() || inv.receptionVenue.trim() || inv.dressCode.trim() || plan.date);
  let n = 0;
  const num = () => String(++n).padStart(2, "0");

  return (
    <article className={`@container relative ${T.root}`}>
      <Hero plan={plan} />

      {inv.message.trim() && (
        <section className="px-5 pb-4 pt-2 @md:pb-8">
          <div className="mx-auto max-w-xl">
            <div className="mb-7">
              <Divider template={inv.template} />
            </div>
            <p className={`whitespace-pre-line text-balance text-lg leading-relaxed @md:text-xl ${align} ${inv.template === "classic" ? "font-display italic" : ""}`}>{inv.message.trim()}</p>
          </div>
        </section>
      )}

      {hasDetails && (
        <Section T={T} left={left} n={num()} title="The details">
          <div className={`grid gap-4 ${inv.ceremonyVenue.trim() && inv.receptionVenue.trim() ? "@md:grid-cols-2" : ""}`}>
            {inv.ceremonyVenue.trim() && <VenueCard T={T} label="Ceremony" venue={inv.ceremonyVenue.trim()} when={ceremonyWhen} mapUrl={links.ceremony} />}
            {inv.receptionVenue.trim() && <VenueCard T={T} label="Reception" venue={inv.receptionVenue.trim()} when={receptionWhen} mapUrl={links.reception} />}
          </div>
          {inv.dressCode.trim() && (
            <div className={`${T.card} mt-4`}>
              <p className={T.eyebrow}>Dress code</p>
              <p className={`mt-2 ${T.display} text-lg`}>{inv.dressCode.trim()}</p>
            </div>
          )}
          {plan.date && (
            <div className={`mt-6 flex ${left ? "justify-start" : "justify-center"}`}>
              <button type="button" onClick={() => downloadIcs(plan)} className={T.btn}>
                Add to calendar
              </button>
            </div>
          )}
        </Section>
      )}

      {schedule.length > 0 && (
        <Section T={T} left={left} n={num()} title="The day">
          <ol className="mx-auto max-w-sm">
            {schedule.map((s, i) => (
              <li key={i} className="grid grid-cols-[5.25rem_1fr] gap-x-5">
                <span className={`pt-3 text-right text-sm font-semibold ${T.accent}`}>{fmtTime(s.time)}</span>
                <span className={`relative border-l pb-5 pl-5 pt-3 ${T.rule} ${i === schedule.length - 1 ? "border-transparent" : ""}`}>
                  <i aria-hidden className={`absolute -left-[5px] top-[1.15rem] h-2.5 w-2.5 rounded-full ${T.dot}`} />
                  {s.label}
                </span>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {groups.size > 0 && (
        <Section T={T} left={left} n={num()} title={plan.type === "wedding" ? "Our wedding party" : "With us on the day"}>
          <div className={`grid gap-x-6 gap-y-7 ${groups.size > 1 ? "grid-cols-2" : ""} ${align}`}>
            {[...groups].map(([role, names]) => (
              <div key={role}>
                <p className={T.eyebrow}>{role}</p>
                <ul className="mt-2.5 space-y-1.5">
                  {names.map((name, i) => (
                    <li key={i} className={`${T.display} text-lg leading-snug`}>
                      {name}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>
      )}

      <Section T={T} left={left} n={num()} title="Will you join us?">
        {inv.rsvpDeadline && <p className={`-mt-3 mb-6 text-sm ${T.muted} ${align}`}>Please reply by {fmtDate(inv.rsvpDeadline, plan.country)}.</p>}
        {rsvp}
      </Section>

      <footer className={`border-t px-5 py-8 text-center text-xs ${T.rule} ${T.muted}`}>
        <p>
          Made with{" "}
          <Link href="/" target={preview ? "_blank" : undefined} rel={preview ? "noopener noreferrer" : undefined} className={`font-semibold ${T.link}`}>
            Celebra
          </Link>
          . Plan your own event free.
        </p>
      </footer>
    </article>
  );
}
