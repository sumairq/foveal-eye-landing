import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion, AccordionItem } from "@/components/ui/Accordion";
import { faqs } from "@/content/faqs";
import { JsonLd } from "@/components/schema/JsonLd";
import { faqPageSchema } from "@/lib/schema";
import { CtaBand } from "@/components/home/CtaBand";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "Frequently Asked Questions",
  description: "Insurance, scheduling, surgical procedures, and clinic policies at Foveal Eye Clinic.",
  path: "/faq",
});

const BANKS: { key: keyof typeof faqs; heading: string; eyebrow: string }[] = [
  { key: "general", heading: "About the clinic", eyebrow: "General — 05" },
  { key: "exams", heading: "Comprehensive exams", eyebrow: "Exams — 04" },
  { key: "lasik", heading: "LASIK & refractive", eyebrow: "LASIK — 04" },
  { key: "cataract", heading: "Cataract surgery", eyebrow: "Cataract — 04" },
  { key: "glaucoma", heading: "Glaucoma care", eyebrow: "Glaucoma — 04" },
  { key: "dryEye", heading: "Dry eye therapy", eyebrow: "Dry Eye — 03" },
  { key: "pediatric", heading: "Pediatric eye care", eyebrow: "Pediatric — 03" },
  { key: "retina", heading: "Retina care", eyebrow: "Retina — 03" },
  { key: "contactLens", heading: "Contact lens fitting", eyebrow: "Contact Lens — 03" },
];

export default function FAQPage() {
  const allItems = Object.values(faqs).flat();
  return (
    <>
      <section className="pt-20 pb-12 md:pt-28">
        <Container size="wide">
          <div className="max-w-3xl">
            <Eyebrow>FAQ — answered honestly</Eyebrow>
            <h1 className="display-xl mt-7 text-[var(--color-ink)] leading-[0.96]">
              What patients
              <br />
              <span className="italic-display text-[var(--color-amber)]">ask us</span>
              <br />
              most.
            </h1>
            <p className="mt-8 text-[1.075rem] text-[var(--color-ink)]/72 leading-[1.65]">
              Below are the questions we field most often — about insurance, scheduling, surgical recovery, and the way we work. If yours isn't here, send a note from the contact page.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container size="default">
          {BANKS.map((bank) => {
            const items = faqs[bank.key];
            if (!items?.length) return null;
            return (
              <div key={bank.key} className="mb-16">
                <div className="mb-6">
                  <Eyebrow>{bank.eyebrow}</Eyebrow>
                  <h2 className="display-md mt-4 text-[var(--color-ink)] leading-tight">
                    {bank.heading}
                  </h2>
                </div>
                <Accordion>
                  {items.map((f, i) => (
                    <AccordionItem
                      key={f.q}
                      question={f.q}
                      answer={f.a}
                      number={String(i + 1).padStart(2, "0")}
                    />
                  ))}
                </Accordion>
              </div>
            );
          })}
        </Container>
      </section>

      <CtaBand />

      <JsonLd data={faqPageSchema(allItems)} />
    </>
  );
}
