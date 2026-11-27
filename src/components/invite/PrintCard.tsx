"use client";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { EventPlan } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { Confetti, Flourish, Sprig, THEMES } from "./themes";
import { fmtTime, fmtWeekday, honoreeLine } from "./utils";

const PRINT_CSS = `
@page { size: 5in 7in; margin: 0; }
@media print {
  html, body { margin: 0 !important; padding: 0 !important; background: #fff !important; }
  body > *:not(#celebra-print-root) { display: none !important; }
  #celebra-print-root { display: block !important; }
  #celebra-print-root, #celebra-print-root * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
}
`;

/**
 * 5 x 7 inch printable invitation card. Rendered into document.body (hidden on screen) so the print
 * stylesheet can hide everything else. Print with window.print(), then pick "Save as PDF" or a printer.
 */
export default function PrintCard({ plan }: { plan: EventPlan }) {
  const [mounted, setMounted] = useState(false);
  const [origin, setOrigin] = useState("");
  useEffect(() => {
    setMounted(true);
    setOrigin(window.location.origin);
  }, []);
  if (!mounted) return null;

  const inv = plan.invitation;
  const T = THEMES[inv.template];
  const headline = inv.headline.trim() || plan.title;
  const names = honoreeLine(plan.honorees);
  const showNames = names && !plan.honorees.every((h) => headline.toLowerCase().includes(h.trim().toLowerCase()));
  const date = plan.date ? fmtDate(plan.date, plan.country) : "";
  const weekday = plan.date ? fmtWeekday(plan.date, plan.country) : "";
  const modern = inv.template === "modern";

  const lines: { label: string; text: string }[] = [];
  if (inv.ceremonyVenue.trim()) lines.push({ label: "Ceremony", text: [fmtTime(inv.ceremonyTime), inv.ceremonyVenue.trim()].filter(Boolean).join(", ") });
  if (inv.receptionVenue.trim()) lines.push({ label: "Reception", text: [fmtTime(inv.receptionTime), inv.receptionVenue.trim()].filter(Boolean).join(", ") });
  if (inv.dressCode.trim()) lines.push({ label: "Dress code", text: inv.dressCode.trim() });

  return createPortal(
    <div id="celebra-print-root" className="hidden">
      <style>{PRINT_CSS}</style>
      <div className={`relative flex h-[7in] w-[5in] flex-col items-center justify-center overflow-hidden px-[0.55in] text-center ${T.root}`}>
        {inv.template === "classic" && (
          <>
            <div aria-hidden className="absolute inset-[0.2in] border border-gold" />
            <div aria-hidden className="absolute inset-[0.26in] border border-gold/50" />
          </>
        )}
        {inv.template === "garden" && (
          <>
            <Sprig className="absolute -left-2 -top-1 h-[1.7in] w-[1.4in] text-sage/40" />
            <Sprig className="absolute -right-2 -top-1 h-[1.7in] w-[1.4in] -scale-x-100 text-sage/40" />
          </>
        )}
        {inv.template === "modern" && (
          <>
            <div aria-hidden className="absolute -right-[0.8in] -top-[0.8in] h-[2.4in] w-[2.4in] rounded-full bg-rose" />
            <div aria-hidden className="absolute right-[0.2in] top-[1.4in] h-[1in] w-[1in] rounded-full border border-gold" />
          </>
        )}
        {inv.template === "playful" && <Confetti />}

        <div className="relative z-10 flex flex-col items-center">
          <p className={`${T.eyebrow} text-[8pt]!`}>You are invited</p>
          <h1 className={`mt-3 text-balance text-[30pt] leading-[1.05] ${modern ? "font-sans font-extrabold uppercase tracking-tight" : "font-display"} ${inv.template === "classic" ? "italic" : ""} ${inv.template === "garden" ? "text-sage" : ""} ${inv.template === "playful" ? "-rotate-2 text-rose-dark" : ""}`}>
            {headline}
          </h1>
          {showNames && <p className={`mt-2 text-[12pt] ${T.muted}`}>{names}</p>}
          {inv.template === "classic" && <Flourish className="my-4" />}
          {inv.photoUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={inv.photoUrl}
              alt=""
              className={`mt-4 h-[2in] w-[2in] object-cover ${inv.template === "playful" ? "rotate-3 rounded-full border-[3pt] border-ink" : inv.template === "garden" ? "rounded-t-[999px] rounded-b-2xl border-[4pt] border-card" : inv.template === "classic" ? "rounded-full border border-gold" : ""}`}
            />
          )}
          {date && (
            <div className="mt-5">
              <p className={`text-[8pt] font-semibold uppercase tracking-[0.28em] ${T.muted}`}>{weekday}</p>
              <p className={`mt-1 text-[18pt] ${modern ? "font-light" : "font-display"}`}>{date}</p>
            </div>
          )}
          {lines.length > 0 && (
            <ul className="mt-4 space-y-1.5 text-[9.5pt] leading-snug">
              {lines.map((l) => (
                <li key={l.label}>
                  <span className={`font-semibold ${T.accent}`}>{l.label}: </span>
                  {l.text}
                </li>
              ))}
            </ul>
          )}
          <p className={`mt-5 text-[8pt] leading-snug ${T.muted}`}>
            {inv.rsvpDeadline ? `Please reply by ${fmtDate(inv.rsvpDeadline, plan.country)}` : "Please reply online"}
            <br />
            <span className="font-semibold">{origin ? `${origin.replace(/^https?:\/\//, "")}/i/${plan.slug}` : `/i/${plan.slug}`}</span>
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}
