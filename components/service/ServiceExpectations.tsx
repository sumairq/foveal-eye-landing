import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceExpectations({ service }: { service: Service }) {
  return (
    <section className="py-24 md:py-28">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16 items-end">
          <div className="col-span-12 md:col-span-7">
            <Eyebrow>Before · During · After</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              What to
              <br />
              <span className="italic-display">expect.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {service.expectations.map((e, i) => (
            <div key={e.heading} className="relative bg-[var(--color-cream)] rounded-2xl p-8">
              <div className="absolute -top-3 left-6">
                <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--color-ink)] text-[var(--color-bone)] text-[0.65rem] tracking-[0.22em] uppercase">
                  {String(i + 1).padStart(2, "0")} · {e.heading}
                </span>
              </div>
              <p className="mt-4 text-[var(--color-ink)]/75 leading-[1.7] text-[1.02rem]">
                {e.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
