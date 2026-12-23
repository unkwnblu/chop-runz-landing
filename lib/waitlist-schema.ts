import { z } from "zod";
import { VEHICLES } from "./roles";

/** Accepts 0803 123 4567, 803 123 4567, 234803... and +234 803...; returns +234803... or null. */
export function toNigerianE164(input: string): string | null {
  const digits = input.replace(/[\s().-]/g, "");
  const match = /^(?:\+?234)?0?([789][01]\d{8})$/.exec(digits);
  return match ? `+234${match[1]}` : null;
}

const text = (missing: string, max: number) =>
  z
    .string({ error: missing })
    .trim()
    .min(1, missing)
    .max(max, `Keep this under ${max} characters.`);

const shared = {
  firstName: text("Enter your first name.", 60),
  email: z
    .string({ error: "Enter your email address." })
    .trim()
    .toLowerCase()
    .min(1, "Enter your email address.")
    .max(254, "That email address is too long.")
    .pipe(z.email("Check your email address. It should look like name@example.com.")),
  phone: z
    .string()
    .trim()
    .refine((v) => v === "" || toNigerianE164(v) !== null, {
      error: "Enter a Nigerian mobile number, like 0803 123 4567, or leave this blank.",
    })
    .transform((v) => toNigerianE164(v)),
  area: text("Enter your area or city.", 80),
  consent: z.literal(true, {
    error: "Tick this box so we can tell you when we launch.",
  }),
};

/** One schema, used in the browser before sending and again on the server. */
export const waitlistSchema = z.discriminatedUnion(
  "role",
  [
    z.object({ role: z.literal("customer"), ...shared }),
    z.object({
      role: z.literal("vendor"),
      ...shared,
      businessName: text("Enter your business name.", 120),
    }),
    z.object({
      role: z.literal("rider"),
      ...shared,
      vehicle: z.enum(VEHICLES, { error: "Choose what you will ride or drive." }),
    }),
  ],
  { error: "Choose how you want to join." },
);

export type WaitlistEntry = z.infer<typeof waitlistSchema>;
export type FieldErrors = Partial<Record<string, string>>;

export function fieldErrors(error: z.ZodError): FieldErrors {
  const out: FieldErrors = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "role");
    out[key] ??= issue.message;
  }
  return out;
}
