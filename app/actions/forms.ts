"use server";

import { z } from "zod";

const ContactSchema = z.object({
  name: z.string().min(2, "Please share your name.").max(120),
  email: z.string().email("That email looks off — please re-check."),
  phone: z.string().min(7, "A reachable phone helps us schedule.").max(40),
  reason: z.enum([
    "consultation",
    "second-opinion",
    "follow-up",
    "general",
  ]),
  message: z.string().max(2000).optional(),
  honeypot: z.string().max(0).optional(), // bots fill this
});

export type FormState =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Record<string, string[]> };

export async function submitContact(
  _prev: FormState,
  formData: FormData
): Promise<FormState> {
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    reason: formData.get("reason"),
    message: formData.get("message") || undefined,
    honeypot: formData.get("website") || "",
  };

  const parsed = ContactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      status: "error",
      message: "Please review the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  if (parsed.data.honeypot) {
    return { status: "success", message: "Thank you — we'll be in touch shortly." };
  }

  // TODO: wire to email provider (Resend, Postmark, etc.).
  console.log("[contact form]", parsed.data);

  return {
    status: "success",
    message:
      "Thank you. The front desk will reach out within one business day to confirm a time.",
  };
}
