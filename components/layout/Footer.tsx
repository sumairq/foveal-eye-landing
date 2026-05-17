import Link from "next/link";
import { clinic } from "@/content/clinic";
import { services } from "@/content/services";
import { routes } from "@/lib/routes";
import { IrisMark } from "@/components/ui/IrisMark";

const NAV_COLS = [
  {
    heading: "Care",
    links: services.slice(0, 4).map((s) => ({
      label: s.shortTitle,
      href: routes.service(s.slug),
    })),
  },
  {
    heading: "Specialty",
    links: services.slice(4).map((s) => ({
      label: s.shortTitle,
      href: routes.service(s.slug),
    })),
  },
  {
    heading: "Clinic",
    links: [
      { label: "About", href: routes.about() },
      { label: "Team", href: routes.team() },
      { label: "Technology", href: routes.technology() },
      { label: "FAQ", href: routes.faq() },
      { label: "Contact", href: routes.contact() },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-[var(--color-deeper)] text-[var(--color-bone)]/80 mt-20">
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12">
          <div>
            <Link href={routes.home()} className="inline-flex items-center gap-3 group">
              <IrisMark size={36} tone="paper" />
              <span className="flex flex-col leading-none">
                <span className="font-display text-3xl tracking-tight text-[var(--color-bone)]">
                  <span className="italic-display">Foveal</span>
                </span>
                <span className="font-sans text-[0.62rem] tracking-[0.32em] uppercase text-[var(--color-amber-soft)] mt-1">
                  Eye Clinic — Boston, MA
                </span>
              </span>
            </Link>
            <p className="mt-6 max-w-sm text-[var(--color-bone)]/65 text-[0.95rem] leading-relaxed">
              {clinic.description}
            </p>
            <div className="mt-8 flex flex-col gap-1 text-[0.92rem] tabular">
              <a href={`tel:${clinic.phone}`} className="hover:text-[var(--color-bone)]">{clinic.phoneDisplay}</a>
              <a href={`mailto:${clinic.email}`} className="hover:text-[var(--color-bone)]">{clinic.email}</a>
              <span className="mt-2">
                {clinic.address.street}, {clinic.address.suite}
              </span>
              <span>
                {clinic.address.city}, {clinic.address.region} {clinic.address.postal}
              </span>
            </div>
          </div>

          {NAV_COLS.map((col) => (
            <div key={col.heading}>
              <h3 className="font-sans text-[0.7rem] tracking-[0.22em] uppercase text-[var(--color-amber-soft)]">
                {col.heading}
              </h3>
              <ul className="mt-5 flex flex-col gap-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-[var(--color-bone)]/75 hover:text-[var(--color-bone)] link-underline text-[0.95rem]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t hairline-dark flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <h4 className="font-display text-2xl text-[var(--color-bone)] italic-display">Hours</h4>
            <ul className="mt-3 flex flex-col gap-1 text-[0.9rem] tabular text-[var(--color-bone)]/75">
              {clinic.hours.map((h) => (
                <li key={h.day} className="grid grid-cols-[100px_1fr] gap-4">
                  <span className="uppercase tracking-[0.18em] text-[0.7rem] text-[var(--color-amber-soft)]">{h.day}</span>
                  <span>{h.time}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-[0.78rem] text-[var(--color-bone)]/50 leading-relaxed max-w-xs md:text-right">
            <p>© {new Date().getFullYear()} {clinic.legalName}. All rights reserved.</p>
            <p className="mt-2">
              {clinic.accreditations.join(" · ")}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
