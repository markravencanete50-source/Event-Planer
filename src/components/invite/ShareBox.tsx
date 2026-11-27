"use client";
import { useEffect, useRef, useState } from "react";
import type { EventPlan } from "@/lib/types";
import { fmtDate } from "@/lib/format";
import { smallBtn, Switch } from "./EditorFields";

export default function ShareBox({ plan, published, onPublish }: { plan: EventPlan; published: boolean; onPublish: (v: boolean) => void }) {
  const [origin, setOrigin] = useState("");
  const [mobile, setMobile] = useState(false);
  const [canShare, setCanShare] = useState(false);
  const [copied, setCopied] = useState(false);
  const linkRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
    setMobile(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent));
    setCanShare(typeof navigator.share === "function");
  }, []);

  const link = origin ? `${origin}/i/${plan.slug}` : `/i/${plan.slug}`;
  const headline = plan.invitation.headline.trim() || plan.title;
  const when = plan.date ? ` on ${fmtDate(plan.date, plan.country)}` : "";
  const text = `You are invited to ${headline}${when}. Please reply here: ${link}`;
  const enc = encodeURIComponent;

  async function copy() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      linkRef.current?.select();
      document.execCommand("copy");
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const shares: { label: string; href: string; external?: boolean; show?: boolean }[] = [
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(text)}`, external: true },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${enc(link)}`, external: true },
    { label: "Messenger", href: `fb-messenger://share/?link=${enc(link)}`, show: mobile },
    { label: "Text message", href: `sms:?&body=${enc(text)}` },
    { label: "Email", href: `mailto:?subject=${enc(headline)}&body=${enc(text)}` },
  ];

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-ink">Publish invitation</p>
          <p className="mt-0.5 text-sm text-muted">{published ? "Anyone with the link can open it." : "Off. The link will not open until you turn this on."}</p>
        </div>
        <Switch checked={published} onChange={onPublish} label="Publish invitation" />
      </div>

      <div className={`mt-5 ${published ? "" : "opacity-60"}`}>
        <label htmlFor="share-link" className="mb-1.5 block text-sm font-semibold text-ink">
          Your invitation link
        </label>
        <div className="flex gap-2">
          <input
            id="share-link"
            ref={linkRef}
            readOnly
            value={link}
            onFocus={(e) => e.currentTarget.select()}
            className="min-h-12 min-w-0 flex-1 rounded-xl border border-line bg-paper px-3 text-base text-ink outline-none focus:border-rose"
          />
          <button type="button" onClick={copy} className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-ink px-5 text-sm font-semibold text-paper transition-colors hover:bg-rose-dark">
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <p className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </p>

        {published && (
          <div className="mt-4 flex flex-wrap gap-2">
            {canShare && (
              <button
                type="button"
                onClick={() => navigator.share({ title: headline, text, url: link }).catch(() => undefined)}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-rose px-5 text-sm font-semibold text-card transition-colors hover:bg-rose-dark"
              >
                Share
              </button>
            )}
            {shares
              .filter((s) => s.show !== false)
              .map((s) => (
                <a key={s.label} href={s.href} className={smallBtn} {...(s.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                  {s.label}
                </a>
              ))}
          </div>
        )}
      </div>
    </div>
  );
}
