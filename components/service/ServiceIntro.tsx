import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceIntro({ service }: { service: Service }) {
  return (
    <section className="py-24 md:py-28">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10">
          <div className="col-span-12 md:col-span-4">
            <Eyebrow>What this is</Eyebrow>
            <h2 className="display-md mt-6 text-[var(--color-ink)] leading-tight">
              {service.intro.heading}
            </h2>
          </div>
          <div className="col-span-12 md:col-span-7 md:col-start-6">
            <div className="space-y-6 text-[1.05rem] leading-[1.7] text-[var(--color-ink)]/75">
              {service.intro.body.map((para, i) => (
                <p key={i} className={i === 0 ? "first-letter:font-display first-letter:italic-display first-letter:text-5xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[var(--color-amber)]" : ""}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
