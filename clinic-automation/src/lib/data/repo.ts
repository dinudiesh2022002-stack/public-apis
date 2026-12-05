import type { Inquiry, InquiryEvent, MessageLog, NewInquiry, Status } from "@/lib/types";

export type InquiryFilter = { status?: Status | "all"; q?: string };

export type InquiryPatch = Partial<
  Pick<
    Inquiry,
    | "status"
    | "appointment_at"
    | "contacted_at"
    | "completed_at"
    | "followup_nudged_at"
    | "reminder_sent_at"
    | "review_requested_at"
  >
>;

export type Stats = Record<Status, number> & { total: number; today: number };

/** Everything the app needs from the database, independent of where data lives. */
export interface Repo {
  createInquiry(input: NewInquiry): Promise<Inquiry>;
  countRecentFromContact(phone: string, minutes: number): Promise<number>;
  listInquiries(filter: InquiryFilter): Promise<Inquiry[]>;
  stats(): Promise<Stats>;
  getInquiry(
    id: string,
  ): Promise<{ inquiry: Inquiry; events: InquiryEvent[]; messages: MessageLog[] } | null>;
  updateInquiry(id: string, patch: InquiryPatch): Promise<Inquiry>;
  addEvent(e: Omit<InquiryEvent, "id" | "created_at">): Promise<void>;
  logMessage(m: Omit<MessageLog, "id" | "created_at">): Promise<void>;

  // Used by the automatic reminder timer
  dueFollowups(createdBefore: Date): Promise<Inquiry[]>;
  dueAppointmentReminders(from: Date, to: Date): Promise<Inquiry[]>;
  dueReviewRequests(completedBefore: Date): Promise<Inquiry[]>;
  deleteOlderThan(before: Date): Promise<number>;
}

/** Strip characters that have special meaning in search filters. */
export function cleanSearch(q: string | undefined): string {
  return (q ?? "").replace(/[%,_()*\\:"'.]/g, " ").trim().slice(0, 60);
}
