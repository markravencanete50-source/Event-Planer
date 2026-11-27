import Link from "next/link";
import { Wordmark } from "./Header";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-card">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <Wordmark />
          <p className="mt-3 leading-relaxed text-muted">Plan the party from your budget. For weddings, baptisms, birthdays, debuts and more, in the Philippines and the US.</p>
        </div>
        <nav aria-label="Footer" className="grid grid-cols-2 gap-x-12 gap-y-1 text-sm">
          {[
            ["#how", "How it works"],
            ["#designs", "Invitations"],
            ["#features", "Features"],
            ["#pricing", "Pricing"],
            ["#faq", "FAQ"],
            ["#early-access", "Early access"],
          ].map(([href, label]) => (
            <a key={href} href={href} className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink">
              {label}
            </a>
          ))}
          <Link href="/plan/new" className="inline-flex min-h-11 items-center font-semibold text-rose-dark hover:underline">
            Plan my event free
          </Link>
          <Link href="/plan" className="inline-flex min-h-11 items-center text-muted transition-colors hover:text-ink">
            My events
          </Link>
        </nav>
      </div>
      <div className="border-t border-line px-4 py-5 text-center text-xs text-muted">Celebra is in early access. Budget figures are planning estimates, not quotes.</div>
    </footer>
  );
}
