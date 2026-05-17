import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

const PILLARS = [
  {
    n: "I",
    h: "Time, not throughput.",
    b: "We see eighteen patients a day, not forty. Every consultation includes the doctor reading the imaging with you in the room.",
  },
  {
    n: "II",
    h: "Imaging-first.",
    b: "Twelve diagnostic instruments make their findings legible. We don't ask you to trust our hands; we show you the pictures.",
  },
  {
    n: "III",
    h: "Independent.",
    b: "Physician-owned for fourteen years. We answer to patients and outcomes — not a private-equity quarterly review.",
  },
];

export function PhilosophyStrip() {
  return (
    <section className="bg-[var(--color-cream)] py-24 md:py-32 border-y hairline">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16">
          <div className="col-span-12 md:col-span-4">
            <Eyebrow>Philosophy — three pillars</Eyebrow>
          </div>
          <h2 className="display-lg col-span-12 md:col-span-8 text-[var(--color-ink)]">
            Quiet rooms.
            <br />
            <span className="italic-display">Honest math.</span> Long
            <br />
            relationships.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14 border-t hairline pt-14">
          {PILLARS.map((p) => (
            <div key={p.n}>
              <div className="font-display text-[3rem] leading-none italic-display text-[var(--color-amber)]">{p.n}</div>
              <h3 className="font-display text-3xl mt-5 text-[var(--color-ink)] leading-tight">
                {p.h}
              </h3>
              <p className="mt-4 text-[var(--color-ink)]/68 leading-[1.7] text-[0.98rem]">{p.b}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
