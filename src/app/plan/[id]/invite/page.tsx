"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { getPlan, savePlan, usePlan } from "@/lib/store";
import { fmtDate } from "@/lib/format";
import type { EventPlan, Invitation } from "@/lib/types";
import InvitationView from "@/components/invite/InvitationView";
import RsvpForm from "@/components/invite/RsvpForm";
import TemplatePicker from "@/components/invite/TemplatePicker";
import PhotoField from "@/components/invite/PhotoField";
import ShareBox from "@/components/invite/ShareBox";
import PrintCard from "@/components/invite/PrintCard";
import { Field, inputCls, Panel, smallBtn } from "@/components/invite/EditorFields";
import { suggestRoles } from "@/components/invite/utils";

type SaveState = "idle" | "pending" | "saved" | "error";

function Notice({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-paper px-5">
      <div className="w-full max-w-md rounded-card border border-line bg-card px-6 py-10 text-center">
        <h1 className="font-display text-2xl text-ink">{title}</h1>
        <p className="mt-3 text-muted">{body}</p>
        <Link href={href} className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-rose px-6 text-sm font-semibold text-card hover:bg-rose-dark">
          {cta}
        </Link>
      </div>
    </main>
  );
}

export default function InviteEditorPage() {
  const params = useParams<{ id: string }>();
  const id = Array.isArray(params.id) ? params.id[0] : params.id;
  const plan = usePlan(id);

  if (plan === undefined) {
    return (
      <main className="flex min-h-dvh items-center justify-center bg-paper" aria-busy="true">
        <p className="font-display text-xl text-muted motion-safe:animate-pulse">Loading your invitation</p>
      </main>
    );
  }
  if (plan === null) {
    return <Notice title="We could not find this event" body="It may have been deleted, or it was made in a different browser." href="/plan" cta="Go to my events" />;
  }
  return <Editor key={plan.id} plan={plan} />;
}

function Editor({ plan }: { plan: EventPlan }) {
  const [draft, setDraft] = useState<Invitation>(plan.invitation);
  const [save, setSave] = useState<SaveState>("idle");
  const [tab, setTab] = useState<"edit" | "preview">("edit");
  const draftRef = useRef(draft);
  const dirty = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const planId = plan.id;

  const flush = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    if (!dirty.current) return;
    dirty.current = false;
    const fresh = getPlan(planId);
    if (!fresh) return;
    const saved = savePlan({ ...fresh, invitation: draftRef.current });
    // The store swallows storage errors, so read back to be sure the save really landed.
    const check = getPlan(planId);
    setSave(check && check.updatedAt === saved.updatedAt ? "saved" : "error");
  }, [planId]);

  useEffect(() => {
    const onHide = () => flush();
    window.addEventListener("pagehide", onHide);
    return () => {
      window.removeEventListener("pagehide", onHide);
      flush();
    };
  }, [flush]);

  const update = useCallback(
    (patch: Partial<Invitation>, now = false) => {
      const next = { ...draftRef.current, ...patch };
      draftRef.current = next;
      setDraft(next);
      dirty.current = true;
      if (timer.current) clearTimeout(timer.current);
      if (now) {
        flush();
      } else {
        setSave("pending");
        timer.current = setTimeout(flush, 700);
      }
    },
    [flush],
  );

  const live: EventPlan = { ...plan, invitation: draft };
  const roles = suggestRoles(plan.country, plan.type);
  const dateLabel = plan.date ? fmtDate(plan.date, plan.country) : "";

  const setRow = <K extends "entourage" | "schedule">(key: K, i: number, patch: Partial<Invitation[K][number]>) =>
    update({ [key]: draftRef.current[key].map((r, j) => (j === i ? { ...r, ...patch } : r)) } as Partial<Invitation>);
  const delRow = (key: "entourage" | "schedule", i: number) => update({ [key]: draftRef.current[key].filter((_, j) => j !== i) } as Partial<Invitation>);

  return (
    <div className="min-h-dvh bg-paper pb-16">
      <PrintCard plan={live} />

      <header className="sticky top-0 z-20 border-b border-line bg-paper/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-2.5">
          <Link href={`/plan/${plan.id}`} className="inline-flex min-h-11 items-center gap-1.5 rounded-full pr-3 text-sm font-semibold text-ink hover:text-rose-dark">
            <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 4l-6 6 6 6" />
            </svg>
            Back to plan
          </Link>
          <p className="ml-auto text-sm text-muted" role="status" aria-live="polite">
            {save === "pending" && "Saving..."}
            {save === "saved" && <span className="font-semibold text-sage">Saved</span>}
            {save === "error" && <span className="font-semibold text-danger">Could not save. Browser storage may be full.</span>}
          </p>
          <div role="tablist" aria-label="Editor view" className="flex rounded-full border border-line bg-card p-1 lg:hidden">
            {(["edit", "preview"] as const).map((t) => (
              <button
                key={t}
                type="button"
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold capitalize transition-colors ${tab === t ? "bg-ink text-paper" : "text-muted"}`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-6 lg:grid-cols-[minmax(0,1fr)_390px]">
        <div className={`${tab === "edit" ? "" : "hidden"} min-w-0 space-y-6 lg:block`}>
          <div>
            <h1 className="font-display text-3xl text-ink">Invitation</h1>
            <p className="mt-1 text-muted">Design the page your guests open, then share the link.</p>
            <p className="mt-2 text-xs text-muted">Preview mode: guests&apos; RSVPs sync once accounts launch. For now, invitations and replies work in this browser.</p>
          </div>

          <Panel title="Share">
            <ShareBox plan={live} published={draft.published} onPublish={(v) => update({ published: v }, true)} />
          </Panel>

          <Panel title="Design" subtitle="Pick the look. You can switch any time and keep your words.">
            <TemplatePicker value={draft.template} onChange={(template) => update({ template })} />
          </Panel>

          <Panel title="Words">
            <Field label="Headline" htmlFor="inv-headline">
              <input id="inv-headline" className={inputCls} value={draft.headline} onChange={(e) => update({ headline: e.target.value })} placeholder="Ynara's Baptism" />
            </Field>
            <Field label="Message to your guests" htmlFor="inv-message" hint="A few warm lines. Leave it blank to skip.">
              <textarea
                id="inv-message"
                rows={4}
                className={`${inputCls} py-3`}
                value={draft.message}
                onChange={(e) => update({ message: e.target.value })}
                placeholder="With grateful hearts, we invite you to celebrate with us."
              />
            </Field>
          </Panel>

          <Panel title="Photo">
            <PhotoField value={draft.photoUrl} onChange={(photoUrl) => update({ photoUrl })} />
          </Panel>

          <Panel title="Where and when" subtitle={dateLabel ? `Your event date is ${dateLabel}. Change it on your plan.` : "Set your event date on your plan."}>
            <div className="grid gap-5 sm:grid-cols-[1fr_9rem]">
              <Field label="Ceremony venue" htmlFor="inv-cv">
                <input id="inv-cv" className={inputCls} value={draft.ceremonyVenue} onChange={(e) => update({ ceremonyVenue: e.target.value })} placeholder="St. Joseph Parish Church" />
              </Field>
              <Field label="Ceremony time" htmlFor="inv-ct">
                <input id="inv-ct" type="time" className={inputCls} value={draft.ceremonyTime} onChange={(e) => update({ ceremonyTime: e.target.value })} />
              </Field>
              <Field label="Reception venue" htmlFor="inv-rv">
                <input id="inv-rv" className={inputCls} value={draft.receptionVenue} onChange={(e) => update({ receptionVenue: e.target.value })} placeholder="Casa Verde Function Hall" />
              </Field>
              <Field label="Reception time" htmlFor="inv-rt">
                <input id="inv-rt" type="time" className={inputCls} value={draft.receptionTime} onChange={(e) => update({ receptionTime: e.target.value })} />
              </Field>
            </div>
            <Field
              label="Google Maps link"
              htmlFor="inv-map"
              hint="Optional. Paste the share link from Google Maps for the ceremony venue. If you skip it, guests get a Maps search for each venue name."
            >
              <input id="inv-map" type="url" inputMode="url" className={inputCls} value={draft.mapUrl} onChange={(e) => update({ mapUrl: e.target.value })} placeholder="https://maps.app.goo.gl/..." />
            </Field>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Dress code" htmlFor="inv-dress">
                <input id="inv-dress" className={inputCls} value={draft.dressCode} onChange={(e) => update({ dressCode: e.target.value })} placeholder="Smart casual, soft pastels" />
              </Field>
              <Field label="Please reply by" htmlFor="inv-deadline">
                <input id="inv-deadline" type="date" className={inputCls} value={draft.rsvpDeadline} onChange={(e) => update({ rsvpDeadline: e.target.value })} />
              </Field>
            </div>
          </Panel>

          <Panel title="Sponsors and entourage" subtitle="Ninongs, ninangs, wedding party or special guests. Tap a role to add a row.">
            <div className="flex flex-wrap gap-2">
              {roles.map((r) => (
                <button key={r} type="button" onClick={() => update({ entourage: [...draft.entourage, { role: r, name: "" }] })} className={smallBtn}>
                  + {r}
                </button>
              ))}
            </div>
            <datalist id="role-options">
              {roles.map((r) => (
                <option key={r} value={r} />
              ))}
            </datalist>
            {draft.entourage.length > 0 && (
              <ul className="space-y-3">
                {draft.entourage.map((row, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="grid min-w-0 flex-1 gap-2 sm:grid-cols-2">
                      <input aria-label={`Role ${i + 1}`} list="role-options" className={inputCls} value={row.role} onChange={(e) => setRow("entourage", i, { role: e.target.value })} placeholder="Role" />
                      <input aria-label={`Name ${i + 1}`} className={inputCls} value={row.name} onChange={(e) => setRow("entourage", i, { name: e.target.value })} placeholder="Full name" />
                    </div>
                    <button type="button" onClick={() => delRow("entourage", i)} aria-label={`Remove row ${i + 1}`} className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-danger hover:text-danger">
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                        <path d="M5 5l10 10M15 5L5 15" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" onClick={() => update({ entourage: [...draft.entourage, { role: "", name: "" }] })} className={smallBtn}>
              + Add another person
            </button>
          </Panel>

          <Panel title="Program of the day" subtitle="A simple timeline guests can scan. Example: 10:00 Ceremony, 12:00 Lunch.">
            {draft.schedule.length > 0 && (
              <ul className="space-y-3">
                {draft.schedule.map((row, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <div className="grid min-w-0 flex-1 gap-2 grid-cols-[8.5rem_1fr]">
                      <input aria-label={`Time ${i + 1}`} type="time" className={inputCls} value={row.time} onChange={(e) => setRow("schedule", i, { time: e.target.value })} />
                      <input aria-label={`Activity ${i + 1}`} className={inputCls} value={row.label} onChange={(e) => setRow("schedule", i, { label: e.target.value })} placeholder="What happens" />
                    </div>
                    <button type="button" onClick={() => delRow("schedule", i)} aria-label={`Remove schedule row ${i + 1}`} className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-line text-muted hover:border-danger hover:text-danger">
                      <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
                        <path d="M5 5l10 10M15 5L5 15" />
                      </svg>
                    </button>
                  </li>
                ))}
              </ul>
            )}
            <button type="button" onClick={() => update({ schedule: [...draft.schedule, { time: "", label: "" }] })} className={smallBtn}>
              + Add a step
            </button>
          </Panel>

          <Panel title="Printable card" subtitle="A 5 x 7 inch card in your chosen design, with your link on it. In the print window, choose Save as PDF or pick a printer.">
            <button type="button" onClick={() => window.print()} className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-6 text-sm font-semibold text-paper transition-colors hover:bg-rose-dark">
              Download printable card
            </button>
            <p className="text-xs text-muted">Tip: turn on &quot;Background graphics&quot; in the print window so colours print.</p>
          </Panel>
        </div>

        <aside className={`${tab === "preview" ? "" : "hidden"} min-w-0 lg:block`}>
          <div className="lg:sticky lg:top-[4.5rem]">
            <p className="mb-3 hidden text-center text-xs font-semibold uppercase tracking-[0.2em] text-muted lg:block">Live preview</p>
            <div className="overflow-hidden rounded-card border border-line shadow-sm lg:h-[calc(100dvh-9rem)] lg:overflow-y-auto lg:rounded-[2.2rem] lg:border-[8px] lg:border-ink">
              <InvitationView plan={live} preview rsvp={<RsvpForm slug={plan.slug} template={draft.template} preview />} />
            </div>
            {!draft.published && <p className="mt-3 text-center text-xs text-muted">Not published yet. Guests cannot open the link until you turn Publish on.</p>}
          </div>
        </aside>
      </div>
    </div>
  );
}
