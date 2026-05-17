import { testimonials } from "@/content/testimonials";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function TestimonialMarquee() {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-cream)]">
      <Container size="wide">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Eyebrow>Patients</Eyebrow>
          <h2 className="display-lg mt-6 text-[var(--color-ink)]">
            <span className="italic-display">Words</span> we earn.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.slice(0, 4).map((t, i) => (
            <figure
              key={t.id}
              className={`relative p-10 rounded-2xl bg-[var(--color-paper)] shadow-[var(--shadow-soft)] ${i % 3 === 0 ? "md:translate-y-6" : ""} ${i % 3 === 1 ? "md:-translate-y-3" : ""}`}
            >
              <div className="font-display text-7xl leading-none italic-display text-[var(--color-amber)] absolute top-4 left-6 opacity-50" aria-hidden>
                &ldquo;
              </div>
              <blockquote className="relative pt-7 font-display text-[1.45rem] md:text-[1.7rem] leading-[1.3] tracking-tight text-[var(--color-ink)]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t hairline flex items-baseline justify-between">
                <span className="font-display text-lg italic-display text-[var(--color-ink)]">{t.author}</span>
                <span className="text-[0.7rem] tracking-[0.18em] uppercase text-[var(--color-ink)]/55">{t.context}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
