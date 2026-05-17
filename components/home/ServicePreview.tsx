import Link from "next/link";
import { services } from "@/content/services";
import { routes } from "@/lib/routes";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowRight } from "@/components/ui/Button";

export function ServicePreview() {
  return (
    <section className="py-24 md:py-32 relative">
      <Container size="wide">
        <div className="grid grid-cols-12 gap-10 mb-16">
          <div className="col-span-12 lg:col-span-5">
            <Eyebrow>Care · 08 services</Eyebrow>
            <h2 className="display-lg mt-6 text-[var(--color-ink)]">
              A focused
              <br />
              <span className="italic-display">practice</span>, not a catalog.
            </h2>
          </div>
          <div className="col-span-12 lg:col-span-6 lg:col-start-7 self-end">
            <p className="text-[1.05rem] leading-relaxed text-[var(--color-ink)]/70 max-w-xl">
              Every service we offer is performed by one of four physicians who own this practice. We've chosen depth over breadth — if it isn't here, we'll tell you who does it best in the city.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s, i) => {
            return (
              <Link
                key={s.slug}
                href={routes.service(s.slug)}
                className="group relative overflow-hidden rounded-2xl bg-[var(--color-cream)] hover:bg-[var(--color-bone)] transition-colors duration-500 flex flex-col"
              >
                <div className="absolute top-4 right-4 z-10">
                  <span className="font-sans text-[0.6rem] tracking-[0.22em] uppercase text-[var(--color-ink)]/45 tabular">
                    {String(i + 1).padStart(2, "0")} / {String(services.length).padStart(2, "0")}
                  </span>
                </div>

                <ServiceCardArt slug={s.slug} />

                <div className="relative p-7 pt-12">
                  <div className="text-[0.66rem] tracking-[0.22em] uppercase text-[var(--color-amber)]">
                    {s.category}
                  </div>
                  <h3 className="font-display text-2xl md:text-[1.75rem] leading-tight mt-3 text-[var(--color-ink)]">
                    {s.shortTitle}
                  </h3>
                  <p className="mt-3 text-[0.92rem] text-[var(--color-ink)]/65 leading-relaxed line-clamp-3">
                    {s.lede}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[0.78rem] tracking-[0.18em] uppercase text-[var(--color-ink)] group-hover:text-[var(--color-amber)] transition-colors">
                    Read <ArrowRight />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function ServiceCardArt({ slug }: { slug: string }) {
  const variants: Record<string, React.ReactNode> = {
    "comprehensive-eye-exams": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#EAE2CE] via-[#D9CFB8] to-[#B0A484] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <g stroke="#15171D" strokeOpacity="0.35" strokeWidth="0.5" fill="none">
            {Array.from({ length: 7 }).map((_, i) => (
              <line key={i} x1="0" y1={10 + i * 10} x2="200" y2={10 + i * 10} />
            ))}
          </g>
          <text x="20" y="32" fontFamily="Instrument Serif, serif" fontSize="22" fill="#15171D" fillOpacity="0.85">E</text>
          <text x="60" y="42" fontFamily="Instrument Serif, serif" fontSize="16" fill="#15171D" fillOpacity="0.8">F P</text>
          <text x="100" y="50" fontFamily="Instrument Serif, serif" fontSize="11" fill="#15171D" fillOpacity="0.75">T O Z</text>
          <text x="135" y="56" fontFamily="Instrument Serif, serif" fontSize="8" fill="#15171D" fillOpacity="0.7">L P E D</text>
          <text x="160" y="62" fontFamily="Instrument Serif, serif" fontSize="6" fill="#15171D" fillOpacity="0.65">P E C F D</text>
        </svg>
      </div>
    ),
    "lasik-vision-correction": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#20242E] via-[#15171D] to-[#0E1018] relative overflow-hidden">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <circle cx="100" cy="40" r="18" fill="none" stroke="#B6864E" strokeWidth="0.6" />
          <circle cx="100" cy="40" r="26" fill="none" stroke="#B6864E" strokeOpacity="0.5" strokeWidth="0.4" />
          <circle cx="100" cy="40" r="34" fill="none" stroke="#B6864E" strokeOpacity="0.3" strokeWidth="0.3" />
          <line x1="20" y1="40" x2="180" y2="40" stroke="#B6864E" strokeOpacity="0.6" strokeDasharray="2 4" strokeWidth="0.5" />
          <line x1="100" y1="5" x2="100" y2="75" stroke="#B6864E" strokeOpacity="0.6" strokeDasharray="2 4" strokeWidth="0.5" />
          <circle cx="100" cy="40" r="2" fill="#B6864E" />
        </svg>
      </div>
    ),
    "cataract-surgery": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#F4EFE3] via-[#EAE2CE] to-[#D9CFB8] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <ellipse cx="100" cy="40" rx="55" ry="30" fill="none" stroke="#15171D" strokeOpacity="0.45" strokeWidth="0.6" />
          <ellipse cx="100" cy="40" rx="40" ry="20" fill="#15171D" fillOpacity="0.1" />
          <ellipse cx="100" cy="40" rx="22" ry="12" fill="#15171D" fillOpacity="0.18" />
          <circle cx="90" cy="36" r="3" fill="#F4EFE3" />
        </svg>
      </div>
    ),
    "glaucoma-care": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#4A5942] via-[#3D4936] to-[#2A3024] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <g stroke="#F4EFE3" strokeOpacity="0.45" fill="none" strokeWidth="0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <path key={i} d={`M 20 ${20 + i * 10} Q 100 ${15 + i * 12} 180 ${20 + i * 10}`} />
            ))}
          </g>
          <circle cx="100" cy="40" r="6" fill="#B6864E" fillOpacity="0.8" />
          <circle cx="100" cy="40" r="10" fill="none" stroke="#B6864E" strokeWidth="0.5" />
        </svg>
      </div>
    ),
    "dry-eye-therapy": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#D9CFB8] via-[#EAE2CE] to-[#F4EFE3] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          {Array.from({ length: 8 }).map((_, i) => (
            <circle
              key={i}
              cx={30 + i * 18}
              cy={20 + (i % 3) * 18}
              r={3 + (i % 4)}
              fill="none"
              stroke="#15171D"
              strokeOpacity="0.35"
              strokeWidth="0.5"
            />
          ))}
        </svg>
      </div>
    ),
    "pediatric-eye-care": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#B6864E] via-[#D9B07C] to-[#EAE2CE] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <circle cx="70" cy="40" r="20" fill="#F4EFE3" />
          <circle cx="70" cy="40" r="10" fill="#4A5942" />
          <circle cx="70" cy="40" r="4" fill="#15171D" />
          <circle cx="130" cy="40" r="20" fill="#F4EFE3" />
          <circle cx="130" cy="40" r="10" fill="#4A5942" />
          <circle cx="130" cy="40" r="4" fill="#15171D" />
          <circle cx="64" cy="34" r="2" fill="#F4EFE3" />
          <circle cx="124" cy="34" r="2" fill="#F4EFE3" />
        </svg>
      </div>
    ),
    "retina-care": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#8B6B3D] via-[#5A442A] to-[#20242E] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <g stroke="#F4EFE3" strokeOpacity="0.55" fill="none" strokeWidth="0.4">
            <path d="M 30 40 Q 60 20 100 40 Q 140 60 170 40" />
            <path d="M 40 30 Q 80 50 120 30 Q 150 20 170 35" />
            <path d="M 30 50 Q 70 30 110 50 Q 150 70 170 50" />
          </g>
          <circle cx="100" cy="40" r="6" fill="#B6864E" />
          <circle cx="100" cy="40" r="12" fill="none" stroke="#B6864E" strokeOpacity="0.5" strokeWidth="0.5" />
          <circle cx="100" cy="40" r="22" fill="none" stroke="#B6864E" strokeOpacity="0.25" strokeWidth="0.5" />
        </svg>
      </div>
    ),
    "contact-lens-fitting": (
      <div className="aspect-[5/2] w-full bg-gradient-to-br from-[#EAE2CE] via-[#D9CFB8] to-[#B6864E] relative">
        <svg viewBox="0 0 200 80" className="absolute inset-0 w-full h-full">
          <ellipse cx="100" cy="40" rx="40" ry="22" fill="none" stroke="#15171D" strokeOpacity="0.6" strokeWidth="0.6" />
          <ellipse cx="100" cy="40" rx="34" ry="18" fill="none" stroke="#15171D" strokeOpacity="0.45" strokeWidth="0.4" />
          <ellipse cx="100" cy="40" rx="28" ry="14" fill="none" stroke="#15171D" strokeOpacity="0.3" strokeWidth="0.4" />
          <ellipse cx="100" cy="40" rx="22" ry="11" fill="none" stroke="#15171D" strokeOpacity="0.2" strokeWidth="0.4" />
          <ellipse cx="105" cy="36" rx="6" ry="3" fill="#F4EFE3" fillOpacity="0.7" />
        </svg>
      </div>
    ),
  };
  return <>{variants[slug] ?? null}</>;
}
