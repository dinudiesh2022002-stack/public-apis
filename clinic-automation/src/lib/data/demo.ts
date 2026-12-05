import "server-only";
import { clinic } from "@/config/clinic";
import { STATUSES, type Inquiry, type InquiryEvent, type MessageLog } from "@/lib/types";
import { cleanSearch, type Repo, type Stats } from "./repo";

/**
 * DEMO MODE: fake sample data kept in server memory.
 * It resets whenever the server restarts. Never used when Supabase is configured.
 */
type Store = { inquiries: Inquiry[]; events: InquiryEvent[]; messages: MessageLog[] };

const g = globalThis as unknown as { __demoStore?: Store };

function hoursAgo(h: number) {
  return new Date(Date.now() - h * 3600_000).toISOString();
}

function seed(): Store {
  const people: [string, string, string | null, number, Inquiry["status"], number, Inquiry["contact_method"]][] = [
    ["Aisha Khan", "+447700900101", "aisha@example.com", 1, "new", 0.3, "whatsapp"],
    ["Callum Reid", "+447700900102", null, 2, "new", 3, "phone"],
    ["Morag Campbell", "+447700900103", "morag@example.com", 0, "contacted", 20, "email"],
    ["Daniel O'Neill", "+447700900104", "dan@example.com", 3, "confirmed", 30, "phone"],
    ["Priya Sharma", "+447700900105", "priya@example.com", 4, "confirmed", 50, "whatsapp"],
    ["Euan MacLeod", "+447700900106", null, 5, "completed", 120, "phone"],
    ["Sophie Martin", "+447700900107", "sophie@example.com", 1, "completed", 200, "email"],
    ["Liam Fraser", "+447700900108", null, 2, "cancelled", 90, "phone"],
  ];
  const inquiries: Inquiry[] = people.map(([full_name, phone, email, svc, status, ago, contact_method], i) => {
    const created = hoursAgo(ago);
    const slot = new Date(Date.now() + (i === 3 ? 20 : 70) * 3600_000);
    slot.setUTCMinutes(0, 0, 0);
    const appt = status === "confirmed" ? slot.toISOString() : null;
    const pref = new Date(Date.now() + (i + 2) * 86400_000).toISOString().slice(0, 10);
    return {
      id: `00000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
      created_at: created,
      updated_at: created,
      full_name,
      phone,
      email,
      service: clinic.services[svc],
      preferred_date: i % 3 === 0 ? null : pref,
      preferred_time: clinic.preferredTimes[i % clinic.preferredTimes.length],
      contact_method,
      is_new_patient: i % 2 === 0,
      feedback_ok: true,
      source: "website",
      status,
      appointment_at: appt,
      contacted_at: status === "new" ? null : hoursAgo(ago - 1),
      completed_at: status === "completed" ? hoursAgo(ago - 24) : null,
      followup_nudged_at: null,
      reminder_sent_at: null,
      review_requested_at: null,
    };
  });
  const events: InquiryEvent[] = inquiries.map((q) => ({
    id: crypto.randomUUID(),
    inquiry_id: q.id,
    created_at: q.created_at,
    actor_name: null,
    kind: "created",
    message: "Enquiry received from the website",
  }));
  return { inquiries, events, messages: [] };
}

function store(): Store {
  if (!g.__demoStore) g.__demoStore = seed();
  return g.__demoStore;
}

export const demoRepo: Repo = {
  async createInquiry(input) {
    const now = new Date().toISOString();
    const row: Inquiry = {
      ...input,
      id: crypto.randomUUID(),
      created_at: now,
      updated_at: now,
      status: "new",
      appointment_at: null,
      contacted_at: null,
      completed_at: null,
      followup_nudged_at: null,
      reminder_sent_at: null,
      review_requested_at: null,
    };
    store().inquiries.unshift(row);
    return row;
  },
  async countRecentFromContact(phone, minutes) {
    const since = Date.now() - minutes * 60_000;
    return store().inquiries.filter((i) => i.phone === phone && Date.parse(i.created_at) >= since).length;
  },
  async listInquiries({ status, q }) {
    const term = cleanSearch(q).toLowerCase();
    return store()
      .inquiries.filter((i) => !status || status === "all" || i.status === status)
      .filter(
        (i) =>
          !term ||
          i.full_name.toLowerCase().includes(term) ||
          i.phone.includes(term) ||
          (i.email ?? "").includes(term),
      )
      .sort((a, b) => b.created_at.localeCompare(a.created_at));
  },
  async stats() {
    const all = store().inquiries;
    const start = new Date();
    start.setHours(0, 0, 0, 0);
    const out = { total: all.length, today: all.filter((i) => Date.parse(i.created_at) >= +start).length } as Stats;
    STATUSES.forEach((s) => (out[s] = all.filter((i) => i.status === s).length));
    return out;
  },
  async getInquiry(id) {
    const s = store();
    const inquiry = s.inquiries.find((i) => i.id === id);
    if (!inquiry) return null;
    const by = <T extends { inquiry_id: string | null; created_at: string }>(arr: T[]) =>
      arr.filter((x) => x.inquiry_id === id).sort((a, b) => b.created_at.localeCompare(a.created_at));
    return { inquiry, events: by(s.events), messages: by(s.messages) };
  },
  async updateInquiry(id, patch) {
    const i = store().inquiries.find((x) => x.id === id);
    if (!i) throw new Error("Not found");
    Object.assign(i, patch, { updated_at: new Date().toISOString() });
    return i;
  },
  async addEvent(e) {
    store().events.push({ ...e, id: crypto.randomUUID(), created_at: new Date().toISOString() });
  },
  async logMessage(m) {
    store().messages.push({ ...m, id: crypto.randomUUID(), created_at: new Date().toISOString() });
  },
  async dueFollowups(before) {
    return store().inquiries.filter(
      (i) => i.status === "new" && !i.followup_nudged_at && Date.parse(i.created_at) < +before,
    );
  },
  async dueAppointmentReminders(from, to) {
    return store().inquiries.filter(
      (i) =>
        i.status === "confirmed" &&
        !i.reminder_sent_at &&
        i.appointment_at &&
        Date.parse(i.appointment_at) >= +from &&
        Date.parse(i.appointment_at) <= +to,
    );
  },
  async dueReviewRequests(before) {
    return store().inquiries.filter(
      (i) =>
        i.status === "completed" &&
        i.feedback_ok &&
        !i.review_requested_at &&
        i.completed_at &&
        Date.parse(i.completed_at) < +before,
    );
  },
  async deleteOlderThan(before) {
    const s = store();
    const keep = s.inquiries.filter((i) => Date.parse(i.created_at) >= +before);
    const removed = s.inquiries.length - keep.length;
    s.inquiries = keep;
    return removed;
  },
};
