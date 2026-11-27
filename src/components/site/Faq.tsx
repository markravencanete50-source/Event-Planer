import { FAQ } from "./faq-data";
import SectionHeading from "./SectionHeading";

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="scroll-mt-16 bg-paper py-20 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <SectionHeading id="faq-title" eyebrow="Questions" title="Good to know" center />
        <div className="mt-12 divide-y divide-line rounded-card border border-line bg-card">
          {FAQ.map((f) => (
            <details key={f.q} className="group px-5 sm:px-7">
              <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-display text-lg text-ink marker:content-none [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden className="relative h-5 w-5 shrink-0 text-rose">
                  <span className="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current" />
                  <span className="absolute left-1/2 top-0 h-5 w-0.5 -translate-x-1/2 bg-current transition-transform group-open:scale-y-0 motion-reduce:transition-none" />
                </span>
              </summary>
              <p className="pb-6 leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
