import type { Country, EventType, Task } from "./types";
import { uid } from "./format";

/** [days before event, title, budget category, applies to types (empty = all), country (omit = both)] */
type T = [number, string, string, EventType[], Country?];

const ALL: T[] = [
  [365, "Set the date and guest list size", "general", ["wedding"]],
  [300, "Book the ceremony venue (church or civil)", "church", ["wedding"]],
  [300, "Book the reception venue & caterer", "catering", ["wedding"]],
  [270, "Book photographer & videographer", "photo", ["wedding", "debut"]],
  [240, "Hire a coordinator", "coordinator", ["wedding", "debut"]],
  [210, "Choose entourage and principal sponsors", "general", ["wedding"], "PH"],
  [180, "Order gown and suits", "attire", ["wedding", "debut"]],
  [180, "Book DJ or band", "music", ["wedding"], "US"],
  [150, "Book lights, sounds & host", "lights", ["wedding", "debut"], "PH"],
  [120, "Attend Pre-Cana seminar and prepare marriage licence requirements", "church", ["wedding"], "PH"],
  [120, "Choose 18 roses, 18 candles & 18 treasures participants", "program", ["debut"]],
  [90, "Send save-the-dates", "print", ["wedding"]],
  [90, "Order wedding rings", "rings", ["wedding"]],
  [75, "Book venue & caterer", "catering", ["baptism", "birthday", "kids_party", "anniversary", "debut"]],
  [60, "Book the church and get baptism requirements (birth certificate, seminar)", "church", ["baptism"]],
  [60, "Choose godparents (ninong & ninang)", "general", ["baptism"], "PH"],
  [60, "Choose godparents", "general", ["baptism"], "US"],
  [60, "Send invitations", "print", ["wedding", "debut"]],
  [45, "Book photographer", "photo", ["baptism", "birthday", "anniversary", "kids_party"]],
  [45, "Book host, mascot or entertainer", "entertainment", ["kids_party"]],
  [45, "Book styling & backdrop", "decor", []],
  [40, "Order cake", "cake", []],
  [30, "Send invitations & start collecting RSVPs", "print", ["baptism", "birthday", "kids_party", "anniversary"]],
  [30, "Order souvenirs or giveaways", "souvenirs", []],
  [21, "Design and print the tarpaulin", "print", [], "PH"],
  [21, "Prepare welcome sign & signage", "print", [], "US"],
  [21, "Make the 60-second event video", "general", []],
  [14, "Confirm final guest count with caterer", "catering", []],
  [14, "Plan the program and seating", "general", []],
  [7, "Confirm all vendors and send them the timeline", "general", []],
  [7, "Prepare final payments", "general", []],
  [2, "Pick up outfits and do a final fitting", "attire", ["wedding", "debut", "baptism"]],
  [1, "Pack the event-day kit (souvenirs, signage, extension cords)", "general", []],
];

export function buildChecklist(type: EventType, country: Country, dateIso: string): Task[] {
  const event = new Date(dateIso + "T00:00:00").getTime();
  const today = new Date(new Date().toDateString()).getTime();
  return ALL.filter(([, , , types, c]) => (types.length === 0 || types.includes(type)) && (!c || c === country))
    .map(([days, title, category]) => {
      // Tasks whose ideal date already passed are due today instead.
      const due = Math.max(today, event - days * 86400000);
      const d = new Date(due);
      const iso = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
      return { id: uid(), title, category, done: false, dueDate: iso };
    })
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
}
