"use client";
import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import type { Country } from "@/lib/types";

const Ctx = createContext<{ country: Country; setCountry: (c: Country) => void }>({ country: "PH", setCountry: () => {} });

/** Shared PH / US choice for the whole home page (sample budget, prices, signup form). */
export function CountryProvider({ children }: { children: ReactNode }) {
  const [country, setCountry] = useState<Country>("PH");

  // Start on the visitor's likely country, judged from their time zone. They can always switch.
  useEffect(() => {
    try {
      const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
      if (tz.startsWith("America/") || tz.startsWith("US/") || tz.startsWith("Pacific/Honolulu")) setCountry("US");
    } catch {
      /* keep default */
    }
  }, []);

  return <Ctx.Provider value={{ country, setCountry }}>{children}</Ctx.Provider>;
}

export function useCountry() {
  return useContext(Ctx);
}

export function CountryToggle({ className = "" }: { className?: string }) {
  const { country, setCountry } = useCountry();
  const opts: { id: Country; label: string; sub: string }[] = [
    { id: "PH", label: "PH", sub: "Philippines" },
    { id: "US", label: "US", sub: "United States" },
  ];
  return (
    <div role="group" aria-label="Choose country" className={`inline-flex rounded-full border border-line bg-paper p-1 ${className}`}>
      {opts.map((o) => (
        <button
          key={o.id}
          type="button"
          aria-pressed={country === o.id}
          aria-label={o.sub}
          onClick={() => setCountry(o.id)}
          className={`min-h-11 min-w-14 rounded-full px-4 text-sm font-semibold transition-colors ${country === o.id ? "bg-ink text-paper" : "text-muted hover:text-ink"}`}
        >
          {o.label}
        </button>
      ))}
    </div>
  );
}
