"use server";

import { systemRepo } from "@/lib/data";
import { appMode } from "@/lib/env";
import { notifyNewInquiry } from "@/lib/notify";
import { fieldErrors, formToObject, inquirySchema } from "@/lib/validation";

export type BookingState = {
  ok: boolean;
  errors: Record<string, string>;
  values: Record<string, string>;
  firstName?: string;
};

const MIN_FILL_MS = 2500; // humans take longer than this to fill the form

export async function submitInquiry(_prev: BookingState, formData: FormData): Promise<BookingState> {
  const values = formToObject(formData);

  // Spam protection 1: hidden "trap" field that only bots fill in.
  if (values.company_website) return { ok: true, errors: {}, values: {}, firstName: "there" };
  // Spam protection 2: form submitted impossibly fast.
  const started = Number(values.started_at);
  if (!started || Date.now() - started < MIN_FILL_MS) {
    return { ok: false, errors: { form: "Please take a moment to check your details and try again." }, values };
  }

  if (appMode === "unconfigured") {
    return { ok: false, errors: { form: "Bookings are not available yet. Please call us instead." }, values };
  }

  const parsed = inquirySchema.safeParse(values);
  if (!parsed.success) return { ok: false, errors: fieldErrors(parsed.error), values };
  const v = parsed.data;

  try {
    const repo = systemRepo();
    // Spam protection 3: max 3 requests per phone number per 10 minutes.
    if ((await repo.countRecentFromContact(v.phone, 10)) >= 3) {
      return {
        ok: false,
        errors: { form: "We've already received your request. We'll be in touch soon!" },
        values,
      };
    }

    const inquiry = await repo.createInquiry({
      full_name: v.full_name,
      phone: v.phone,
      email: v.email,
      service: v.service,
      preferred_date: v.preferred_date,
      preferred_time: v.preferred_time,
      contact_method: v.contact_method,
      is_new_patient: v.is_new_patient,
      feedback_ok: v.feedback_ok,
      source: "website",
    });
    await repo.addEvent({
      inquiry_id: inquiry.id,
      actor_name: null,
      kind: "created",
      message: "Enquiry received from the website",
    });

    // Notifications never block or break the booking itself.
    await notifyNewInquiry(inquiry).catch((e) => console.error("Notification error", e));

    return { ok: true, errors: {}, values: {}, firstName: v.full_name.split(" ")[0] };
  } catch (e) {
    console.error("Booking failed", e);
    return {
      ok: false,
      errors: { form: "Sorry, something went wrong on our side. Please try again or call us." },
      values,
    };
  }
}
