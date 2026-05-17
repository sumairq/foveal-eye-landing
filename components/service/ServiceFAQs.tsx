import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { getFAQs } from "@/content/faqs";

export function ServiceFAQs({ service }: { service: Service }) {
  const faqs = getFAQs(service.faqsKey);
  if (!faqs.length) return null;
  return (
    <section className="py-24 md:py-32 bg-[var(--color-cream)] border-y hairline">
      <Container size="default">
        <div className="grid grid-cols-12 gap-10 mb-12">
          <div className="col-span-12 md:col-span-5">
            <Eyebrow>FAQ — {service.shortTitle}</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              Questions we
              <br />
              <span className="italic-display">hear most.</span>
            </h2>
          </div>
        </div>
        <Accordion>
          {faqs.map((f, i) => (
            <AccordionItem
              key={f.q}
              question={f.q}
              answer={f.a}
              number={String(i + 1).padStart(2, "0")}
              defaultOpen={i === 0}
            />
          ))}
        </Accordion>
      </Container>
    </section>
  );
}
