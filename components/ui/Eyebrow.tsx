import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface EyebrowProps {
  children: ReactNode;
  tone?: "default" | "light" | "iris";
  noRule?: boolean;
  className?: string;
}

export function Eyebrow({ children, tone = "default", noRule, className }: EyebrowProps) {
  const toneClass = {
    default: "text-[var(--color-amber)]",
    light: "text-[var(--color-amber-soft)]",
    iris: "text-[var(--color-iris)]",
  }[tone];
  return (
    <span className={cn("rule-eyebrow", noRule && "no-rule", toneClass, className)}>
      {children}
    </span>
  );
}
