"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";
import { clinic } from "@/content/clinic";
import { IrisMark } from "@/components/ui/IrisMark";
import { ButtonLink, ArrowRight } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const NAV = [
  { label: "Services", href: routes.servicesHub() },
  { label: "About", href: routes.about() },
  { label: "Team", href: routes.team() },
  { label: "Technology", href: routes.technology() },
  { label: "FAQ", href: routes.faq() },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const onHome = pathname === "/";

  useEffect(() => {
    if (!onHome) return;
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [onHome]);

  // transparent: home, top of page, menu closed. Otherwise solid.
  const transparent = onHome && !scrolled && !open;

  return (
    <header
      className={cn(
        "z-40 inset-x-0 transition-all duration-300",
        onHome && transparent && "fixed top-[34px] bg-transparent",
        onHome && !transparent && "fixed top-0 bg-[var(--color-paper)]/95 backdrop-blur-md border-b hairline",
        !onHome && "sticky top-0 bg-[var(--color-paper)]/95 backdrop-blur-md border-b hairline"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 h-[68px] flex items-center justify-between gap-6">
        <Link href={routes.home()} className="flex items-center gap-3 group">
          <IrisMark size={28} tone={transparent ? "paper" : "ink"} spin />
          <span className="flex flex-col leading-none">
            <span
              className={cn(
                "font-display text-[1.45rem] tracking-tight font-bold",
                transparent ? "text-[var(--color-bone)]" : "text-[var(--color-ink)]"
              )}
            >
              <span className="italic-display font-semibold">Foveal</span>
            </span>
            <span
              className={cn(
                "font-sans text-[0.6rem] tracking-[0.32em] uppercase mt-0.5",
                transparent
                  ? "text-[var(--color-bone)]/70"
                  : "text-[var(--color-ink)]/55"
              )}
            >
              Eye Clinic
            </span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "font-sans text-[0.84rem] tracking-tight link-underline transition-colors",
                transparent
                  ? "text-[var(--color-bone)]/90 hover:text-[var(--color-bone)]"
                  : "text-[var(--color-ink)]/80 hover:text-[var(--color-ink)]"
              )}
            >
              {n.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${clinic.phone}`}
            className={cn(
              "font-sans text-[0.84rem] tabular transition-colors",
              transparent
                ? "text-[var(--color-bone)]/85 hover:text-[var(--color-bone)]"
                : "text-[var(--color-ink)]/75 hover:text-[var(--color-ink)]"
            )}
          >
            {clinic.phoneDisplay}
          </a>
          <ButtonLink
            href={routes.contact()}
            variant={transparent ? "light" : "primary"}
            size="md"
          >
            Book consult <ArrowRight />
          </ButtonLink>
        </div>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden relative w-9 h-9 flex items-center justify-center"
        >
          <span
            aria-hidden
            className={cn(
              "block w-5 h-px transition-transform",
              transparent ? "bg-[var(--color-bone)]" : "bg-[var(--color-ink)]",
              open ? "translate-y-px rotate-45" : "-translate-y-1"
            )}
          />
          <span
            aria-hidden
            className={cn(
              "block w-5 h-px transition-transform absolute",
              transparent ? "bg-[var(--color-bone)]" : "bg-[var(--color-ink)]",
              open ? "-rotate-45" : "translate-y-1"
            )}
          />
        </button>
      </div>

      {open && (
        <div className="lg:hidden border-t hairline bg-[var(--color-paper)]">
          <nav className="px-6 py-6 flex flex-col gap-1">
            {NAV.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="py-3 text-lg font-display tracking-tight text-[var(--color-ink)] font-semibold"
              >
                {n.label}
              </Link>
            ))}
            <div className="mt-4 flex flex-col gap-3">
              <a href={`tel:${clinic.phone}`} className="text-[var(--color-ink)]/70 tabular">
                {clinic.phoneDisplay}
              </a>
              <ButtonLink href={routes.contact()} variant="primary" size="md">
                Book consult <ArrowRight />
              </ButtonLink>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
