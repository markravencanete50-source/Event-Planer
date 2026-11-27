import type { BudgetLine, CostArea, Country, EventType, Tier } from "./types";

/**
 * Budget engine. Splits a total budget into local categories, then checks
 * whether the money per guest is realistic for the country and area.
 * Shares and per-guest ranges are planning estimates (2026 prices), not quotes.
 */

type Cat = { key: string; label: string; w: number; food?: boolean };

const PH: Record<EventType, Cat[]> = {
  wedding: [
    { key: "catering", label: "Reception venue & catering", w: 40, food: true },
    { key: "photo", label: "Photo & video", w: 12 },
    { key: "attire", label: "Attire, hair & makeup", w: 9 },
    { key: "decor", label: "Flowers & styling", w: 8 },
    { key: "rings", label: "Wedding rings", w: 6 },
    { key: "church", label: "Church or ceremony fees", w: 4 },
    { key: "coordinator", label: "Coordinator", w: 4 },
    { key: "lights", label: "Lights, sounds & host", w: 5 },
    { key: "cake", label: "Cake & sweets", w: 3 },
    { key: "souvenirs", label: "Souvenirs", w: 3 },
    { key: "print", label: "Invitations & tarpaulin", w: 2 },
    { key: "buffer", label: "Contingency", w: 4 },
  ],
  baptism: [
    { key: "catering", label: "Venue & catering", w: 55, food: true },
    { key: "decor", label: "Balloons & styling", w: 8 },
    { key: "photo", label: "Photo & video", w: 8 },
    { key: "cake", label: "Cake & desserts", w: 6 },
    { key: "souvenirs", label: "Giveaways for sponsors & guests", w: 6 },
    { key: "church", label: "Church fee", w: 4 },
    { key: "attire", label: "Baby's outfit", w: 3 },
    { key: "lights", label: "Lights, sounds & host", w: 4 },
    { key: "print", label: "Invitations & tarpaulin", w: 3 },
    { key: "buffer", label: "Contingency", w: 3 },
  ],
  birthday: [
    { key: "catering", label: "Venue & catering", w: 52, food: true },
    { key: "decor", label: "Styling & backdrop", w: 10 },
    { key: "lights", label: "Lights, sounds & host", w: 9 },
    { key: "photo", label: "Photo & video", w: 8 },
    { key: "cake", label: "Cake", w: 6 },
    { key: "souvenirs", label: "Giveaways", w: 5 },
    { key: "attire", label: "Outfit & makeup", w: 4 },
    { key: "print", label: "Invitations & tarpaulin", w: 3 },
    { key: "buffer", label: "Contingency", w: 3 },
  ],
  debut: [
    { key: "catering", label: "Venue & catering", w: 44, food: true },
    { key: "photo", label: "Photo & video", w: 12 },
    { key: "attire", label: "Gown, hair & makeup", w: 10 },
    { key: "decor", label: "Styling & backdrop", w: 10 },
    { key: "lights", label: "Lights, sounds & host", w: 8 },
    { key: "coordinator", label: "Coordinator", w: 3 },
    { key: "cake", label: "Cake", w: 4 },
    { key: "program", label: "18 roses, candles & treasures", w: 2 },
    { key: "souvenirs", label: "Souvenirs", w: 3 },
    { key: "print", label: "Invitations & tarpaulin", w: 2 },
    { key: "buffer", label: "Contingency", w: 2 },
  ],
  kids_party: [
    { key: "catering", label: "Venue & food (incl. kiddie meals)", w: 45, food: true },
    { key: "entertainment", label: "Host, mascot, clown or magician", w: 12 },
    { key: "decor", label: "Balloons & theme styling", w: 11 },
    { key: "cake", label: "Cake & dessert table", w: 8 },
    { key: "souvenirs", label: "Loot bags & giveaways", w: 8 },
    { key: "photo", label: "Photo & video", w: 7 },
    { key: "print", label: "Invitations & tarpaulin", w: 3 },
    { key: "attire", label: "Party outfit", w: 2 },
    { key: "buffer", label: "Contingency", w: 4 },
  ],
  anniversary: [
    { key: "catering", label: "Venue & catering", w: 55, food: true },
    { key: "decor", label: "Flowers & styling", w: 10 },
    { key: "photo", label: "Photo & video", w: 10 },
    { key: "lights", label: "Lights, sounds & host", w: 8 },
    { key: "cake", label: "Cake", w: 5 },
    { key: "souvenirs", label: "Souvenirs", w: 4 },
    { key: "print", label: "Invitations & tarpaulin", w: 3 },
    { key: "buffer", label: "Contingency", w: 5 },
  ],
};

const US: Record<EventType, Cat[]> = {
  wedding: [
    { key: "catering", label: "Venue, catering & bar", w: 46, food: true },
    { key: "photo", label: "Photography & videography", w: 12 },
    { key: "decor", label: "Flowers & decor", w: 9 },
    { key: "attire", label: "Attire, hair & makeup", w: 7 },
    { key: "music", label: "DJ or band", w: 6 },
    { key: "rentals", label: "Rentals & lighting", w: 4 },
    { key: "coordinator", label: "Planner or day-of coordinator", w: 4 },
    { key: "rings", label: "Wedding bands", w: 3 },
    { key: "cake", label: "Cake & desserts", w: 2 },
    { key: "print", label: "Invitations & signage", w: 2 },
    { key: "officiant", label: "Officiant & license", w: 1 },
    { key: "buffer", label: "Tips & contingency", w: 4 },
  ],
  baptism: [
    { key: "catering", label: "Venue & food", w: 52, food: true },
    { key: "decor", label: "Decor & flowers", w: 10 },
    { key: "photo", label: "Photography", w: 10 },
    { key: "cake", label: "Cake & desserts", w: 8 },
    { key: "attire", label: "Christening gown or outfit", w: 5 },
    { key: "church", label: "Church donation", w: 4 },
    { key: "souvenirs", label: "Favors", w: 4 },
    { key: "print", label: "Invitations & signage", w: 3 },
    { key: "buffer", label: "Contingency", w: 4 },
  ],
  birthday: [
    { key: "catering", label: "Venue, food & drinks", w: 52, food: true },
    { key: "decor", label: "Decor & backdrop", w: 11 },
    { key: "music", label: "DJ or entertainment", w: 10 },
    { key: "cake", label: "Cake", w: 7 },
    { key: "photo", label: "Photography", w: 7 },
    { key: "souvenirs", label: "Favors", w: 4 },
    { key: "attire", label: "Outfit", w: 3 },
    { key: "print", label: "Invitations & signage", w: 2 },
    { key: "buffer", label: "Contingency", w: 4 },
  ],
  debut: [
    { key: "catering", label: "Venue, food & drinks", w: 45, food: true },
    { key: "photo", label: "Photography & video", w: 12 },
    { key: "attire", label: "Gown, hair & makeup", w: 10 },
    { key: "decor", label: "Decor & backdrop", w: 10 },
    { key: "music", label: "DJ & host", w: 9 },
    { key: "cake", label: "Cake", w: 4 },
    { key: "program", label: "18 roses, candles & treasures", w: 2 },
    { key: "souvenirs", label: "Favors", w: 3 },
    { key: "print", label: "Invitations & signage", w: 2 },
    { key: "buffer", label: "Contingency", w: 3 },
  ],
  kids_party: [
    { key: "catering", label: "Venue & food", w: 42, food: true },
    { key: "entertainment", label: "Entertainer or activities", w: 15 },
    { key: "decor", label: "Balloons & theme decor", w: 12 },
    { key: "cake", label: "Cake & treats", w: 9 },
    { key: "souvenirs", label: "Goodie bags", w: 8 },
    { key: "photo", label: "Photography", w: 6 },
    { key: "print", label: "Invitations", w: 3 },
    { key: "buffer", label: "Contingency", w: 5 },
  ],
  anniversary: [
    { key: "catering", label: "Venue, food & drinks", w: 55, food: true },
    { key: "decor", label: "Flowers & decor", w: 11 },
    { key: "photo", label: "Photography", w: 10 },
    { key: "music", label: "Music", w: 8 },
    { key: "cake", label: "Cake", w: 5 },
    { key: "souvenirs", label: "Favors", w: 3 },
    { key: "print", label: "Invitations & signage", w: 3 },
    { key: "buffer", label: "Contingency", w: 5 },
  ],
};

/** Catering cost per guest: [basic, standard, premium] floor of each tier, in local currency. */
const FOOD_PER_HEAD: Record<Country, Record<EventType, [number, number, number]>> = {
  PH: {
    wedding: [650, 1000, 1700],
    baptism: [380, 600, 1000],
    birthday: [380, 600, 1000],
    debut: [550, 900, 1500],
    kids_party: [350, 550, 900],
    anniversary: [450, 750, 1300],
  },
  US: {
    wedding: [75, 120, 200],
    baptism: [25, 40, 70],
    birthday: [25, 45, 80],
    debut: [40, 70, 120],
    kids_party: [18, 30, 55],
    anniversary: [35, 60, 110],
  },
};

const AREA_FACTOR: Record<CostArea, number> = { metro: 1, provincial: 0.78, high: 1.3, average: 1 };

export function categoriesFor(country: Country, type: EventType): Cat[] {
  return (country === "PH" ? PH : US)[type];
}

export interface BudgetResult {
  lines: BudgetLine[];
  tier: Tier | "under";
  perGuest: number; // total budget / guests
  foodPerGuest: number; // catering allocation / guests
  floors: { basic: number; standard: number; premium: number }; // food per guest floors for this area
  /** Total budget needed for each tier with this guest count. */
  suggested: { basic: number; standard: number; premium: number };
  /** Guests the budget can feed at the basic tier. */
  maxGuestsBasic: number;
  warnings: string[];
}

function round(n: number, country: Country) {
  const step = country === "PH" ? 500 : 25;
  return Math.max(0, Math.round(n / step) * step);
}

export function planBudget(input: {
  country: Country;
  type: EventType;
  area: CostArea;
  guests: number;
  budget: number;
}): BudgetResult {
  const { country, type, area } = input;
  const guests = Math.max(1, Math.round(input.guests || 1));
  const budget = Math.max(0, input.budget || 0);
  const cats = categoriesFor(country, type);
  const total = cats.reduce((s, c) => s + c.w, 0);
  const foodShare = (cats.find((c) => c.food)?.w ?? 50) / total;

  // Allocate, then fix rounding drift on the contingency line so lines sum to the budget.
  const lines: BudgetLine[] = cats.map((c) => ({
    key: c.key,
    label: c.label,
    allocated: round((budget * c.w) / total, country),
    actual: 0,
    paid: 0,
  }));
  const drift = budget - lines.reduce((s, l) => s + l.allocated, 0);
  const buf = lines.find((l) => l.key === "buffer") ?? lines[lines.length - 1];
  buf.allocated = Math.max(0, buf.allocated + drift);

  const f = AREA_FACTOR[area];
  const [b, s, p] = FOOD_PER_HEAD[country][type].map((x) => x * f);
  const floors = { basic: b, standard: s, premium: p };
  const food = lines.find((l) => l.key === "catering")?.allocated ?? budget * foodShare;
  const foodPerGuest = food / guests;
  const tier: BudgetResult["tier"] = foodPerGuest >= p ? "premium" : foodPerGuest >= s ? "standard" : foodPerGuest >= b ? "basic" : "under";

  const need = (perHead: number) => round((perHead * guests) / foodShare, country);
  const suggested = { basic: need(b), standard: need(s), premium: need(p) };
  const maxGuestsBasic = Math.floor((budget * foodShare) / b);

  const m = (n: number) =>
    new Intl.NumberFormat(country === "PH" ? "en-PH" : "en-US", {
      style: "currency",
      currency: country === "PH" ? "PHP" : "USD",
      maximumFractionDigits: 0,
    }).format(Math.round(n));

  const warnings: string[] = [];
  if (tier === "under") {
    warnings.push(
      `Food money is ${m(foodPerGuest)} per guest. A basic menu here starts around ${m(b)} per guest. ` +
        `Raise the budget to about ${m(suggested.basic)}, or invite up to ${maxGuestsBasic} guests.`,
    );
  } else if (tier === "basic") {
    warnings.push(`This covers a basic menu (${m(foodPerGuest)} per guest). Buffet or packed meals will stretch it best.`);
  }
  if (country === "PH" && type !== "wedding" && guests > 120 && tier !== "premium") {
    warnings.push("Over 120 guests: a catering package with venue included is usually cheaper than booking them separately.");
  }
  if (country === "US" && type === "wedding" && guests > 150) {
    warnings.push("Over 150 guests pushes most US venues into a higher pricing bracket. Trimming the list saves more than any other change.");
  }

  return { lines, tier, perGuest: budget / guests, foodPerGuest, floors, suggested, maxGuestsBasic, warnings };
}

export const EVENT_LABEL: Record<EventType, string> = {
  wedding: "Wedding",
  baptism: "Baptism / Christening",
  birthday: "Birthday",
  debut: "Debut (18th)",
  kids_party: "Kids' party",
  anniversary: "Anniversary",
};

export const AREA_LABEL: Record<CostArea, string> = {
  metro: "Metro Manila, Cebu or Davao",
  provincial: "Province",
  high: "Big city (NYC, LA, SF, Boston, Seattle...)",
  average: "Elsewhere in the US",
};

export const AREAS: Record<Country, CostArea[]> = { PH: ["metro", "provincial"], US: ["high", "average"] };
