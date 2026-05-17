import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink, ArrowRight } from "@/components/ui/Button";
import { routes } from "@/lib/routes";
import { heroImage } from "@/lib/images";

/**
 * Full-bleed photo hero. The image fills the section behind the marketing
 * layout's transparent AnnouncementBar + Header, so the photo "engulfs the
 * whole header." Two dark gradient overlays guarantee text contrast — one
 * across the top for the nav region, another from the bottom-left for the
 * headline column. The bright eyes in the middle of the photo remain
 * uncovered.
 */
export function Hero() {
  return (
    <section className="relative w-full min-h-[100svh] flex items-end overflow-hidden">
      <Image
        src={heroImage.src}
        alt={heroImage.alt}
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[50%_38%]"
      />

      {/* Top dim — protects nav-text contrast */}
      <div
        className="absolute inset-x-0 top-0 h-[260px] pointer-events-none"
        style={{
          background:
            "linear-gradient(to bottom, rgba(15,17,29,0.62) 0%, rgba(15,17,29,0.32) 55%, transparent 100%)",
        }}
        aria-hidden
      />
      {/* Bottom-left wash — protects headline contrast */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(115deg, rgba(15,17,29,0.78) 0%, rgba(15,17,29,0.58) 35%, rgba(15,17,29,0.15) 60%, transparent 75%)",
        }}
        aria-hidden
      />
      {/* Subtle vignette at the very bottom for the stat strip */}
      <div
        className="absolute inset-x-0 bottom-0 h-[40%] pointer-events-none"
        style={{
          background:
            "linear-gradient(to top, rgba(15,17,29,0.55) 0%, transparent 100%)",
        }}
        aria-hidden
      />

      <Container size="wide" className="relative z-10 pb-16 md:pb-24 pt-24 md:pt-32 w-full">
        <div className="max-w-3xl">
          <div className="reveal reveal-1">
            <Eyebrow tone="light">Foveal Eye Clinic — est. 2011 — Boston</Eyebrow>
          </div>

          <h1 className="display-xl mt-7 reveal reveal-2 text-[var(--color-bone)]">
            The eye, treated
            <br />
            with the same{" "}
            <span className="italic-display text-[var(--color-amber-soft)]">
              attention
            </span>
            <br />
            <span className="italic-display">it gives the world.</span>
          </h1>

          <p className="reveal reveal-3 mt-7 max-w-xl text-[1.05rem] leading-[1.6] text-[var(--color-bone)]/85">
            An independent ophthalmology practice combining surgical precision with the unhurried care of a private clinic. We see the eye as the body&apos;s most articulate organ — and treat it accordingly.
          </p>

          <div className="reveal reveal-4 mt-9 flex flex-wrap items-center gap-4">
            <ButtonLink href={routes.contact()} variant="light" size="lg">
              Book a consultation <ArrowRight />
            </ButtonLink>
            <ButtonLink href={routes.servicesHub()} variant="ghostLight" size="lg">
              Browse care
            </ButtonLink>
          </div>
        </div>

        {/* Stat strip */}
        <div className="reveal reveal-5 mt-14 md:mt-20 grid grid-cols-3 gap-6 max-w-2xl">
          {[
            { stat: "9,000+", label: "Refractive procedures" },
            { stat: "14 yrs", label: "In Back Bay" },
            { stat: "98%", label: "Same-day clarity" },
          ].map((b) => (
            <div
              key={b.label}
              className="border-t border-[var(--color-bone)]/35 pt-4"
            >
              <div className="font-display text-3xl tabular text-[var(--color-bone)] font-bold">
                {b.stat}
              </div>
              <div className="mt-1 text-[0.72rem] tracking-[0.18em] uppercase text-[var(--color-bone)]/72">
                {b.label}
              </div>
            </div>
          ))}
        </div>
      </Container>

      {/* Hairline at section bottom */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--color-bone)]/15"
        aria-hidden
      />
    </section>
  );
}
