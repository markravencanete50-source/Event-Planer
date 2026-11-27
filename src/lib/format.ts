import type { Country } from "./types";

export const CURRENCY: Record<Country, string> = { PH: "PHP", US: "USD" };

export function money(n: number, country: Country, opts: { compact?: boolean } = {}) {
  return new Intl.NumberFormat(country === "PH" ? "en-PH" : "en-US", {
    style: "currency",
    currency: CURRENCY[country],
    maximumFractionDigits: 0,
    notation: opts.compact ? "compact" : "standard",
  }).format(Math.round(n || 0));
}

export function fmtDate(iso: string, country: Country = "US") {
  if (!iso) return "";
  const d = new Date(iso + (iso.length === 10 ? "T00:00:00" : ""));
  return d.toLocaleDateString(country === "PH" ? "en-PH" : "en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function daysUntil(iso: string) {
  const d = new Date(iso + "T00:00:00").getTime();
  const now = new Date(new Date().toDateString()).getTime();
  return Math.round((d - now) / 86400000);
}

export function uid() {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/['’]/g, "") // "Ynara's" -> "ynaras", not "ynara-s"
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
}
