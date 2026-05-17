import { buildMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { clinic } from "@/content/clinic";
import { ContactForm } from "@/components/forms/ContactForm";

export const dynamic = "force-static";

export const metadata = buildMetadata({
  title: "Contact",
  description: `Reach Foveal Eye Clinic at ${clinic.phoneDisplay} or use the contact form. We respond within one business day.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <section className="pt-20 pb-12 md:pt-28">
        <Container size="wide">
          <div className="max-w-3xl">
            <Eyebrow>Contact — within one business day</Eyebrow>
            <h1 className="display-xl mt-7 text-[var(--color-ink)] leading-[0.96]">
              Begin with a
              <br />
              <span className="italic-display text-[var(--color-amber)]">conversation.</span>
            </h1>
            <p className="mt-8 text-[1.075rem] text-[var(--color-ink)]/72 leading-[1.65]">
              Most new patients reach us through this form. The front desk reviews every submission within one business day — usually within a few hours — and proposes appointment options that match your reason for visit.
            </p>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-20">
        <Container size="wide">
          <div className="grid grid-cols-12 gap-10">
            {/* Left: contact details */}
            <div className="col-span-12 lg:col-span-5">
              <div className="sticky top-24 space-y-10">
                <div>
                  <Eyebrow>Direct lines</Eyebrow>
                  <div className="mt-6 space-y-1">
                    <a href={`tel:${clinic.phone}`} className="block font-display text-4xl italic-display text-[var(--color-ink)] hover:text-[var(--color-amber)] tabular">
                      {clinic.phoneDisplay}
                    </a>
                    <a href={`mailto:${clinic.email}`} className="block text-[var(--color-ink)]/70 hover:text-[var(--color-ink)] link-underline text-[1.02rem]">
                      {clinic.email}
                    </a>
                  </div>
                </div>

                <div>
                  <Eyebrow>Located</Eyebrow>
                  <address className="not-italic mt-5 text-[var(--color-ink)]/80 text-[1.02rem] leading-[1.6]">
                    {clinic.address.street}, {clinic.address.suite}<br />
                    {clinic.address.city}, {clinic.address.region} {clinic.address.postal}
                  </address>
                </div>

                <div>
                  <Eyebrow>Hours</Eyebrow>
                  <ul className="mt-5 space-y-1.5 tabular">
                    {clinic.hours.map((h) => (
                      <li key={h.day} className="grid grid-cols-[110px_1fr] gap-4 text-[0.95rem]">
                        <span className="text-[0.7rem] tracking-[0.18em] uppercase text-[var(--color-amber)] mt-0.5">{h.day}</span>
                        <span className="text-[var(--color-ink)]/80">{h.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stylized map */}
                <div className="rounded-2xl overflow-hidden border hairline shadow-[var(--shadow-soft)]">
                  <StylizedMap />
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div className="col-span-12 lg:col-span-7">
              <div className="rounded-2xl bg-[var(--color-bone)] p-8 md:p-12 shadow-[var(--shadow-soft)]">
                <Eyebrow>Reach the front desk</Eyebrow>
                <h2 className="display-md mt-5 text-[var(--color-ink)]">
                  Send us a <span className="italic-display">note.</span>
                </h2>
                <p className="mt-3 text-[var(--color-ink)]/65 text-[0.95rem]">
                  We respond within one business day, often the same afternoon.
                </p>

                <div className="mt-10">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function StylizedMap() {
  return (
    <svg viewBox="0 0 400 240" className="w-full h-auto block bg-[var(--color-ink)]" aria-label="Foveal Eye Clinic — Boston, Back Bay">
      <defs>
        <pattern id="map-grid" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#F4EFE3" strokeOpacity="0.08" strokeWidth="0.5" />
        </pattern>
      </defs>
      <rect width="400" height="240" fill="url(#map-grid)" />
      {/* streets */}
      <g stroke="#F4EFE3" strokeOpacity="0.22" strokeWidth="0.8" fill="none">
        <path d="M 0 90 Q 100 70 200 95 Q 300 120 400 100" />
        <path d="M 0 150 Q 80 140 200 155 Q 300 165 400 150" />
        <path d="M 60 0 L 80 240" />
        <path d="M 160 0 L 180 240" />
        <path d="M 260 0 L 280 240" />
      </g>
      {/* Charles River */}
      <path d="M 0 40 Q 100 20 200 35 Q 300 50 400 30" stroke="#B6864E" strokeOpacity="0.3" strokeWidth="6" fill="none" />
      {/* Park */}
      <rect x="220" y="80" width="80" height="80" fill="#4A5942" fillOpacity="0.25" rx="4" />
      <text x="245" y="125" fontFamily="Instrument Serif, serif" fontSize="9" fontStyle="italic" fill="#F4EFE3" fillOpacity="0.55">
        Public Garden
      </text>
      {/* Pin */}
      <g transform="translate(170, 120)">
        <circle r="18" fill="#B6864E" fillOpacity="0.18" />
        <circle r="11" fill="#B6864E" fillOpacity="0.35" />
        <circle r="5" fill="#B6864E" />
        <line x1="0" y1="-22" x2="0" y2="-12" stroke="#B6864E" strokeWidth="0.8" />
        <line x1="-22" y1="0" x2="-12" y2="0" stroke="#B6864E" strokeWidth="0.8" />
        <line x1="12" y1="0" x2="22" y2="0" stroke="#B6864E" strokeWidth="0.8" />
        <line x1="0" y1="12" x2="0" y2="22" stroke="#B6864E" strokeWidth="0.8" />
      </g>
      <text x="174" y="100" fontFamily="Instrument Serif, serif" fontSize="11" fontStyle="italic" fill="#F4EFE3" fillOpacity="0.92">
        Foveal Eye Clinic
      </text>
      <text x="174" y="155" fontFamily="Geist, sans-serif" fontSize="6" fill="#F4EFE3" fillOpacity="0.6" letterSpacing="0.3">
        144 LINDEN MEWS · BACK BAY
      </text>
    </svg>
  );
}
