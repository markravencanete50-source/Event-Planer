"use client";
import type { Invitation } from "@/lib/types";
import { TEMPLATES } from "./utils";

type Id = Invitation["template"];

function Thumb({ id }: { id: Id }) {
  if (id === "classic")
    return (
      <div className="h-full w-full bg-paper p-1.5">
        <div className="h-full border border-gold/80 p-1">
          <div className="flex h-full flex-col items-center justify-center gap-1.5 border border-gold/40">
            <span className="font-display text-[9px] italic leading-none text-ink">Anna and Ben</span>
            <span className="flex w-10 items-center gap-0.5">
              <span className="h-px flex-1 bg-gold" />
              <span className="h-1 w-1 rotate-45 bg-gold" />
              <span className="h-px flex-1 bg-gold" />
            </span>
            <span className="h-9 w-7 rounded-full border border-gold/70" />
            <span className="h-1 w-9 bg-ink/15" />
          </div>
        </div>
      </div>
    );
  if (id === "garden")
    return (
      <div className="relative flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden bg-sage-soft">
        <span className="absolute -left-2 -top-2 h-8 w-8 rounded-full bg-sage/30" />
        <span className="absolute -right-2 -top-1 h-6 w-6 rounded-full bg-sage/25" />
        <span className="font-display text-[10px] leading-none text-sage">Baby Mia</span>
        <span className="h-12 w-9 rounded-b-md rounded-t-full border-2 border-card bg-card/70" />
        <span className="h-3 w-12 rounded-full bg-card" />
      </div>
    );
  if (id === "modern")
    return (
      <div className="relative flex h-full w-full flex-col justify-end overflow-hidden bg-ink p-2.5">
        <span className="absolute -right-4 -top-4 h-14 w-14 rounded-full bg-rose" />
        <span className="absolute right-2 top-9 h-8 w-8 rounded-full border border-gold" />
        <span className="text-[8px] font-extrabold uppercase leading-[0.95] tracking-tight text-paper">
          Ava
          <br />
          turns 18
        </span>
        <span className="mt-1.5 h-0.5 w-5 bg-rose" />
        <span className="mt-1.5 h-1 w-8 bg-paper/30" />
      </div>
    );
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-1.5 overflow-hidden bg-blush">
      <span className="absolute left-2 top-2 h-2 w-2 rounded-full bg-rose" />
      <span className="absolute right-2 top-4 h-2.5 w-2.5 rotate-12 rounded-sm bg-gold" />
      <span className="absolute bottom-3 left-3 h-2.5 w-2.5 rotate-12 rounded-sm bg-sage" />
      <span className="absolute bottom-5 right-2 h-2 w-2 rounded-full bg-gold" />
      <span className="-rotate-3 font-display text-[11px] font-black leading-none text-rose-dark">Party!</span>
      <span className="h-10 w-10 rotate-3 rounded-full border-2 border-ink bg-gold" />
      <span className="h-2.5 w-10 -rotate-2 rounded border border-ink bg-card" />
    </div>
  );
}

export default function TemplatePicker({ value, onChange }: { value: Id; onChange: (id: Id) => void }) {
  return (
    <div role="radiogroup" aria-label="Invitation design" className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {TEMPLATES.map((t) => {
        const on = value === t.id;
        return (
          <button
            key={t.id}
            type="button"
            role="radio"
            aria-checked={on}
            onClick={() => onChange(t.id)}
            className={`group flex flex-col rounded-2xl border-2 bg-card p-2 text-left transition-colors ${on ? "border-rose" : "border-line hover:border-gold"}`}
          >
            <span className="block aspect-[3/4] w-full overflow-hidden rounded-lg border border-line">
              <Thumb id={t.id} />
            </span>
            <span className="mt-2 flex items-center justify-between px-1">
              <span className="text-sm font-semibold text-ink">{t.label}</span>
              {on && <span className="text-xs font-semibold text-rose">Selected</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
