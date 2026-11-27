import { planBudget } from "../src/lib/budget";
import { buildChecklist } from "../src/lib/checklist";
import type { CostArea, Country, EventType } from "../src/lib/types";

const cases: { country: Country; type: EventType; area: CostArea; guests: number; budget: number }[] = [
  { country: "PH", type: "baptism", area: "provincial", guests: 100, budget: 60000 },
  { country: "PH", type: "baptism", area: "metro", guests: 150, budget: 40000 },
  { country: "PH", type: "wedding", area: "metro", guests: 150, budget: 500000 },
  { country: "PH", type: "debut", area: "metro", guests: 120, budget: 250000 },
  { country: "US", type: "wedding", area: "average", guests: 120, budget: 35000 },
  { country: "US", type: "birthday", area: "high", guests: 40, budget: 2500 },
];
for (const c of cases) {
  const r = planBudget(c);
  const sum = r.lines.reduce((s, l) => s + l.allocated, 0);
  console.log(`${c.country} ${c.type} ${c.guests}g ${c.budget} => ${r.tier}, food/guest ${Math.round(r.foodPerGuest)}, sum ok ${sum === c.budget}, suggested ${JSON.stringify(r.suggested)}`);
  r.warnings.forEach((w) => console.log("   ! " + w));
}
const t = buildChecklist("baptism", "PH", "2027-03-14");
console.log(`checklist baptism PH: ${t.length} tasks, first ${t[0].dueDate} ${t[0].title}`);
