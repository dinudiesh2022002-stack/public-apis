"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { userRepo } from "@/lib/data";
import type { InquiryPatch } from "@/lib/data/repo";
import { sendConfirmation } from "@/lib/notify";
import { clinicLocalToUtc, formatDateTime } from "@/lib/time";
import { STATUS_LABEL } from "@/lib/types";
import { fieldErrors, formToObject, inquirySchema, noteSchema, statusSchema } from "@/lib/validation";

export type ActionState = { error?: string; ok?: string };

const UUIDish = /^[0-9a-f-]{36}$/i;

export async function updateStatus(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser();
  const id = String(fd.get("id") ?? "");
  const status = statusSchema.safeParse(fd.get("status"));
  if (!UUIDish.test(id) || !status.success) return { error: "Invalid request." };

  const repo = await userRepo();
  const current = await repo.getInquiry(id);
  if (!current) return { error: "Enquiry not found." };
  const before = current.inquiry;

  const patch: InquiryPatch = { status: status.data };
  const now = new Date().toISOString();

  let appointmentChanged = false;
  if (status.data === "confirmed") {
    const local = String(fd.get("appointment_at") ?? "");
    if (!local) return { error: "Please choose the appointment date and time." };
    let iso: string;
    try {
      iso = clinicLocalToUtc(local);
    } catch {
      return { error: "Please choose a valid date and time." };
    }
    if (Date.parse(iso) < Date.now() - 60 * 60_000) return { error: "The appointment time is in the past." };
    appointmentChanged = iso !== before.appointment_at;
    patch.appointment_at = iso;
    if (appointmentChanged) patch.reminder_sent_at = null;
  }
  if (status.data !== "new" && !before.contacted_at) patch.contacted_at = now;
  if (status.data === "completed" && !before.completed_at) patch.completed_at = now;

  if (status.data === before.status && !appointmentChanged) return { ok: "No changes." };

  const updated = await repo.updateInquiry(id, patch);
  const when = status.data === "confirmed" ? ` for ${formatDateTime(updated.appointment_at)}` : "";
  await repo.addEvent({
    inquiry_id: id,
    actor_name: user.full_name,
    kind: "status",
    message: `Status set to "${STATUS_LABEL[status.data]}"${when}`,
  });

  if (status.data === "confirmed" && fd.get("notify") === "on") {
    await sendConfirmation(updated).catch((e) => console.error("Confirmation failed", e));
  }

  revalidatePath("/dashboard", "layout");
  return { ok: status.data === "confirmed" && fd.get("notify") === "on" ? "Saved — confirmation sent." : "Saved." };
}

export async function addNote(_prev: ActionState, fd: FormData): Promise<ActionState> {
  const user = await requireUser();
  const id = String(fd.get("id") ?? "");
  const note = noteSchema.safeParse(fd.get("note"));
  if (!UUIDish.test(id)) return { error: "Invalid request." };
  if (!note.success) return { error: note.error.issues[0].message };
  const repo = await userRepo();
  await repo.addEvent({ inquiry_id: id, actor_name: user.full_name, kind: "note", message: note.data });
  revalidatePath(`/dashboard/inquiries/${id}`);
  return { ok: "Note added." };
}

export type StaffCreateState = { errors: Record<string, string>; values: Record<string, string> };

/** Staff record a request that came in by phone or in person. */
export async function createStaffInquiry(_prev: StaffCreateState, fd: FormData): Promise<StaffCreateState> {
  const user = await requireUser();
  const values = formToObject(fd);
  const parsed = inquirySchema.safeParse({ ...values, consent: values.consent });
  if (!parsed.success) return { errors: fieldErrors(parsed.error), values };
  const v = parsed.data;
  const repo = await userRepo();
  const row = await repo.createInquiry({
    full_name: v.full_name,
    phone: v.phone,
    email: v.email,
    service: v.service,
    preferred_date: v.preferred_date,
    preferred_time: v.preferred_time,
    contact_method: v.contact_method,
    is_new_patient: v.is_new_patient,
    feedback_ok: v.feedback_ok,
    source: "staff",
  });
  await repo.addEvent({
    inquiry_id: row.id,
    actor_name: user.full_name,
    kind: "created",
    message: "Enquiry added by staff (phone / walk-in)",
  });
  revalidatePath("/dashboard", "layout");
  redirect(`/dashboard/inquiries/${row.id}`);
}
