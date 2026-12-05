import { z } from "zod";
import { clinic } from "@/config/clinic";
import { CONTACT_METHODS, STATUSES } from "./types";

/** Normalise UK / international phone numbers to +44... style where possible. */
export function normalisePhone(raw: string): string {
  let p = raw.replace(/[\s\-().]/g, "");
  if (p.startsWith("00")) p = "+" + p.slice(2);
  if (p.startsWith("0")) p = "+44" + p.slice(1);
  return p;
}

const phone = z
  .string()
  .trim()
  .min(1, "Please enter your phone number")
  .transform(normalisePhone)
  .refine((p) => /^\+[1-9]\d{7,14}$/.test(p), "Please enter a valid phone number");

const name = z
  .string()
  .trim()
  .min(2, "Please enter your full name")
  .max(80, "Name is too long")
  .refine((n) => !/[<>{}\\/]|https?:/i.test(n), "Please use letters only");

const optionalEmail = z
  .string()
  .trim()
  .max(120)
  .transform((e) => e.toLowerCase())
  .refine((e) => e === "" || z.email().safeParse(e).success, "Please enter a valid email")
  .transform((e) => (e === "" ? null : e));

function todayInClinicTz(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: clinic.timeZone }).format(new Date());
}

const preferredDate = z
  .string()
  .trim()
  .transform((d) => (d === "" ? null : d))
  .refine((d) => d === null || /^\d{4}-\d{2}-\d{2}$/.test(d), "Please pick a valid date")
  .refine((d) => d === null || d >= todayInClinicTz(), "Please choose today or a future date")
  .refine((d) => {
    if (d === null) return true;
    const max = new Date();
    max.setDate(max.getDate() + 366);
    return d <= max.toISOString().slice(0, 10);
  }, "Please choose a date within the next year");

const checkbox = z
  .string()
  .optional()
  .transform((v) => v === "on" || v === "true");

/** Public booking form. */
export const inquirySchema = z
  .object({
    full_name: name,
    phone,
    email: optionalEmail,
    service: z.enum(clinic.services as unknown as [string, ...string[]], {
      message: "Please choose a service",
    }),
    preferred_date: preferredDate,
    preferred_time: z
      .enum(clinic.preferredTimes as unknown as [string, ...string[]])
      .nullable()
      .catch(null),
    contact_method: z.enum(CONTACT_METHODS, { message: "Please choose how we should contact you" }),
    is_new_patient: checkbox,
    feedback_ok: checkbox,
    consent: checkbox.refine((v) => v, "Please tick the box so we can contact you"),
  })
  .refine((v) => v.contact_method !== "email" || v.email !== null, {
    message: "Please enter your email, or choose another contact method",
    path: ["email"],
  });

export type InquiryInput = z.infer<typeof inquirySchema>;

export const statusSchema = z.enum(STATUSES);

export const noteSchema = z.string().trim().min(1, "Note is empty").max(1000, "Note is too long");

export const memberSchema = z.object({
  full_name: name,
  email: z.email("Please enter a valid email").transform((e) => e.toLowerCase()),
  role: z.enum(["admin", "staff"]),
  password: z.string().min(10, "Temporary password must be at least 10 characters").max(72),
});

export const passwordSchema = z
  .string()
  .min(10, "Password must be at least 10 characters")
  .max(72, "Password is too long");

/** Turns FormData into a plain object (only string values). */
export function formToObject(fd: FormData): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of fd.entries()) if (typeof v === "string" && !k.startsWith("$")) out[k] = v;
  return out;
}

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
