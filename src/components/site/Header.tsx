import Link from "next/link";

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 font-display text-2xl tracking-tight text-ink ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden className="h-5 w-5 text-gold" fill="currentColor">
        <path d="M12 1.500l2.200 6.300 6.300 2.200-6.300 2.200L12 18.500l-2.200-6.300L3.500 10l6.300-2.200z" />
      </svg>
      Celebra
    </span>
  );
}

const NAV = [
  { href: "#how", label: "How it works" },
  { href: "#designs", label: "Invitations" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-line/70 bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-2 sm:px-6">
        <Link href="/" aria-label="Celebra home" className="inline-flex min-h-11 items-center">
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="ml-8 hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted transition-colors hover:text-ink">
              {n.label}
            </a>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Link href="/plan" className="hidden min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted transition-colors hover:text-ink sm:inline-flex">
            My events
          </Link>
          <Link href="/plan/new" className="inline-flex min-h-11 items-center rounded-full bg-rose px-5 text-sm font-semibold text-card transition-colors hover:bg-rose-dark">
            Plan free
          </Link>
        </div>
      </div>
    </header>
  );
}
