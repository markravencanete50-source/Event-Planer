export type Country = "PH" | "US";
export type EventType = "wedding" | "baptism" | "birthday" | "debut" | "kids_party" | "anniversary";
export type Tier = "basic" | "standard" | "premium";
/** PH: metro = Metro Manila / Cebu / Davao, provincial = elsewhere. US: high = big coastal metros, average = elsewhere. */
export type CostArea = "metro" | "provincial" | "high" | "average";

export interface BudgetLine {
  key: string;
  label: string;
  allocated: number; // planned amount in the plan's currency
  actual: number; // quoted/contracted amount (0 = not yet known)
  paid: number;
  note?: string;
}

export interface Task {
  id: string;
  title: string;
  dueDate: string; // ISO date
  done: boolean;
  category: string; // matches a BudgetLine key or "general"
}

export interface Vendor {
  id: string;
  category: string; // BudgetLine key
  name: string;
  contact: string;
  cost: number;
  deposit: number;
  dueDate: string; // ISO date of next payment, "" if none
  paid: number;
}

export interface Invitation {
  template: "classic" | "garden" | "modern" | "playful";
  headline: string; // e.g. "Ynara's Baptism"
  message: string;
  photoUrl: string; // data URL or remote URL
  ceremonyVenue: string;
  ceremonyTime: string; // "10:00"
  receptionVenue: string;
  receptionTime: string;
  mapUrl: string;
  dressCode: string;
  rsvpDeadline: string; // ISO date
  entourage: { role: string; name: string }[]; // sponsors / ninong / ninang / bridesmaids
  schedule: { time: string; label: string }[];
  published: boolean;
}

export interface Rsvp {
  id: string;
  name: string;
  attending: boolean;
  count: number;
  message: string;
  at: string; // ISO datetime
}

export interface EventPlan {
  id: string;
  slug: string; // public invitation slug
  type: EventType;
  country: Country;
  area: CostArea;
  city: string;
  title: string; // e.g. "Ynara's Baptism"
  honorees: string[]; // couple, celebrant or child
  date: string; // ISO date
  guests: number;
  budget: number;
  tier: Tier;
  lines: BudgetLine[];
  tasks: Task[];
  vendors: Vendor[];
  invitation: Invitation;
  rsvps: Rsvp[];
  pack: boolean; // Event Pack purchased
  createdAt: string;
  updatedAt: string;
}

export interface NewPlanInput {
  type: EventType;
  country: Country;
  area: CostArea;
  city: string;
  title: string;
  honorees: string[];
  date: string;
  guests: number;
  budget: number;
}
