import Icon, { type IconName } from "./Icon";
import SectionHeading from "./SectionHeading";

const FEATURES: { icon: IconName; title: string; body: string; soon?: boolean }[] = [
  { icon: "budget", title: "Smart budget split", body: "Your total is divided across the expenses that fit your event type and country, with an honest check on whether the food money per guest is realistic." },
  { icon: "checklist", title: "Checklist with due dates", body: "A to-do list counted back from your date, so you book the venue, the photographer and the cake at the right time." },
  { icon: "wallet", title: "Vendor and payment tracker", body: "Save each supplier with their quote, deposit and next payment date. See what you have paid and what is still owed." },
  { icon: "envelope", title: "Online invitation with RSVP link", body: "Four designs, your photo, venue maps and a reply form. Share by Messenger, WhatsApp, text or email." },
  { icon: "card", title: "Printable invitation card", body: "A 5 x 7 inch card in the same design as your online invitation, ready to print at home or at a print shop." },
  { icon: "banner", title: "Tarpaulin and welcome sign designer", body: "Design the big backdrop or the welcome sign and download print-ready HD files for your printer.", soon: true },
  { icon: "video", title: "60-second event video", body: "A short video of your event details and photos, made for the LED wall or projector at your venue.", soon: true },
  { icon: "phone", title: "Works in your phone browser", body: "Nothing to download. Open Celebra on your phone or laptop, and add it to your home screen if you like." },
];

export default function Features() {
  return (
    <section id="features" aria-labelledby="features-title" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading id="features-title" eyebrow="Everything in one place" title="The whole celebration, one plan" center>
          Stop juggling notes, spreadsheets and chat threads.
        </SectionHeading>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f) => (
            <li key={f.title} className={`relative rounded-card border bg-card p-6 ${f.soon ? "border-dashed border-gold/70" : "border-line"}`}>
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${f.soon ? "bg-paper text-gold" : "bg-blush text-rose-dark"}`}>
                <Icon name={f.icon} />
              </span>
              {f.soon && <span className="absolute right-5 top-5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold text-ink">Coming soon</span>}
              <h3 className="mt-5 font-display text-xl leading-snug text-ink">{f.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{f.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
