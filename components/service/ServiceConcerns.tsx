import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceConcerns({ service }: { service: Service }) {
  return (
    <section className="py-24 md:py-28 bg-[var(--color-cream)] border-y hairline">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16">
          <div className="col-span-12 md:col-span-5">
            <Eyebrow>Reasons people come</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              When this care
              <br />
              is the
              <span className="italic-display"> right answer.</span>
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-14 gap-y-12 border-t hairline pt-14">
          {service.concerns.map((c, i) => (
            <div key={c.title} className="flex gap-6">
              <div className="font-display italic-display text-[3rem] leading-none text-[var(--color-amber)] tabular">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="flex-1">
                <h3 className="font-display text-2xl text-[var(--color-ink)] leading-tight">
                  {c.title}
                </h3>
                <p className="mt-3 text-[var(--color-ink)]/70 leading-[1.65]">{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
