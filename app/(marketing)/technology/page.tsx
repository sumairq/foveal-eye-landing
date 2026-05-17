import Image from "next/image";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { equipment } from "@/content/technology";
import { technologyImage } from "@/lib/images";
import { CtaBand } from "@/components/home/CtaBand";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "Technology",
  description: "Nine diagnostic and surgical instruments — OCT, OCT-A, Pentacam, WaveLight EX500/FS200, Centurion, IOLMaster 700, Humphrey Field Analyzer, and LipiView.",
  path: "/technology",
});

const CATEGORIES = ["Imaging", "Diagnostic", "Surgical", "Therapeutic"] as const;

export default function TechnologyPage() {
  return (
    <>
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 bg-[var(--color-deep)] text-[var(--color-bone)] overflow-hidden">
        {/* Photo backdrop, right-anchored */}
        <div className="absolute inset-y-0 right-0 w-full md:w-[55%] pointer-events-none">
          <Image
            src={technologyImage.src}
            alt={technologyImage.alt}
            fill
            priority
            sizes="(min-width: 768px) 55vw, 100vw"
            className="object-cover opacity-80 md:opacity-100"
          />
          {/* Left fade into the deep panel — guarantees headline contrast */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, var(--color-deep) 0%, rgba(32,36,46,0.85) 28%, rgba(32,36,46,0.45) 55%, transparent 80%)",
            }}
            aria-hidden
          />
          {/* Mobile dark wash overlay */}
          <div
            className="absolute inset-0 md:hidden pointer-events-none"
            style={{
              background: "linear-gradient(180deg, rgba(14,16,24,0.75) 0%, rgba(14,16,24,0.55) 100%)",
            }}
            aria-hidden
          />
        </div>

        <Container size="wide" className="relative">
          <div className="max-w-3xl">
            <Eyebrow tone="light">Technology — 09 instruments</Eyebrow>
            <h1 className="display-xl mt-7 text-[var(--color-bone)] leading-[0.96]">
              We invest in the
              <br />
              <span className="italic-display text-[var(--color-amber-soft)]">same equipment</span>
              <br />
              as the academic centers.
            </h1>
            <p className="mt-8 text-[1.075rem] text-[var(--color-bone)]/85 leading-[1.65] max-w-lg">
              Imaging is the difference between diagnosis and inference. We image you on every visit — not just the first — so year-over-year comparisons catch what symptoms wouldn&apos;t.
            </p>
          </div>
        </Container>
      </section>

      {CATEGORIES.map((cat) => {
        const list = equipment.filter((e) => e.category === cat);
        if (!list.length) return null;
        return (
          <section key={cat} className="py-20 md:py-24 border-b hairline">
            <Container size="wide">
              <div className="grid grid-cols-12 gap-10 mb-12 items-end">
                <div className="col-span-12 md:col-span-5">
                  <Eyebrow>{cat}</Eyebrow>
                  <h2 className="display-md mt-5 text-[var(--color-ink)]">
                    {cat === "Imaging" && <>The retinal <span className="italic-display">camera.</span></>}
                    {cat === "Diagnostic" && <>Measurement <span className="italic-display">tools.</span></>}
                    {cat === "Surgical" && <>The <span className="italic-display">operating</span> theater.</>}
                    {cat === "Therapeutic" && <>In-office <span className="italic-display">treatment.</span></>}
                  </h2>
                </div>
              </div>

              <div className="space-y-px">
                {list.map((e, i) => (
                  <article
                    key={e.slug}
                    className="grid grid-cols-12 gap-8 py-10 border-t hairline first:border-t-0 group hover:bg-[var(--color-cream)]/50 transition-colors px-1"
                  >
                    <div className="col-span-12 md:col-span-2">
                      <div className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--color-amber)] tabular">
                        {String(i + 1).padStart(2, "0")}
                      </div>
                      <div className="mt-2 font-display text-[1.7rem] italic-display leading-none text-[var(--color-ink)]">
                        {e.shortName}
                      </div>
                    </div>
                    <div className="col-span-12 md:col-span-6">
                      <h3 className="font-display text-2xl md:text-[1.8rem] text-[var(--color-ink)] leading-tight">
                        {e.name}
                      </h3>
                      <p className="text-[0.78rem] tracking-[0.05em] text-[var(--color-ink)]/45 mt-2">
                        {e.manufacturer}
                      </p>
                      <p className="mt-4 text-[1rem] text-[var(--color-ink)]/72 leading-[1.7]">
                        {e.description}
                      </p>
                    </div>
                    <div className="col-span-12 md:col-span-4">
                      <h4 className="text-[0.66rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">Used for</h4>
                      <ul className="mt-3 space-y-1.5 text-[0.95rem] text-[var(--color-ink)]/72">
                        {e.usedFor.map((u) => (
                          <li key={u} className="flex gap-2"><span className="text-[var(--color-amber)]">·</span> {u}</li>
                        ))}
                      </ul>
                    </div>
                  </article>
                ))}
              </div>
            </Container>
          </section>
        );
      })}

      <CtaBand />
    </>
  );
}
