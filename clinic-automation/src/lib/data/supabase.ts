import "server-only";
import type { SupabaseClient } from "@supabase/supabase-js";
import { STATUSES, type Inquiry, type InquiryEvent, type MessageLog } from "@/lib/types";
import { cleanSearch, type Repo, type Stats } from "./repo";

function check<T>(res: { data: T; error: { message: string } | null }): NonNullable<T> {
  if (res.error) throw new Error(res.error.message);
  return res.data as NonNullable<T>;
}

export function supabaseRepo(db: SupabaseClient): Repo {
  return {
    async createInquiry(input) {
      const row = check(await db.from("inquiries").insert(input).select().single());
      return row as Inquiry;
    },

    async countRecentFromContact(phone, minutes) {
      const since = new Date(Date.now() - minutes * 60_000).toISOString();
      const res = await db
        .from("inquiries")
        .select("id", { count: "exact", head: true })
        .eq("phone", phone)
        .gte("created_at", since);
      if (res.error) throw new Error(res.error.message);
      return res.count ?? 0;
    },

    async listInquiries({ status, q }) {
      let query = db.from("inquiries").select("*").order("created_at", { ascending: false }).limit(300);
      if (status && status !== "all") query = query.eq("status", status);
      const term = cleanSearch(q);
      if (term) {
        const like = `%${term}%`;
        query = query.or(`full_name.ilike.${like},phone.ilike.${like},email.ilike.${like}`);
      }
      return check(await query) as Inquiry[];
    },

    async stats() {
      const startOfDay = new Date();
      startOfDay.setHours(0, 0, 0, 0);
      const count = async (f: (q: ReturnType<typeof base>) => ReturnType<typeof base>) => {
        const res = await f(base());
        if (res.error) throw new Error(res.error.message);
        return res.count ?? 0;
      };
      const base = () => db.from("inquiries").select("id", { count: "exact", head: true });
      const [counts, total, today] = await Promise.all([
        Promise.all(STATUSES.map((s) => count((q) => q.eq("status", s)))),
        count((q) => q),
        count((q) => q.gte("created_at", startOfDay.toISOString())),
      ]);
      const out = { total, today } as Stats;
      STATUSES.forEach((s, i) => (out[s] = counts[i]));
      return out;
    },

    async getInquiry(id) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) return null;
      const inq = await db.from("inquiries").select("*").eq("id", id).maybeSingle();
      if (inq.error) throw new Error(inq.error.message);
      if (!inq.data) return null;
      const [events, messages] = await Promise.all([
        db.from("inquiry_events").select("*").eq("inquiry_id", id).order("created_at", { ascending: false }),
        db.from("message_log").select("*").eq("inquiry_id", id).order("created_at", { ascending: false }),
      ]);
      return {
        inquiry: inq.data as Inquiry,
        events: check(events) as InquiryEvent[],
        messages: check(messages) as MessageLog[],
      };
    },

    async updateInquiry(id, patch) {
      return check(await db.from("inquiries").update(patch).eq("id", id).select().single()) as Inquiry;
    },

    async addEvent(e) {
      check(await db.from("inquiry_events").insert(e));
    },

    async logMessage(m) {
      check(await db.from("message_log").insert(m));
    },

    async dueFollowups(createdBefore) {
      return check(
        await db
          .from("inquiries")
          .select("*")
          .eq("status", "new")
          .is("followup_nudged_at", null)
          .lt("created_at", createdBefore.toISOString()),
      ) as Inquiry[];
    },

    async dueAppointmentReminders(from, to) {
      return check(
        await db
          .from("inquiries")
          .select("*")
          .eq("status", "confirmed")
          .is("reminder_sent_at", null)
          .gte("appointment_at", from.toISOString())
          .lte("appointment_at", to.toISOString()),
      ) as Inquiry[];
    },

    async dueReviewRequests(completedBefore) {
      return check(
        await db
          .from("inquiries")
          .select("*")
          .eq("status", "completed")
          .eq("feedback_ok", true)
          .is("review_requested_at", null)
          .lt("completed_at", completedBefore.toISOString()),
      ) as Inquiry[];
    },

    async deleteOlderThan(before) {
      const res = await db.from("inquiries").delete().lt("created_at", before.toISOString()).select("id");
      return (check(res) as { id: string }[]).length;
    },
  };
}
