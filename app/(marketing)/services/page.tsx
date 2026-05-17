import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Button";
import { services } from "@/content/services";
import { routes } from "@/lib/routes";
import { CtaBand } from "@/components/home/CtaBand";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "Services",
  description: "Eight services across diagnostic, surgical, therapeutic, and specialty care — all performed by the four physician-owners of Foveal Eye Clinic.",
  path: "/services",
});

const CATEGORIES = ["Diagnostic", "Surgical", "Therapeutic", "Specialty"] as const;

export default function ServicesHubPage() {
  return (
    <>
      <section className="pt-20 pb-16 md:pt-28">
        <Container size="wide">
          <div className="max-w-3xl">
            <Eyebrow>All services — 08 across four categories</Eyebrow>
            <h1 className="display-xl mt-7 text-[var(--color-ink)] leading-[0.96]">
              A focused
              <br />
              <span className="italic-display text-[var(--color-amber)]">practice,</span>
              <br />
              not a catalog.
            </h1>
            <p className="mt-8 text-[1.075rem] text-[var(--color-ink)]/72 leading-[1.65]">
              We've chosen depth over breadth. Every service below is performed by one of our four physician-owners — and every one is supported by the same imaging, the same surgical suite, and the same long-form consultation.
            </p>
          </div>
        </Container>
      </section>

      {CATEGORIES.map((cat, ci) => {
        const list = services.filter((s) => s.category === cat);
        if (!list.length) return null;
        const dark = ci % 2 === 1;
        return (
          <section
            key={cat}
            className={dark ? "py-20 md:py-24 bg-[var(--color-cream)] border-y hairline" : "py-20 md:py-24"}
          >
            <Container size="wide">
              <div className="grid grid-cols-12 gap-10 mb-12 items-end">
                <div className="col-span-12 md:col-span-6">
                  <Eyebrow>0{ci + 1} · {cat}</Eyebrow>
                  <h2 className="display-md mt-5 text-[var(--color-ink)]">
                    {cat === "Diagnostic" && <>The starting <span className="italic-display">point.</span></>}
                    {cat === "Surgical" && <><span className="italic-display">Procedural</span> care.</>}
                    {cat === "Therapeutic" && <>Treated, not <span className="italic-display">tolerated.</span></>}
                    {cat === "Specialty" && <>Distinct <span className="italic-display">populations.</span></>}
                  </h2>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[color:var(--color-rule-soft)] rounded-xl overflow-hidden border hairline">
                {list.map((s, i) => (
                  <Link
                    key={s.slug}
                    href={routes.service(s.slug)}
                    className={`group block p-10 transition-colors ${dark ? "bg-[var(--color-cream)] hover:bg-[var(--color-bone)]" : "bg-[var(--color-paper)] hover:bg-[var(--color-cream)]"}`}
                  >
                    <div className="flex items-start justify-between gap-6">
                      <div>
                        <div className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">
                          {String(services.indexOf(s) + 1).padStart(2, "0")} · {s.meta.duration}
                        </div>
                        <h3 className="font-display text-3xl mt-3 text-[var(--color-ink)] leading-tight">
                          {s.title}
                        </h3>
                      </div>
                      <span className="font-display text-3xl italic-display text-[var(--color-amber)] tabular shrink-0 mt-1">
                        →
                      </span>
                    </div>
                    <p className="mt-5 text-[0.98rem] text-[var(--color-ink)]/68 leading-[1.65] max-w-xl">
                      {s.lede}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-2 text-[0.74rem] tracking-[0.18em] uppercase text-[var(--color-ink)]/65 group-hover:text-[var(--color-amber)]">
                      Read in full <ArrowRight />
                    </span>
                  </Link>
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
