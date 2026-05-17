"use client";

import { useActionState } from "react";
import { submitContact, type FormState } from "@/app/actions/forms";
import { ArrowRight } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const INITIAL: FormState = { status: "idle" };

const REASONS = [
  { value: "consultation", label: "New consultation" },
  { value: "second-opinion", label: "Second opinion" },
  { value: "follow-up", label: "Follow-up appointment" },
  { value: "general", label: "General inquiry" },
];

export function ContactForm() {
  const [state, formAction, pending] = useActionState(submitContact, INITIAL);

  if (state.status === "success") {
    return (
      <div className="bg-[var(--color-cream)] rounded-2xl p-10 text-center">
        <div className="font-display text-[3.5rem] italic-display text-[var(--color-amber)] leading-none">✓</div>
        <h3 className="font-display text-3xl mt-4 text-[var(--color-ink)]">Message received.</h3>
        <p className="mt-4 text-[var(--color-ink)]/72 leading-[1.7] max-w-md mx-auto">
          {state.message}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} className="space-y-6">
      {/* Honeypot */}
      <div className="absolute -left-[9999px] w-px h-px" aria-hidden>
        <label>
          Leave this field blank
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Field label="Your name" name="name" required errors={getErr(state, "name")} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Field label="Email" name="email" type="email" required errors={getErr(state, "email")} />
        <Field label="Phone" name="phone" type="tel" required errors={getErr(state, "phone")} />
      </div>

      <FieldWrap label="Reason for visit" errors={getErr(state, "reason")}>
        <div className="grid grid-cols-2 gap-2 mt-2">
          {REASONS.map((r) => (
            <label
              key={r.value}
              className="relative cursor-pointer group"
            >
              <input
                type="radio"
                name="reason"
                value={r.value}
                defaultChecked={r.value === "consultation"}
                className="peer sr-only"
              />
              <span className="block px-4 py-3 rounded-full text-[0.86rem] tracking-tight bg-transparent border hairline text-[var(--color-ink)] peer-checked:bg-[var(--color-ink)] peer-checked:text-[var(--color-paper)] peer-checked:border-[var(--color-ink)] transition-colors text-center">
                {r.label}
              </span>
            </label>
          ))}
        </div>
      </FieldWrap>

      <FieldWrap label="Anything we should know? (optional)" errors={getErr(state, "message")}>
        <textarea
          name="message"
          rows={4}
          className="mt-2 w-full bg-transparent border hairline rounded-xl px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/35 focus:outline-none focus:border-[var(--color-ink)] transition-colors resize-none"
          placeholder="Symptoms, prior care, preferred times…"
        />
      </FieldWrap>

      {state.status === "error" && (
        <p className="text-[var(--color-amber)] text-[0.92rem]">{state.message}</p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex items-center justify-center px-8 py-4 rounded-full bg-[var(--color-ink)] text-[var(--color-paper)] hover:bg-[var(--color-deep)] disabled:opacity-50 transition-all"
      >
        <span className="inline-flex items-center gap-2">
          {pending ? "Sending…" : "Send request"}
          {!pending && <ArrowRight />}
        </span>
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
  errors,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  errors?: string[];
}) {
  return (
    <FieldWrap label={label} required={required} errors={errors}>
      <input
        type={type}
        name={name}
        required={required}
        className={cn(
          "mt-2 w-full bg-transparent border hairline rounded-xl px-4 py-3 text-[var(--color-ink)] placeholder:text-[var(--color-ink)]/35 focus:outline-none focus:border-[var(--color-ink)] transition-colors",
          errors && "border-[var(--color-amber)]"
        )}
      />
    </FieldWrap>
  );
}

function FieldWrap({
  label,
  required,
  errors,
  children,
}: {
  label: string;
  required?: boolean;
  errors?: string[];
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-[0.66rem] tracking-[0.22em] uppercase text-[var(--color-ink)]/60">
        {label}{required && <span className="text-[var(--color-amber)]"> ·</span>}
      </span>
      {children}
      {errors && errors.length > 0 && (
        <span className="block mt-1.5 text-[var(--color-amber)] text-[0.82rem]">{errors[0]}</span>
      )}
    </label>
  );
}

function getErr(state: FormState, name: string): string[] | undefined {
  if (state.status === "error" && state.fieldErrors) {
    return state.fieldErrors[name];
  }
  return undefined;
}
