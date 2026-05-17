import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "ghost" | "ghostLight" | "light";
type Size = "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-deep)] shadow-[var(--shadow-soft)]",
  outline:
    "bg-transparent text-[var(--color-ink)] ring-1 ring-inset ring-[var(--color-ink)] hover:bg-[var(--color-ink)] hover:text-[var(--color-paper)]",
  ghost:
    "bg-transparent text-[var(--color-ink)] hover:bg-[var(--color-cream)]",
  ghostLight:
    "bg-transparent text-[var(--color-bone)] ring-1 ring-inset ring-[var(--color-bone)]/40 hover:bg-[var(--color-bone)]/10 hover:ring-[var(--color-bone)]/70",
  light:
    "bg-[var(--color-paper)] text-[var(--color-ink)] hover:bg-[var(--color-bone)] shadow-[var(--shadow-soft)]",
};

const SIZES: Record<Size, string> = {
  md: "px-5 py-3 text-[0.92rem]",
  lg: "px-7 py-4 text-[0.98rem]",
};

const base =
  "relative inline-flex items-center justify-center font-sans font-medium tracking-tight transition-all duration-300 ease-[var(--ease-out-expo)] rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-amber)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-paper)]";

export function Button({
  children,
  variant = "primary",
  size = "md",
  className,
  ...rest
}: BaseProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={cn(base, VARIANTS[variant], SIZES[size], className)} {...rest}>
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
    </button>
  );
}

interface ButtonLinkProps extends BaseProps {
  href: string;
  prefetch?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function ButtonLink({
  children,
  href,
  variant = "primary",
  size = "md",
  className,
  external,
  prefetch,
  ariaLabel,
}: ButtonLinkProps) {
  const classes = cn(base, VARIANTS[variant], SIZES[size], className);
  if (external) {
    return (
      <a className={classes} href={href} aria-label={ariaLabel} target="_blank" rel="noreferrer">
        <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
      </a>
    );
  }
  return (
    <Link className={classes} href={href} prefetch={prefetch} aria-label={ariaLabel}>
      <span className="inline-flex items-center gap-2 whitespace-nowrap">{children}</span>
    </Link>
  );
}

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" className={className} aria-hidden>
      <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
