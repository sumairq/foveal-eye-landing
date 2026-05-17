import { cn } from "@/lib/cn";

interface IrisMarkProps {
  size?: number;
  className?: string;
  tone?: "ink" | "amber" | "paper";
  spin?: boolean;
}

/**
 * Stylized aperture / iris mark used for the logo and decorative moments.
 * Eight petals arranged radially — evokes both a camera iris and an eye iris.
 */
export function IrisMark({ size = 28, className, tone = "ink", spin = false }: IrisMarkProps) {
  const color = {
    ink: "var(--color-ink)",
    amber: "var(--color-amber)",
    paper: "var(--color-paper)",
  }[tone];

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      aria-hidden
      className={cn(spin && "transition-transform duration-1000 hover:rotate-45", className)}
    >
      <g stroke={color} strokeWidth="1.5" fill="none">
        <circle cx="32" cy="32" r="30" />
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = (i / 8) * Math.PI * 2;
          const x = 32 + Math.cos(angle) * 12;
          const y = 32 + Math.sin(angle) * 12;
          return (
            <line
              key={i}
              x1="32"
              y1="32"
              x2={x.toFixed(2)}
              y2={y.toFixed(2)}
              strokeLinecap="round"
            />
          );
        })}
        <circle cx="32" cy="32" r="9" />
        <circle cx="32" cy="32" r="3" fill={color} />
      </g>
    </svg>
  );
}
