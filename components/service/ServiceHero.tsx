import Image from "next/image";
import type { Service } from "@/content/services/_types";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ButtonLink, ArrowRight } from "@/components/ui/Button";
import { routes } from "@/lib/routes";
import { getServiceImage } from "@/lib/images";

interface Props {
  service: Service;
}

const PALETTES: Record<string, { from: string; via: string; to: string; accent: string }> = {
  "comprehensive-eye-exams": { from: "#EAE2CE", via: "#D9CFB8", to: "#B0A484", accent: "#15171D" },
  "lasik-vision-correction": { from: "#20242E", via: "#15171D", to: "#0E1018", accent: "#B6864E" },
  "cataract-surgery": { from: "#F4EFE3", via: "#EAE2CE", to: "#D9CFB8", accent: "#8B6B3D" },
  "glaucoma-care": { from: "#4A5942", via: "#3D4936", to: "#2A3024", accent: "#D9B07C" },
  "dry-eye-therapy": { from: "#D9CFB8", via: "#EAE2CE", to: "#F4EFE3", accent: "#15171D" },
  "pediatric-eye-care": { from: "#B6864E", via: "#D9B07C", to: "#EAE2CE", accent: "#20242E" },
  "retina-care": { from: "#8B6B3D", via: "#5A442A", to: "#20242E", accent: "#D9B07C" },
  "contact-lens-fitting": { from: "#EAE2CE", via: "#D9CFB8", to: "#B6864E", accent: "#15171D" },
};

export function ServiceHero({ service }: Props) {
  const p = PALETTES[service.slug] ?? PALETTES["comprehensive-eye-exams"];
  const photo = getServiceImage(service.slug);
  const isDark =
    service.slug === "lasik-vision-correction" ||
    service.slug === "glaucoma-care" ||
    service.slug === "retina-care";
  return (
    <section className="relative pt-16 pb-20 md:pt-24 md:pb-28 overflow-hidden">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 items-center">
          <div className="col-span-12 lg:col-span-7">
            <div className="reveal reveal-1">
              <Eyebrow>{service.hero.eyebrow}</Eyebrow>
            </div>
            <h1 className="display-xl mt-7 reveal reveal-2 text-[var(--color-ink)] leading-[0.96]">
              {service.hero.heading}{" "}
              {service.hero.headingItalic && (
                <span className="italic-display text-[var(--color-amber)]">
                  {service.hero.headingItalic}
                </span>
              )}
            </h1>
            <p className="reveal reveal-3 mt-8 max-w-xl text-[1.075rem] leading-[1.6] text-[var(--color-ink)]/72">
              {service.hero.sub}
            </p>
            <div className="reveal reveal-4 mt-10 flex flex-wrap items-center gap-4">
              <ButtonLink href={routes.contact()} variant="primary" size="lg">
                Book this consultation <ArrowRight />
              </ButtonLink>
              <ButtonLink href={routes.servicesHub()} variant="ghost" size="lg">
                All services
              </ButtonLink>
            </div>
          </div>

          <div className="col-span-12 lg:col-span-5 reveal reveal-3">
            <div
              className="aspect-[4/5] rounded-2xl shadow-[var(--shadow-photo)] relative overflow-hidden"
              style={
                photo
                  ? undefined
                  : { background: `linear-gradient(150deg, ${p.from} 0%, ${p.via} 55%, ${p.to} 100%)` }
              }
            >
              {photo ? (
                <>
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    priority
                    unoptimized
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                  {/* readable footer band over photo */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[rgba(15,17,29,0.65)] to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-baseline justify-between pointer-events-none">
                    <span className="font-display italic-display text-[var(--color-bone)] text-lg font-semibold">
                      {service.shortTitle}
                    </span>
                    <span className="font-sans text-[0.62rem] tracking-[0.32em] uppercase text-[var(--color-bone)]/75">
                      FOVEAL
                    </span>
                  </div>
                </>
              ) : (
                <svg viewBox="0 0 100 125" className="absolute inset-0 w-full h-full">
                  <defs>
                    <pattern id={`service-grain-${service.slug}`} x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
                      <circle cx="1.5" cy="1.5" r="0.3" fill={p.accent} fillOpacity="0.18" />
                    </pattern>
                  </defs>
                  <rect width="100" height="125" fill={`url(#service-grain-${service.slug})`} />

                  {/* concentric circles */}
                  <g stroke={p.accent} strokeOpacity="0.35" fill="none" strokeWidth="0.4">
                    <circle cx="50" cy="60" r="28" />
                    <circle cx="50" cy="60" r="22" />
                    <circle cx="50" cy="60" r="16" />
                    <circle cx="50" cy="60" r="10" />
                  </g>
                  <circle cx="50" cy="60" r="5" fill={p.accent} fillOpacity="0.85" />

                  <line x1="6" y1="105" x2="94" y2="105" stroke={p.accent} strokeOpacity="0.4" strokeWidth="0.3" />
                  <text
                    x="10"
                    y="118"
                    fontSize="6.5"
                    fontStyle="italic"
                    fontWeight="600"
                    fill={p.accent}
                    fillOpacity="0.85"
                  >
                    {service.shortTitle}
                  </text>
                  <text
                    x="90"
                    y="118"
                    textAnchor="end"
                    fontSize="3.5"
                    fill={p.accent}
                    fillOpacity="0.65"
                    letterSpacing="0.3"
                  >
                    FOVEAL
                  </text>
                </svg>
              )}

              <span
                className={`absolute top-6 left-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[0.65rem] tracking-[0.22em] uppercase ${
                  photo || isDark
                    ? "bg-[var(--color-bone)] text-[var(--color-ink)]"
                    : "bg-[var(--color-ink)] text-[var(--color-bone)]"
                }`}
              >
                {service.category}
              </span>
            </div>
          </div>
        </div>

        {/* meta strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-[color:var(--color-rule-soft)] rounded-xl overflow-hidden border hairline">
          {[
            { label: "Duration", value: service.meta.duration },
            { label: "Recovery", value: service.meta.recovery },
            { label: "Comfort", value: service.meta.comfort },
            { label: "Results", value: service.meta.results },
          ].map((m) => (
            <div key={m.label} className="bg-[var(--color-paper)] p-6">
              <div className="text-[0.65rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">
                {m.label}
              </div>
              <div className="mt-2 font-display text-[1.05rem] leading-tight text-[var(--color-ink)]">
                {m.value}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
