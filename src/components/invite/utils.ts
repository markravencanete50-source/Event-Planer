import type { Country, EventPlan, EventType, Invitation } from "@/lib/types";

export const TEMPLATES: { id: Invitation["template"]; label: string; blurb: string }[] = [
  { id: "classic", label: "Classic", blurb: "Gold lines, elegant serif. Weddings and anniversaries." },
  { id: "garden", label: "Garden", blurb: "Soft greens and an arched photo. Baptisms and birthdays." },
  { id: "modern", label: "Modern", blurb: "Dark, bold and clean. Debuts and milestones." },
  { id: "playful", label: "Playful", blurb: "Bright confetti and big type. Kids' parties." },
];

/** "10:00" to "10:00 AM". Returns the input unchanged if it is not HH:MM. */
export function fmtTime(t: string) {
  const m = /^(\d{1,2}):(\d{2})$/.exec(t || "");
  if (!m) return t || "";
  const h = Number(m[1]);
  const ap = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m[2]} ${ap}`;
}

export function fmtWeekday(iso: string, country: Country) {
  if (!iso) return "";
  const d = new Date(iso + "T00:00:00");
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString(country === "PH" ? "en-PH" : "en-US", { weekday: "long" });
}

/** Only http(s) links are allowed, so a pasted "javascript:" link can never become a clickable href. */
export function safeUrl(u: string): string | null {
  const s = (u || "").trim();
  if (!s) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(s) ? s : `https://${s}`);
    return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
  } catch {
    return null;
  }
}

export function mapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

/** The map link the host pasted belongs to the ceremony (or the reception if there is no ceremony). */
export function venueMapLinks(inv: Invitation) {
  const explicit = safeUrl(inv.mapUrl);
  const ceremony = inv.ceremonyVenue.trim();
  const reception = inv.receptionVenue.trim();
  return {
    ceremony: ceremony ? (explicit ?? mapsSearchUrl(ceremony)) : null,
    reception: reception ? (ceremony ? mapsSearchUrl(reception) : (explicit ?? mapsSearchUrl(reception))) : null,
  };
}

export function honoreeLine(honorees: string[]) {
  const h = honorees.map((s) => s.trim()).filter(Boolean);
  if (h.length === 0) return "";
  if (h.length === 1) return h[0];
  if (h.length === 2) return `${h[0]} & ${h[1]}`;
  return `${h.slice(0, -1).join(", ")} & ${h[h.length - 1]}`;
}

/** Local date and time of the main event (ceremony time if set, else midnight). */
export function eventStart(plan: EventPlan): Date | null {
  if (!plan.date) return null;
  const t = /^\d{1,2}:\d{2}$/.test(plan.invitation.ceremonyTime) ? plan.invitation.ceremonyTime : "00:00";
  const d = new Date(`${plan.date}T${t.padStart(5, "0")}:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function rsvpClosed(plan: EventPlan) {
  const dl = plan.invitation.rsvpDeadline;
  if (!dl) return false;
  const end = new Date(`${dl}T23:59:59`).getTime();
  return !Number.isNaN(end) && Date.now() > end;
}

/* ---------- calendar (.ics) ---------- */

function icsEscape(s: string) {
  return s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}
function icsFold(line: string) {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 72) {
    out.push(rest.slice(0, 72));
    rest = " " + rest.slice(72);
  }
  out.push(rest);
  return out.join("\r\n");
}
const p2 = (n: number) => String(n).padStart(2, "0");
function icsLocal(d: Date) {
  return `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}T${p2(d.getHours())}${p2(d.getMinutes())}00`;
}
function icsDay(d: Date) {
  return `${d.getFullYear()}${p2(d.getMonth() + 1)}${p2(d.getDate())}`;
}

export function buildIcs(plan: EventPlan) {
  const inv = plan.invitation;
  const start = eventStart(plan);
  if (!start) return null;
  const hasTime = /^\d{1,2}:\d{2}$/.test(inv.ceremonyTime);
  const now = new Date();
  const stamp = `${now.getUTCFullYear()}${p2(now.getUTCMonth() + 1)}${p2(now.getUTCDate())}T${p2(now.getUTCHours())}${p2(now.getUTCMinutes())}${p2(now.getUTCSeconds())}Z`;
  const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Celebra//Invitation//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT"];
  lines.push(`UID:${plan.id}-${plan.slug}@celebra`);
  lines.push(`DTSTAMP:${stamp}`);
  if (hasTime) {
    const end = new Date(start.getTime() + 3 * 3600 * 1000);
    lines.push(`DTSTART:${icsLocal(start)}`, `DTEND:${icsLocal(end)}`);
  } else {
    const next = new Date(start.getTime() + 24 * 3600 * 1000);
    lines.push(`DTSTART;VALUE=DATE:${icsDay(start)}`, `DTEND;VALUE=DATE:${icsDay(next)}`);
  }
  lines.push(`SUMMARY:${icsEscape(inv.headline || plan.title)}`);
  const where = [inv.ceremonyVenue, inv.receptionVenue].map((s) => s.trim()).filter(Boolean);
  if (where.length) lines.push(`LOCATION:${icsEscape(where[0])}`);
  const desc: string[] = [];
  if (inv.receptionVenue.trim()) desc.push(`Reception: ${inv.receptionVenue.trim()}${inv.receptionTime ? ` at ${fmtTime(inv.receptionTime)}` : ""}`);
  if (inv.dressCode.trim()) desc.push(`Dress code: ${inv.dressCode.trim()}`);
  if (desc.length) lines.push(`DESCRIPTION:${icsEscape(desc.join("\n"))}`);
  lines.push("END:VEVENT", "END:VCALENDAR");
  return lines.map(icsFold).join("\r\n") + "\r\n";
}

export function downloadIcs(plan: EventPlan) {
  const ics = buildIcs(plan);
  if (!ics) return false;
  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${plan.slug || "event"}.ics`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  return true;
}

/* ---------- entourage role suggestions ---------- */

export function suggestRoles(country: Country, type: EventType): string[] {
  const ph = country === "PH";
  switch (type) {
    case "baptism":
      return ph ? ["Ninong", "Ninang", "Godparent"] : ["Godfather", "Godmother", "Godparent"];
    case "wedding":
      return ph
        ? ["Principal sponsor", "Best man", "Maid of honor", "Groomsman", "Bridesmaid", "Flower girl", "Ring bearer", "Bible bearer", "Coin bearer"]
        : ["Best man", "Maid of honor", "Groomsman", "Bridesmaid", "Flower girl", "Ring bearer", "Officiant"];
    case "debut":
      return ph ? ["Escort", "18 Roses", "18 Candles", "18 Treasures", "Emcee"] : ["Escort", "Court of honor", "Emcee"];
    case "kids_party":
      return ["Host", "Emcee", "Special guest"];
    case "anniversary":
      return ["Host", "Emcee", "Guest speaker"];
    default:
      return ["Host", "Emcee", "Special guest"];
  }
}

/* ---------- photo ---------- */

export const PHOTO_MAX_INPUT_BYTES = 15 * 1024 * 1024;
const PHOTO_MAX_DATAURL_CHARS = 1_200_000; // about 900 KB, keeps browser storage healthy

async function loadBitmap(file: File): Promise<{ w: number; h: number; draw: (ctx: CanvasRenderingContext2D, w: number, h: number) => void }> {
  if (typeof createImageBitmap === "function") {
    try {
      const bmp = await createImageBitmap(file, { imageOrientation: "from-image" });
      return { w: bmp.width, h: bmp.height, draw: (ctx, w, h) => ctx.drawImage(bmp, 0, 0, w, h) };
    } catch {
      /* fall through to <img> */
    }
  }
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image();
      i.onload = () => resolve(i);
      i.onerror = () => reject(new Error("decode"));
      i.src = url;
    });
    return { w: img.naturalWidth, h: img.naturalHeight, draw: (ctx, w, h) => ctx.drawImage(img, 0, 0, w, h) };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Resize to at most 1200px on the long side, JPEG 0.8. Throws an Error with a friendly message. */
export async function compressPhoto(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("Please choose a photo (JPG, PNG or similar).");
  if (file.size > PHOTO_MAX_INPUT_BYTES) throw new Error("That photo is over 15 MB. Please pick a smaller one.");
  let src;
  try {
    src = await loadBitmap(file);
  } catch {
    throw new Error("We could not read that photo. Try a JPG or PNG.");
  }
  const attempts: [number, number][] = [
    [1200, 0.8],
    [1000, 0.7],
    [800, 0.65],
  ];
  for (const [max, q] of attempts) {
    const scale = Math.min(1, max / Math.max(src.w, src.h));
    const w = Math.max(1, Math.round(src.w * scale));
    const h = Math.max(1, Math.round(src.h * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    if (!ctx) throw new Error("Your browser could not process the photo.");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, w, h);
    src.draw(ctx, w, h);
    const out = canvas.toDataURL("image/jpeg", q);
    if (out.length <= PHOTO_MAX_DATAURL_CHARS) return out;
  }
  throw new Error("That photo is too detailed to store here. Please try a smaller one.");
}
