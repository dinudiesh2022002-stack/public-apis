import "server-only";
import { clinic } from "@/config/clinic";
import { systemRepo } from "@/lib/data";
import { env } from "@/lib/env";
import { formatDate, formatDateTime } from "@/lib/time";
import type { Inquiry, MessageLog } from "@/lib/types";
import { sendEmail, type SendResult } from "./email";
import { sendWhatsAppTemplate } from "./whatsapp";

function esc(s: string): string {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

function firstName(full: string) {
  return full.split(" ")[0];
}

function layout(title: string, body: string) {
  return `<div style="font-family:Arial,sans-serif;max-width:560px;margin:auto;color:#0f2a3a">
  <div style="padding:20px 24px;background:#0f3b4c;color:#fff;border-radius:12px 12px 0 0">
    <strong style="font-size:18px">${esc(clinic.name)}</strong></div>
  <div style="padding:24px;border:1px solid #e3ebee;border-top:0;border-radius:0 0 12px 12px">
    <h2 style="margin-top:0;font-size:20px">${esc(title)}</h2>${body}
    <p style="color:#5b7380;font-size:13px;margin-top:28px">${esc(clinic.name)} · ${esc(clinic.address)} · ${esc(clinic.phoneDisplay)}</p>
  </div></div>`;
}

async function record(inq: Inquiry | null, channel: MessageLog["channel"], recipient: string, purpose: string, r: SendResult) {
  try {
    await systemRepo().logMessage({
      inquiry_id: inq?.id ?? null,
      channel,
      recipient,
      purpose,
      status: r.status,
      detail: r.detail,
    });
  } catch (e) {
    console.error("Could not record message log", e);
  }
}

/** Send to the patient by every channel they can be reached on. */
async function toPatient(
  inq: Inquiry,
  purpose: string,
  email: { subject: string; title: string; body: string },
  whatsapp: { template: string; params: string[] },
) {
  const jobs: Promise<void>[] = [];
  if (inq.email) {
    jobs.push(
      sendEmail(inq.email, email.subject, layout(email.title, email.body)).then((r) =>
        record(inq, "email", inq.email!, purpose, r),
      ),
    );
  }
  if (inq.contact_method === "whatsapp") {
    jobs.push(
      sendWhatsAppTemplate(inq.phone, whatsapp.template, whatsapp.params).then((r) =>
        record(inq, "whatsapp", inq.phone, purpose, r),
      ),
    );
  }
  if (jobs.length === 0) {
    await record(inq, "email", "—", purpose, { status: "skipped", detail: "Patient has no email or WhatsApp" });
  }
  await Promise.all(jobs);
}

/** 1) New enquiry: alert staff + thank the patient. */
export async function notifyNewInquiry(inq: Inquiry) {
  const link = `${env.siteUrl}/dashboard/inquiries/${inq.id}`;
  const staffJobs: Promise<void>[] = [];

  const staffHtml = layout(
    "New appointment enquiry",
    `<p><strong>${esc(inq.full_name)}</strong> would like <strong>${esc(inq.service)}</strong>.</p>
     <p>Preferred: ${esc(formatDate(inq.preferred_date))}${inq.preferred_time ? ", " + esc(inq.preferred_time) : ""}<br>
     Contact by: ${esc(inq.contact_method)} · ${esc(inq.phone)}</p>
     <p><a href="${link}" style="display:inline-block;background:#0f3b4c;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Open in dashboard</a></p>`,
  );
  if (env.staffNotifyEmails.length === 0) {
    staffJobs.push(record(inq, "email", "staff", "staff_alert", { status: "skipped", detail: "STAFF_NOTIFY_EMAILS not set" }));
  }
  for (const to of env.staffNotifyEmails) {
    staffJobs.push(
      sendEmail(to, `New enquiry: ${inq.full_name} — ${inq.service}`, staffHtml).then((r) =>
        record(inq, "email", to, "staff_alert", r),
      ),
    );
  }
  if (env.staffWhatsappNumber) {
    staffJobs.push(
      sendWhatsAppTemplate(env.staffWhatsappNumber, "staff_new_inquiry", [inq.full_name, inq.service, link]).then((r) =>
        record(inq, "whatsapp", env.staffWhatsappNumber, "staff_alert", r),
      ),
    );
  }

  await Promise.all([
    ...staffJobs,
    toPatient(
      inq,
      "acknowledgement",
      {
        subject: `We've received your request — ${clinic.name}`,
        title: `Thank you, ${firstName(inq.full_name)}!`,
        body: `<p>We've received your request for <strong>${esc(inq.service)}</strong>.</p>
               <p>${esc(clinic.responsePromise)} during opening hours to arrange a time that suits you.</p>
               <p>Need us sooner? Call <a href="tel:${clinic.phoneLink}">${esc(clinic.phoneDisplay)}</a>.</p>`,
      },
      { template: "inquiry_received", params: [firstName(inq.full_name), clinic.name] },
    ),
  ]);
}

/** 2) Staff confirmed a date/time. */
export async function sendConfirmation(inq: Inquiry) {
  const when = formatDateTime(inq.appointment_at);
  await toPatient(
    inq,
    "confirmation",
    {
      subject: `Your appointment is confirmed — ${when}`,
      title: "Your appointment is confirmed",
      body: `<p>Hi ${esc(firstName(inq.full_name))}, your <strong>${esc(inq.service)}</strong> appointment is booked for:</p>
             <p style="font-size:18px"><strong>${esc(when)}</strong></p>
             <p>${esc(clinic.address)}</p>
             <p>To change or cancel, please call <a href="tel:${clinic.phoneLink}">${esc(clinic.phoneDisplay)}</a>.</p>`,
    },
    { template: "appointment_confirmed", params: [firstName(inq.full_name), when, clinic.name] },
  );
}

/** 3) Automatic reminder before the appointment. */
export async function sendAppointmentReminder(inq: Inquiry) {
  const when = formatDateTime(inq.appointment_at);
  await toPatient(
    inq,
    "reminder",
    {
      subject: `Reminder: your appointment on ${when}`,
      title: "See you soon!",
      body: `<p>Hi ${esc(firstName(inq.full_name))}, this is a friendly reminder of your appointment:</p>
             <p style="font-size:18px"><strong>${esc(when)}</strong></p>
             <p>${esc(clinic.address)}</p>
             <p>Can't make it? Please call <a href="tel:${clinic.phoneLink}">${esc(clinic.phoneDisplay)}</a> so we can offer the slot to someone else.</p>`,
    },
    { template: "appointment_reminder", params: [firstName(inq.full_name), when, clinic.name] },
  );
}

/** 4) After the visit: ask for a Google review (sent to every eligible patient — never filtered). */
export async function sendReviewRequest(inq: Inquiry) {
  const url = env.googleReviewUrl;
  await toPatient(
    inq,
    "review_request",
    {
      subject: `Thank you for visiting ${clinic.name}`,
      title: "How was your visit?",
      body: `<p>Hi ${esc(firstName(inq.full_name))}, thank you for choosing us.</p>
             <p>If you have a minute, we'd really appreciate an honest review — it helps other patients find us.</p>
             <p><a href="${esc(url)}" style="display:inline-block;background:#0f3b4c;color:#fff;padding:10px 16px;border-radius:8px;text-decoration:none">Leave a Google review</a></p>`,
    },
    { template: "review_request", params: [firstName(inq.full_name), clinic.name, url] },
  );
}

/** 5) Staff reminder: enquiries nobody has contacted yet. */
export async function sendFollowupDigest(list: Inquiry[]) {
  if (list.length === 0) return;
  const rows = list
    .map(
      (i) =>
        `<li><a href="${env.siteUrl}/dashboard/inquiries/${i.id}">${esc(i.full_name)}</a> — ${esc(i.service)} (received ${esc(formatDateTime(i.created_at))})</li>`,
    )
    .join("");
  const html = layout(
    `${list.length} enquir${list.length === 1 ? "y is" : "ies are"} waiting for a call back`,
    `<p>These patients haven't been contacted yet:</p><ul>${rows}</ul>`,
  );
  for (const to of env.staffNotifyEmails) {
    const r = await sendEmail(to, `Reminder: ${list.length} enquiries waiting`, html);
    await record(null, "email", to, "staff_followup", r);
  }
}
