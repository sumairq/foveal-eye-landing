import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  children: ReactNode;
  tone?: "default" | "light";
  size?: "md" | "lg";
  as?: "h1" | "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  children,
  tone = "default",
  size = "md",
  as: Tag = "h2",
  className,
}: SectionHeadingProps) {
  const toneClass =
    tone === "light"
      ? "text-[var(--color-bone)]"
      : "text-[var(--color-ink)]";
  const sizeClass = size === "lg" ? "display-lg" : "display-md";
  return <Tag className={cn(sizeClass, toneClass, className)}>{children}</Tag>;
}
