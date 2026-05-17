import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface BadgeProps {
  children: ReactNode;
  tone?: "default" | "iris" | "amber" | "solid";
  className?: string;
}

export function Badge({ children, tone = "default", className }: BadgeProps) {
  const tones: Record<NonNullable<BadgeProps["tone"]>, string> = {
    default:
      "border border-[color:var(--color-rule-soft)] text-[var(--color-ink)] bg-transparent",
    iris:
      "border border-[color:var(--color-iris)]/30 text-[var(--color-iris)] bg-transparent",
    amber:
      "border border-[color:var(--color-amber)]/40 text-[var(--color-amber)] bg-transparent",
    solid:
      "bg-[var(--color-bone)] text-[var(--color-deep)] shadow-[var(--shadow-soft)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[0.66rem] tracking-[0.18em] uppercase font-sans",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
