import Link from "next/link";
import type { Service } from "@/content/services/_types";
import { getService } from "@/content/services";
import { routes } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Button";

export function RelatedServices({ service }: { service: Service }) {
  const related = service.related
    .map((slug) => getService(slug))
    .filter((s): s is Service => Boolean(s));
  if (!related.length) return null;
  return (
    <section className="py-24 md:py-32">
      <Container size="wide">
        <div className="mb-12">
          <Eyebrow>Continue</Eyebrow>
          <h2 className="display-md mt-6 text-[var(--color-ink)]">
            Related <span className="italic-display">care.</span>
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((r) => (
            <Link
              key={r.slug}
              href={routes.service(r.slug)}
              className="group rounded-2xl bg-[var(--color-cream)] p-8 hover:bg-[var(--color-bone)] transition-colors"
            >
              <div className="text-[0.62rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">
                {r.category}
              </div>
              <h3 className="font-display text-2xl mt-4 text-[var(--color-ink)] leading-tight">
                {r.shortTitle}
              </h3>
              <p className="mt-3 text-[var(--color-ink)]/65 text-[0.95rem] leading-relaxed">
                {r.lede.split(".")[0]}.
              </p>
              <span className="mt-6 inline-flex items-center gap-2 text-[0.75rem] tracking-[0.18em] uppercase text-[var(--color-ink)] group-hover:text-[var(--color-amber)] transition-colors">
                Read <ArrowRight />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
