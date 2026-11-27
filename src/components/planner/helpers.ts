import type { BudgetLine, Vendor } from "@/lib/types";

/**
 * Keep each budget line's quote (actual) and paid in step with its vendors.
 * Lines that had vendors before but have none now go back to 0.
 */
export function syncLines(lines: BudgetLine[], before: Vendor[], after: Vendor[]): BudgetLine[] {
  const had = new Set(before.map((v) => v.category));
  const sums = new Map<string, { cost: number; paid: number }>();
  for (const v of after) {
    const s = sums.get(v.category) ?? { cost: 0, paid: 0 };
    s.cost += v.cost || 0;
    s.paid += v.paid || 0;
    sums.set(v.category, s);
  }
  return lines.map((l) => {
    const s = sums.get(l.key);
    if (s) return { ...l, actual: s.cost, paid: s.paid };
    if (had.has(l.key)) return { ...l, actual: 0, paid: 0 };
    return l;
  });
}

export function plural(n: number, one: string, many = one + "s") {
  return `${n} ${n === 1 ? one : many}`;
}
