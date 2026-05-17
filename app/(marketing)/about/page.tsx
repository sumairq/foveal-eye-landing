import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink, ArrowRight } from "@/components/ui/Button";
import { routes } from "@/lib/routes";
import { clinic } from "@/content/clinic";
import { aboutImage } from "@/lib/images";
import { CtaBand } from "@/components/home/CtaBand";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "About",
  description: `${clinic.name} — an independent ophthalmology practice founded in ${clinic.established}, treating the eye with the unhurried attention of a private clinic.`,
  path: "/about",
});

const VALUES = [
  {
    label: "Independence",
    body: "Physician-owned since 2011. No private-equity, no quarterly throughput targets, no kickbacks. The patient and the outcome are the metric.",
  },
  {
    label: "Imaging-first",
    body: "Twelve diagnostic instruments make their findings legible. We don't ask you to trust our hands — we show you the pictures.",
  },
  {
    label: "Long horizons",
    body: "Average patient relationship: nine years. Many we've followed since their first pair of glasses through cataract surgery decades later.",
  },
  {
    label: "Honest math",
    body: "We tell patients when surgery isn't the answer. About one in four LASIK consults is redirected. That's the point.",
  },
];

const MILESTONES = [
  { year: "2011", title: "Founded", body: "Dr. Okonkwo opens the practice in Back Bay with one technician and one phoropter." },
  { year: "2014", title: "Surgical suite opens", body: "On-site Joint Commission-accredited operating room added, eliminating outside referral for LASIK and cataract." },
  { year: "2017", title: "Retina arrives", body: "Dr. Soriano joins, bringing medical retina under one roof for the first time." },
  { year: "2019", title: "Glaucoma program", body: "Dr. Aaltonen establishes the MIGS surgical program; SLT and combined cataract-MIGS become routine." },
  { year: "2022", title: "Pediatric expansion", body: "Dr. Iyer joins, opening the dedicated pediatric and myopia management suite." },
  { year: "2025", title: "Today", body: "Four physician-owners, fourteen staff, more than 9,000 refractive procedures performed." },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-20 overflow-hidden">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-10 items-end">
            <div className="col-span-12 lg:col-span-8">
              <Eyebrow>About — est. {clinic.established}</Eyebrow>
              <h1 className="display-xl mt-7 leading-[0.96] text-[var(--color-ink)]">
                A practice built around
                <br />
                <span className="italic-display text-[var(--color-amber)]">attention,</span>
                <br />
                not throughput.
              </h1>
            </div>
            <div className="col-span-12 lg:col-span-4">
              <p className="text-[1.075rem] leading-[1.7] text-[var(--color-ink)]/72">
                We see eighteen patients a day. Other clinics see forty. The math doesn&apos;t work for everyone — but it works for the patients who stay with us for a decade.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* Wide photo strip */}
      <section className="relative w-full aspect-[16/7] md:aspect-[16/6] overflow-hidden">
        <Image
          src={aboutImage.src}
          alt={aboutImage.alt}
          fill
          sizes="100vw"
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(15,17,29,0.55)] via-transparent to-transparent pointer-events-none" />
        <Container size="wide" className="absolute inset-x-0 bottom-6 md:bottom-10">
          <span className="font-display italic-display text-[var(--color-bone)] text-xl md:text-2xl font-semibold">
            Two eyes. One patient. Fourteen years of the same conversation.
          </span>
        </Container>
      </section>

      {/* Long-form story */}
      <section className="py-20 md:py-24 bg-[var(--color-cream)] border-y hairline">
        <Container size="narrow">
          <Eyebrow>The story</Eyebrow>
          <h2 className="display-md mt-6 text-[var(--color-ink)]">
            What we started, and <span className="italic-display">why.</span>
          </h2>
          <div className="mt-10 space-y-6 text-[1.07rem] leading-[1.75] text-[var(--color-ink)]/78">
            <p className="first-letter:font-display first-letter:italic-display first-letter:text-6xl first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-none first-letter:text-[var(--color-amber)]">
              In 2010, Dr. Rasha Okonkwo finished a corneal surgery fellowship at Bascom Palmer and joined a large academic practice in Boston. She left within fourteen months. The problem wasn't the medicine — the medicine was excellent. The problem was that she could schedule a patient or schedule a procedure, but she couldn't promise that the doctor in the consulting room would be the doctor at the operating table.
            </p>
            <p>
              Foveal opened the following spring above a French restaurant on Newbury Street. There was one technician, one phoropter, and a sign on the door that said <em>visits run long here</em>. The sign is gone but the policy isn't.
            </p>
            <p>
              Fourteen years later we are four physician-owners and fourteen staff. We've added an in-house surgical suite, a medical retina service, a glaucoma program, and a pediatric room — but the original premise hasn't moved an inch. The doctor who measures your eyes is the doctor who treats them. The exam runs ninety minutes. The conversation is the product.
            </p>
            <p>
              We are deliberately independent. We don't sell glasses, we don't run contracts with implant manufacturers, and we've turned down four acquisition offers from private-equity-backed groups. The point isn't sentimental — it's structural. When the people who answer the patient's questions are the same people who set the schedule, the math gets honest.
            </p>
          </div>
        </Container>
      </section>

      {/* Values grid */}
      <section className="py-24 md:py-32">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-10 mb-16">
            <div className="col-span-12 md:col-span-5">
              <Eyebrow>Values — four commitments</Eyebrow>
              <h2 className="display-lg mt-6 text-[var(--color-ink)]">
                What we
                <br />
                <span className="italic-display">won't trade.</span>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 border-t hairline pt-14">
            {VALUES.map((v, i) => (
              <div key={v.label} className="flex gap-6">
                <div className="font-display italic-display text-[2.5rem] leading-none text-[var(--color-amber)] tabular">
                  0{i + 1}
                </div>
                <div>
                  <h3 className="font-display text-2xl text-[var(--color-ink)]">{v.label}</h3>
                  <p className="mt-3 text-[var(--color-ink)]/72 leading-[1.7]">{v.body}</p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Timeline */}
      <section className="py-24 md:py-32 bg-[var(--color-ink)] text-[var(--color-bone)]">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-10 mb-16">
            <div className="col-span-12 md:col-span-7">
              <Eyebrow tone="light">A timeline — fourteen years</Eyebrow>
              <h2 className="display-lg mt-6 text-[var(--color-bone)]">
                How the practice
                <br />
                <span className="italic-display text-[var(--color-amber-soft)]">grew up.</span>
              </h2>
            </div>
          </div>
          <ol className="space-y-px border-t hairline-dark">
            {MILESTONES.map((m) => (
              <li key={m.year} className="grid grid-cols-12 gap-6 py-8 border-b hairline-dark items-baseline">
                <div className="col-span-3 md:col-span-2 font-display italic-display text-3xl md:text-4xl text-[var(--color-amber-soft)] tabular">
                  {m.year}
                </div>
                <div className="col-span-9 md:col-span-3">
                  <h3 className="font-display text-2xl text-[var(--color-bone)] leading-tight">{m.title}</h3>
                </div>
                <p className="col-span-12 md:col-span-6 md:col-start-7 text-[var(--color-bone)]/72 leading-[1.7]">
                  {m.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-14">
            <ButtonLink href={routes.team()} variant="light" size="lg">
              Meet the doctors <ArrowRight />
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
