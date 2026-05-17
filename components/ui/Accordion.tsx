"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";

interface AccordionItemProps {
  question: string;
  answer: string;
  defaultOpen?: boolean;
  number?: string;
}

export function AccordionItem({ question, answer, defaultOpen, number }: AccordionItemProps) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="border-b hairline">
      <button
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group w-full text-left py-7 flex items-start gap-6 transition-colors"
      >
        {number && (
          <span className="font-sans text-[0.7rem] tracking-[0.18em] uppercase text-[var(--color-amber)] mt-1.5 tabular w-8 shrink-0">
            {number}
          </span>
        )}
        <span className="flex-1 font-display text-2xl md:text-[1.7rem] leading-tight tracking-tight text-[var(--color-ink)]">
          {question}
        </span>
        <span
          aria-hidden
          className={cn(
            "relative w-5 h-5 mt-2.5 shrink-0 transition-transform duration-500 ease-[var(--ease-out-expo)]",
            open ? "rotate-45" : "rotate-0"
          )}
        >
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-[var(--color-ink)]" />
          <span className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-px bg-[var(--color-ink)]" />
        </span>
      </button>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-500 ease-[var(--ease-out-expo)]",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        )}
      >
        <div className="overflow-hidden">
          <div className={cn("pb-8", number && "pl-14")}>
            <p className="text-[var(--color-ink)]/70 leading-[1.65] max-w-2xl text-[0.98rem]">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Accordion({ children }: { children: React.ReactNode }) {
  return <div className="border-t hairline">{children}</div>;
}
