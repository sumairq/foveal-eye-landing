import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ServiceProcess({ service }: { service: Service }) {
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16 items-end">
          <div className="col-span-12 md:col-span-6">
            <Eyebrow>The process — four steps</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              From first call
              <br />
              <span className="italic-display">to follow-up.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5 md:col-start-8">
            <p className="text-[var(--color-ink)]/65 leading-[1.7]">
              The same four steps anchor every patient's experience. We don't shortcut them and we don't pad them.
            </p>
          </div>
        </div>

        <div className="relative">
          <div className="absolute left-[2rem] md:left-[2.5rem] top-0 bottom-0 w-px bg-[var(--color-rule-soft)]" aria-hidden />
          <div className="space-y-12">
            {service.process.map((step) => (
              <div key={step.number} className="grid grid-cols-12 gap-6 md:gap-10 relative">
                <div className="col-span-12 md:col-span-2 flex md:block items-baseline gap-4">
                  <div className="font-display italic-display text-[3rem] md:text-[4rem] leading-none text-[var(--color-amber)] tabular bg-[var(--color-paper)] pr-3 relative z-10">
                    {step.number}
                  </div>
                </div>
                <div className="col-span-12 md:col-span-8 md:col-start-3 md:pl-2">
                  <h3 className="font-display text-3xl md:text-[2.25rem] text-[var(--color-ink)] leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-4 text-[var(--color-ink)]/72 leading-[1.7] text-[1.02rem] max-w-2xl">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
