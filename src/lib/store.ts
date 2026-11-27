"use client";
/**
 * Local data store (browser localStorage) behind a small repository API.
 * v0 is front-end only. Supabase replaces these functions later, so screens must
 * use this module only, never localStorage directly.
 * NOTE: public invitations and RSVPs only work in the same browser until Supabase is wired.
 */
import { useEffect, useState } from "react";
import type { EventPlan, NewPlanInput, Rsvp } from "./types";
import { planBudget } from "./budget";
import { buildChecklist } from "./checklist";
import { slugify, uid } from "./format";

const KEY = "celebra.plans.v1";
const LEADS = "celebra.leads.v1";

function readAll(): EventPlan[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
function writeAll(plans: EventPlan[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(plans));
  } catch {
    /* storage full or blocked */
  }
  window.dispatchEvent(new Event("celebra:change"));
}

export function listPlans() {
  return readAll().sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
export function getPlan(id: string) {
  return readAll().find((p) => p.id === id) ?? null;
}
export function getPlanBySlug(slug: string) {
  return readAll().find((p) => p.slug === slug) ?? null;
}
export function savePlan(plan: EventPlan) {
  const all = readAll();
  const next = { ...plan, updatedAt: new Date().toISOString() };
  const i = all.findIndex((p) => p.id === plan.id);
  if (i >= 0) all[i] = next;
  else all.push(next);
  writeAll(all);
  return next;
}
export function deletePlan(id: string) {
  writeAll(readAll().filter((p) => p.id !== id));
}

function uniqueSlug(base: string) {
  const taken = new Set(readAll().map((p) => p.slug));
  const root = base || "event";
  let s = root;
  for (let n = 2; taken.has(s); n++) s = `${root}-${n}`;
  return s;
}

export function createPlan(input: NewPlanInput): EventPlan {
  const b = planBudget(input);
  const now = new Date().toISOString();
  const plan: EventPlan = {
    id: uid(),
    slug: uniqueSlug(slugify(input.title)),
    ...input,
    tier: b.tier === "under" ? "basic" : b.tier,
    lines: b.lines,
    tasks: buildChecklist(input.type, input.country, input.date),
    vendors: [],
    rsvps: [],
    pack: false,
    createdAt: now,
    updatedAt: now,
    invitation: {
      template: input.type === "kids_party" ? "playful" : input.type === "wedding" ? "classic" : "garden",
      headline: input.title,
      message: "",
      photoUrl: "",
      ceremonyVenue: "",
      ceremonyTime: "",
      receptionVenue: "",
      receptionTime: "",
      mapUrl: "",
      dressCode: "",
      rsvpDeadline: "",
      entourage: [],
      schedule: [],
      published: false,
    },
  };
  return savePlan(plan);
}

export function addRsvp(slug: string, r: Omit<Rsvp, "id" | "at">) {
  const p = getPlanBySlug(slug);
  if (!p) return null;
  p.rsvps.push({ ...r, id: uid(), at: new Date().toISOString() });
  return savePlan(p);
}

/** Early-access signups from the marketing site (moves to Supabase + Resend later). */
export function addLead(lead: { email: string; country: string; eventType: string }) {
  try {
    const all = JSON.parse(localStorage.getItem(LEADS) || "[]");
    all.push({ ...lead, at: new Date().toISOString() });
    localStorage.setItem(LEADS, JSON.stringify(all));
  } catch {
    /* ignore */
  }
}

/** React hook: plans list, null while loading on the client. Re-renders on any change. */
export function usePlans() {
  const [plans, setPlans] = useState<EventPlan[] | null>(null);
  useEffect(() => {
    const load = () => setPlans(listPlans());
    load();
    window.addEventListener("celebra:change", load);
    window.addEventListener("storage", load);
    return () => {
      window.removeEventListener("celebra:change", load);
      window.removeEventListener("storage", load);
    };
  }, []);
  return plans;
}
/** undefined = loading, null = not found. */
export function usePlan(id: string) {
  const plans = usePlans();
  return plans === null ? undefined : (plans.find((p) => p.id === id) ?? null);
}
/** undefined = loading, null = not found. */
export function usePlanBySlug(slug: string) {
  const plans = usePlans();
  return plans === null ? undefined : (plans.find((p) => p.slug === slug) ?? null);
}
