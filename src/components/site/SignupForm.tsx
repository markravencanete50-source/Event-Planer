"use client";
import { useState, type FormEvent } from "react";
import { addLead } from "@/lib/store";
import { EVENT_LABEL } from "@/lib/budget";
import type { EventType } from "@/lib/types";
import { useCountry } from "./country";
import Icon from "./Icon";

const field = "min-h-12 w-full rounded-xl border border-line bg-card px-4 text-base text-ink outline-none transition-colors focus:border-rose";

export default function SignupForm() {
  const { country } = useCountry();
  const [email, setEmail] = useState("");
  const [pick, setPick] = useState<string>("");
  const [type, setType] = useState<EventType | "unsure">("unsure");
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const countryValue = pick || (country === "PH" ? "Philippines" : "United States");

  function submit(e: FormEvent) {
    e.preventDefault();
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
      setError("Please enter a valid email address, like name@example.com.");
      return;
    }
    addLead({ email: clean, country: countryValue, eventType: type });
    setDone(true);
  }

  return (
    <section id="early-access" aria-labelledby="early-title" className="scroll-mt-16 bg-ink py-20 text-paper sm:py-24">
      <div className="mx-auto grid max-w-5xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold">Early access</p>
          <h2 id="early-title" className="mt-3 text-balance font-display text-4xl leading-[1.08] sm:text-5xl">
            Be first to know when the extras are ready
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-paper/75">
            The tarpaulin designer, the 60-second event video and accounts are on the way. Leave your email and tell us what you are planning, so we can build what you need first.
          </p>
        </div>

        <div className="rounded-card bg-card p-6 text-ink sm:p-8">
          {done ? (
            <div role="status" className="py-6 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sage-soft text-sage">
                <Icon name="check" className="h-7 w-7" />
              </span>
              <h3 className="mt-4 font-display text-2xl">Thank you</h3>
              <p className="mt-2 text-muted">We have noted your interest and will email you at {email.trim()} when early access opens.</p>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div>
                <label htmlFor="lead-email" className="mb-1.5 block text-sm font-semibold">
                  Email
                </label>
                <input
                  id="lead-email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setError("");
                  }}
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "lead-email-error" : undefined}
                  placeholder="you@example.com"
                  className={field}
                />
                {error && (
                  <p id="lead-email-error" role="alert" className="mt-1.5 text-sm font-semibold text-danger">
                    {error}
                  </p>
                )}
              </div>
              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="lead-country" className="mb-1.5 block text-sm font-semibold">
                    Country
                  </label>
                  <select id="lead-country" value={countryValue} onChange={(e) => setPick(e.target.value)} className={field}>
                    <option>Philippines</option>
                    <option>United States</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="lead-type" className="mb-1.5 block text-sm font-semibold">
                    What are you planning?
                  </label>
                  <select id="lead-type" value={type} onChange={(e) => setType(e.target.value as EventType | "unsure")} className={field}>
                    {(Object.keys(EVENT_LABEL) as EventType[]).map((t) => (
                      <option key={t} value={t}>
                        {EVENT_LABEL[t]}
                      </option>
                    ))}
                    <option value="unsure">Not sure yet</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="mt-7 inline-flex min-h-14 w-full items-center justify-center rounded-full bg-rose px-6 text-base font-semibold text-card transition-colors hover:bg-rose-dark">
                Get early access
              </button>
              <p className="mt-3 text-center text-xs text-muted">We will only use your email to tell you about Celebra.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
