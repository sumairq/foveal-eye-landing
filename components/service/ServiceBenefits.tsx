import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceBenefits({ service }: { service: Service }) {
  return (
    <section className="py-24 md:py-32 bg-[var(--color-ink)] text-[var(--color-bone)] relative overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16">
          <div className="col-span-12 md:col-span-5">
            <Eyebrow tone="light">Why us, specifically</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-bone)]">
              The details
              <br />
              that
              <span className="italic-display text-[var(--color-amber-soft)]"> compound.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 border-t hairline-dark">
          {service.benefits.map((b, i) => (
            <div
              key={b.label}
              className="border-b hairline-dark p-8 md:p-10 group hover:bg-[var(--color-deep)] transition-colors"
              style={{ borderRight: i % 2 === 0 ? "1px solid rgba(244, 239, 227, 0.16)" : "none" }}
            >
              <div className="flex items-start gap-6">
                <span className="font-sans text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-amber-soft)] tabular mt-1.5">
                  ◆ {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-2xl md:text-[1.7rem] text-[var(--color-bone)] leading-tight">
                    {b.label}
                  </h3>
                  <p className="mt-3 text-[var(--color-bone)]/72 leading-[1.65]">{b.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
