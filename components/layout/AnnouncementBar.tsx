"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { routes } from "@/lib/routes";

export function AnnouncementBar() {
  const pathname = usePathname();
  const transparent = pathname === "/";

  return (
    <div
      className={
        transparent
          ? "absolute top-0 inset-x-0 z-50 text-[var(--color-bone)] text-[0.74rem] tracking-[0.2em] uppercase"
          : "relative bg-[var(--color-ink)] text-[var(--color-bone)] text-[0.74rem] tracking-[0.2em] uppercase"
      }
    >
      <div className="mx-auto max-w-7xl px-6 md:px-10 py-2.5 flex items-center justify-between gap-6">
        <span
          className={
            transparent
              ? "hidden sm:inline text-[var(--color-amber-soft)]"
              : "hidden sm:inline text-[var(--color-amber-soft)]"
          }
        >
          ◆ Now booking LASIK consultations into June
        </span>
        <Link href={routes.contact()} className="link-underline">
          Reserve a consultation →
        </Link>
      </div>
    </div>
  );
}
