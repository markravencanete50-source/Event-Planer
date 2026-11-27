"use client";
import { useEffect, useState } from "react";
import { THEMES, type TemplateId } from "./themes";

/** Live countdown to the event. Numbers tick each second; no animation is involved. */
export default function Countdown({ target, template, align = "center" }: { target: Date | null; template: TemplateId; align?: "center" | "left" }) {
  const T = THEMES[template];
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!target) return null;
  const just = align === "left" ? "justify-start" : "justify-center";
  if (now === null) return <div aria-hidden className="mt-8 h-[4.5rem]" />;

  const diff = target.getTime() - now;
  if (diff <= 0) {
    const today = new Date(now).toDateString() === target.toDateString();
    return (
      <p className={`mt-8 ${T.display} text-xl ${T.accent} ${align === "left" ? "text-left" : "text-center"}`}>
        {today ? "Today is the day" : "Thank you for celebrating with us"}
      </p>
    );
  }

  const s = Math.floor(diff / 1000);
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "Days"],
    [Math.floor((s % 86400) / 3600), "Hours"],
    [Math.floor((s % 3600) / 60), "Min"],
    [s % 60, "Sec"],
  ];

  return (
    <div role="group" aria-label="Time until the event" className={`mt-8 flex gap-2.5 ${just}`}>
      <span className="sr-only">{parts[0][0]} days to go</span>
      {parts.map(([n, label]) => (
        <div key={label} aria-hidden className={`flex h-[4.5rem] w-[4.25rem] flex-col items-center justify-center @md:w-20 ${T.countBox}`}>
          <span className={`${T.display} text-2xl font-semibold tabular-nums leading-none @md:text-3xl`}>{String(n).padStart(2, "0")}</span>
          <span className={`mt-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] ${T.muted}`}>{label}</span>
        </div>
      ))}
    </div>
  );
}
