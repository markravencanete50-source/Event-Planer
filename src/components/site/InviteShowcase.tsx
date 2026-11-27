"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import InvitationView from "@/components/invite/InvitationView";
import RsvpForm from "@/components/invite/RsvpForm";
import { TEMPLATES } from "@/components/invite/utils";
import type { Country, EventPlan, Invitation } from "@/lib/types";
import { useCountry } from "./country";
import Icon from "./Icon";
import SectionHeading from "./SectionHeading";

function iso(daysFromNow: number) {
  const d = new Date();
  d.setDate(d.getDate() + daysFromNow);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function samplePlan(country: Country, template: Invitation["template"], date: string): EventPlan {
  const ph = country === "PH";
  return {
    id: "sample",
    slug: "sample",
    type: "baptism",
    country,
    area: ph ? "metro" : "average",
    city: ph ? "Quezon City" : "Austin",
    title: "Mia's Baptism",
    honorees: ["Mia"],
    date,
    guests: 80,
    budget: 0,
    tier: "basic",
    lines: [],
    tasks: [],
    vendors: [],
    rsvps: [],
    pack: false,
    createdAt: "",
    updatedAt: "",
    invitation: {
      template,
      headline: "Mia's Baptism",
      message: "With grateful hearts, we invite you to celebrate this blessed day with our family and friends.",
      photoUrl: "",
      ceremonyVenue: ph ? "St. Joseph Parish Church" : "St. Mary Catholic Church",
      ceremonyTime: "10:00",
      receptionVenue: ph ? "Casa Verde Function Hall" : "The Garden Room",
      receptionTime: "12:00",
      mapUrl: "",
      dressCode: "Soft pastels",
      rsvpDeadline: "",
      entourage: ph
        ? [
            { role: "Ninong", name: "Mark Santos" },
            { role: "Ninang", name: "Grace Reyes" },
          ]
        : [
            { role: "Godfather", name: "Daniel Reyes" },
            { role: "Godmother", name: "Grace Santos" },
          ],
      schedule: [
        { time: "10:00", label: "Baptism ceremony" },
        { time: "12:00", label: "Lunch and program" },
        { time: "14:00", label: "Cake and games" },
      ],
      published: true,
    },
  };
}

export default function InviteShowcase() {
  const { country } = useCountry();
  const [template, setTemplate] = useState<Invitation["template"]>("garden");
  // Fixed date for the server render, then a date about two months out so the countdown looks alive.
  const [date, setDate] = useState("2027-03-13");
  useEffect(() => setDate(iso(62)), []);
  const plan = samplePlan(country, template, date);

  return (
    <section id="designs" aria-labelledby="designs-title" className="scroll-mt-16 bg-blush/40 py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-20">
        <div>
          <SectionHeading id="designs-title" eyebrow="Online invitation" title="An invitation your guests will actually open">
            One link, no app, no account. Guests see your photo, the countdown, a map to each venue and the program, then reply in seconds.
          </SectionHeading>

          <div role="radiogroup" aria-label="Sample invitation design" className="mt-8 flex flex-wrap gap-2">
            {TEMPLATES.map((t) => (
              <button
                key={t.id}
                type="button"
                role="radio"
                aria-checked={template === t.id}
                onClick={() => setTemplate(t.id)}
                className={`min-h-11 rounded-full border px-5 text-sm font-semibold transition-colors ${template === t.id ? "border-ink bg-ink text-paper" : "border-line bg-card text-ink hover:border-gold"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
          <p className="mt-3 text-sm text-muted">{TEMPLATES.find((t) => t.id === template)?.blurb}</p>

          <ul className="mt-8 grid gap-3 text-ink sm:grid-cols-2">
            {["Your photo and message", "Live countdown", "Open in Maps buttons", "Add to calendar", "Reply form with guest count", "Printable 5 x 7 card"].map((t) => (
              <li key={t} className="flex items-center gap-2.5">
                <Icon name="check" className="h-5 w-5 shrink-0 text-sage" />
                {t}
              </li>
            ))}
          </ul>

          <Link href="/plan/new" className="mt-9 inline-flex min-h-12 items-center justify-center rounded-full bg-rose px-7 text-sm font-semibold text-card transition-colors hover:bg-rose-dark">
            Design my invitation
          </Link>
        </div>

        <div className="mx-auto w-full max-w-[22rem]">
          <p className="mb-3 text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted">Try it, scroll the phone</p>
          <div
            tabIndex={0}
            role="region"
            aria-label={`Sample ${template} invitation, scrollable`}
            className="h-[34rem] overflow-y-auto overscroll-contain rounded-[2.4rem] border-[9px] border-ink bg-ink shadow-[0_30px_70px_-30px] shadow-ink/60"
          >
            <div className="overflow-hidden rounded-[1.7rem]">
              <InvitationView plan={plan} preview rsvp={<RsvpForm slug="sample" template={template} preview />} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
