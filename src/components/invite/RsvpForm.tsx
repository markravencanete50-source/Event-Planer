"use client";
import { useState, type FormEvent } from "react";
import { addRsvp } from "@/lib/store";
import { THEMES, type TemplateId } from "./themes";

/** Guest reply form. In preview mode (editor) it renders exactly like the real one but does not save. */
export default function RsvpForm({ slug, template, preview = false, closed = false }: { slug: string; template: TemplateId; preview?: boolean; closed?: boolean }) {
  const T = THEMES[template];
  const [name, setName] = useState("");
  const [attending, setAttending] = useState(true);
  const [count, setCount] = useState(1);
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "done" | "error">("idle");
  const [nameError, setNameError] = useState(false);

  if (closed) {
    return (
      <div className={T.card}>
        <p className={`${T.display} text-xl`}>Replies are closed</p>
        <p className={`mt-2 text-sm ${T.muted}`}>The reply date has passed. Please contact the host directly if you still wish to come.</p>
      </div>
    );
  }

  if (status === "done") {
    return (
      <div className={T.card} role="status">
        <p className={`${T.display} text-2xl`}>{attending ? "Thank you, see you there" : "Thank you for letting us know"}</p>
        <p className={`mt-2 text-sm ${T.muted}`}>
          {attending ? `Your reply for ${count} ${count === 1 ? "guest" : "guests"} has been sent to the host.` : "We will miss you. Your reply has been sent to the host."}
        </p>
        <button type="button" onClick={() => setStatus("idle")} className={`${T.btnGhost} mt-5`}>
          Change my reply
        </button>
      </div>
    );
  }

  function submit(e: FormEvent) {
    e.preventDefault();
    if (preview) return;
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    const saved = addRsvp(slug, { name: name.trim(), attending, count: attending ? count : 0, message: message.trim() });
    setStatus(saved ? "done" : "error");
  }

  const field = `min-h-12 w-full px-4 text-base outline-none transition-colors ${T.control}`;
  const choice = (on: boolean) =>
    `flex min-h-12 flex-1 cursor-pointer items-center justify-center px-3 text-center text-sm font-semibold transition-colors focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-rose ${on ? T.choiceOn : T.choice}`;

  return (
    <form onSubmit={submit} noValidate className={`${T.card} text-left!`}>
      <div>
        <label htmlFor={`rsvp-name-${slug}`} className="mb-1.5 block text-sm font-semibold">
          Your name
        </label>
        <input
          id={`rsvp-name-${slug}`}
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setNameError(false);
          }}
          autoComplete="name"
          aria-invalid={nameError}
          aria-describedby={nameError ? `rsvp-name-err-${slug}` : undefined}
          className={field}
        />
        {nameError && (
          <p id={`rsvp-name-err-${slug}`} role="alert" className="mt-1.5 text-sm font-semibold text-danger">
            Please tell us your name.
          </p>
        )}
      </div>

      <fieldset className="mt-5">
        <legend className="mb-1.5 text-sm font-semibold">Will you be there?</legend>
        <div className="flex gap-3">
          <label className={choice(attending)}>
            <input type="radio" name={`attending-${slug}`} className="sr-only" checked={attending} onChange={() => setAttending(true)} />
            Yes, I will be there
          </label>
          <label className={choice(!attending)}>
            <input type="radio" name={`attending-${slug}`} className="sr-only" checked={!attending} onChange={() => setAttending(false)} />
            Sorry, I cannot
          </label>
        </div>
      </fieldset>

      {attending && (
        <div className="mt-5">
          <p id={`rsvp-count-label-${slug}`} className="mb-1.5 text-sm font-semibold">
            How many guests, including you?
          </p>
          <div role="group" aria-labelledby={`rsvp-count-label-${slug}`} className="flex items-center gap-3">
            <button type="button" aria-label="One fewer guest" onClick={() => setCount((c) => Math.max(1, c - 1))} className={`${T.btnGhost} min-h-12! w-12! px-0! text-xl`}>
              -
            </button>
            <output aria-live="polite" className={`${T.display} min-w-10 text-center text-2xl tabular-nums`}>
              {count}
            </output>
            <button type="button" aria-label="One more guest" onClick={() => setCount((c) => Math.min(20, c + 1))} className={`${T.btnGhost} min-h-12! w-12! px-0! text-xl`}>
              +
            </button>
          </div>
        </div>
      )}

      <div className="mt-5">
        <label htmlFor={`rsvp-msg-${slug}`} className="mb-1.5 block text-sm font-semibold">
          A message for the host <span className={`font-normal ${T.muted}`}>(optional)</span>
        </label>
        <textarea id={`rsvp-msg-${slug}`} value={message} onChange={(e) => setMessage(e.target.value)} rows={3} maxLength={500} className={`${field} py-3`} />
      </div>

      {status === "error" && (
        <p role="alert" className="mt-4 text-sm font-semibold text-danger">
          We could not save your reply on this device. Please try again, or message the host directly.
        </p>
      )}

      <button type="submit" disabled={preview} className={`${T.btn} mt-6 w-full`}>
        Send my reply
      </button>
      {preview && <p className={`mt-3 text-center text-xs ${T.muted}`}>Preview only. Guests see this form and can reply from here.</p>}
    </form>
  );
}
