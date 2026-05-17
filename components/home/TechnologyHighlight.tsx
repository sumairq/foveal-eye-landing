import Link from "next/link";
import { equipment } from "@/content/technology";
import { routes } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Button";

export function TechnologyHighlight() {
  const featured = equipment.slice(0, 5);
  return (
    <section className="bg-[var(--color-deep)] text-[var(--color-bone)] py-24 md:py-32 relative overflow-hidden">
      {/* hairline grid background */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" aria-hidden>
        <svg className="absolute inset-0 w-full h-full">
          <defs>
            <pattern id="tech-grid" x="0" y="0" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F4EFE3" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#tech-grid)" />
        </svg>
      </div>

      <Container size="wide" className="relative">
        <div className="grid grid-cols-12 gap-10 mb-16 items-end">
          <div className="col-span-12 md:col-span-7">
            <Eyebrow tone="light">Technology — 09 instruments</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-bone)]">
              The eye reveals itself
              <br />
              to the
              <span className="italic-display text-[var(--color-amber-soft)]"> right instruments.</span>
            </h2>
          </div>
          <div className="col-span-12 md:col-span-5">
            <p className="text-[var(--color-bone)]/65 leading-[1.7] max-w-md">
              Imaging is the difference between diagnosis and inference. We invest in the same equipment as the academic centers, and we image you on every visit — not just the first.
            </p>
            <Link
              href={routes.technology()}
              className="mt-6 inline-flex items-center gap-2 text-[0.78rem] tracking-[0.18em] uppercase text-[var(--color-bone)] link-underline"
            >
              All nine instruments <ArrowRight />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-px bg-[var(--color-bone)]/10 rounded-xl overflow-hidden">
          {featured.map((e, i) => (
            <div key={e.slug} className="bg-[var(--color-deep)] p-7 hover:bg-[var(--color-ink)] transition-colors">
              <div className="font-sans text-[0.62rem] tracking-[0.22em] uppercase text-[var(--color-amber-soft)]">
                {String(i + 1).padStart(2, "0")} · {e.category}
              </div>
              <h3 className="font-display text-2xl mt-4 text-[var(--color-bone)] leading-tight">{e.shortName}</h3>
              <p className="font-sans text-[0.7rem] tracking-[0.06em] text-[var(--color-bone)]/45 mt-1.5">
                {e.manufacturer}
              </p>
              <p className="text-[0.86rem] text-[var(--color-bone)]/75 mt-4 leading-relaxed">{e.purpose}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
