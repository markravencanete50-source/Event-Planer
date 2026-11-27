"use client";
import Link from "next/link";
import { useState } from "react";
import type { Tier } from "@/lib/types";
import { daysUntil } from "@/lib/format";

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-rose px-6 text-base font-semibold text-white shadow-sm transition hover:bg-rose-dark active:scale-[.98] disabled:pointer-events-none disabled:opacity-40";
export const btnGhost =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-line bg-card px-5 text-sm font-semibold text-ink transition hover:border-rose/50 hover:bg-blush/40 active:scale-[.98] disabled:pointer-events-none disabled:opacity-40";
export const btnDanger =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-danger px-5 text-sm font-semibold text-white transition hover:opacity-90 active:scale-[.98]";
export const inputCls =
  "w-full min-h-12 rounded-xl border border-line bg-card px-4 text-base text-ink placeholder:text-muted/60 focus:border-rose focus:outline-none disabled:bg-paper disabled:text-muted";
export const cardCls = "rounded-[1.25rem] border border-line bg-card p-4 shadow-[0_1px_0_rgba(31,26,23,0.02)] sm:p-6";
export const labelCls = "mb-1.5 block text-sm font-medium text-ink";

export const TIER_LABEL: Record<Tier | "under", string> = {
  basic: "Basic",
  standard: "Standard",
  premium: "Premium",
  under: "Too tight",
};

const TIER_STYLE: Record<Tier | "under", string> = {
  basic: "bg-sage-soft text-sage",
  standard: "bg-blush text-rose-dark",
  premium: "bg-gold/20 text-ink",
  under: "bg-danger/10 text-danger",
};

export function TierBadge({ tier, className = "" }: { tier: Tier | "under"; className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${TIER_STYLE[tier]} ${className}`}>
      {TIER_LABEL[tier]}
    </span>
  );
}

export function daysLabel(iso: string) {
  const d = daysUntil(iso);
  if (d > 1) return `${d} days to go`;
  if (d === 1) return "Tomorrow";
  if (d === 0) return "Today";
  return "Event passed";
}

export function todayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

export function TopBar({ right }: { right?: React.ReactNode }) {
  return (
    <header className="border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-16 w-full max-w-3xl items-center justify-between px-4">
        <Link href="/" className="font-display text-2xl font-semibold tracking-tight text-ink">
          Celebra
        </Link>
        {right ?? (
          <Link href="/plan" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-rose-dark hover:underline">
            My events
          </Link>
        )}
      </div>
    </header>
  );
}

export function PageShell({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="min-h-screen bg-paper">
      <TopBar />
      <main className={`mx-auto w-full px-4 pb-24 pt-6 sm:pt-10 ${wide ? "max-w-4xl" : "max-w-3xl"}`}>{children}</main>
    </div>
  );
}

export function ProgressBar({
  value,
  max,
  secondary,
  danger = false,
  label,
}: {
  value: number;
  max: number;
  /** A lighter, longer segment shown behind the main one (for example quote vs paid). */
  secondary?: number;
  danger?: boolean;
  label: string;
}) {
  const pct = (n: number) => (max > 0 ? Math.min(100, Math.max(0, (n / max) * 100)) : n > 0 ? 100 : 0);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(pct(value))}
      className="relative h-2.5 w-full overflow-hidden rounded-full bg-line/70"
    >
      {secondary !== undefined && (
        <div
          className={`absolute inset-y-0 left-0 rounded-full ${danger ? "bg-danger/30" : "bg-gold/40"}`}
          style={{ width: `${pct(secondary)}%` }}
        />
      )}
      <div
        className={`absolute inset-y-0 left-0 rounded-full transition-[width] duration-500 ${danger ? "bg-danger" : "bg-sage"}`}
        style={{ width: `${pct(value)}%` }}
      />
    </div>
  );
}

/** Integer input that keeps what the person types and reports a clean number. */
export function NumInput({
  value,
  onChange,
  id,
  label,
  disabled,
  placeholder,
  className = "",
}: {
  value: number;
  onChange: (n: number) => void;
  id?: string;
  label: string;
  disabled?: boolean;
  placeholder?: string;
  className?: string;
}) {
  const [text, setText] = useState(value ? String(value) : "");
  const [prev, setPrev] = useState(value);
  if (value !== prev) {
    setPrev(value);
    if (Number(text || 0) !== value) setText(value ? String(value) : "");
  }
  return (
    <input
      id={id}
      aria-label={id ? undefined : label}
      inputMode="numeric"
      autoComplete="off"
      disabled={disabled}
      placeholder={placeholder ?? "0"}
      value={text}
      onChange={(e) => {
        const clean = e.target.value.replace(/[^0-9]/g, "").slice(0, 10);
        const n = Number(clean || 0);
        setText(clean);
        setPrev(n);
        onChange(n);
      }}
      className={`${inputCls} ${className}`}
    />
  );
}

export function Chip({
  children,
  active,
  onClick,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`min-h-11 rounded-full border px-4 text-sm font-semibold transition active:scale-[.97] ${
        active ? "border-rose bg-rose text-white" : "border-line bg-card text-ink hover:border-rose/50 hover:bg-blush/40"
      }`}
    >
      {children}
    </button>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-line/60 ${className}`} aria-hidden="true" />;
}

export function Stat({ label, value, tone }: { label: string; value: string; tone?: "danger" | "sage" }) {
  return (
    <div className="min-w-0">
      <div className="text-xs font-medium uppercase tracking-wide text-muted">{label}</div>
      <div
        className={`mt-0.5 truncate font-display text-lg font-semibold sm:text-xl ${
          tone === "danger" ? "text-danger" : tone === "sage" ? "text-sage" : "text-ink"
        }`}
      >
        {value}
      </div>
    </div>
  );
}
