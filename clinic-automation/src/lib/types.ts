export const STATUSES = ["new", "contacted", "confirmed", "completed", "cancelled"] as const;
export type Status = (typeof STATUSES)[number];

export const STATUS_LABEL: Record<Status, string> = {
  new: "New",
  contacted: "Contacted",
  confirmed: "Appointment Confirmed",
  completed: "Completed",
  cancelled: "Cancelled",
};

export const CONTACT_METHODS = ["phone", "email", "whatsapp"] as const;
export type ContactMethod = (typeof CONTACT_METHODS)[number];

export const CONTACT_LABEL: Record<ContactMethod, string> = {
  phone: "Phone call",
  email: "Email",
  whatsapp: "WhatsApp",
};

export type Role = "admin" | "staff";

export type Inquiry = {
  id: string;
  created_at: string;
  full_name: string;
  phone: string;
  email: string | null;
  service: string;
  preferred_date: string | null; // YYYY-MM-DD
  preferred_time: string | null;
  contact_method: ContactMethod;
  is_new_patient: boolean;
  feedback_ok: boolean;
  source: "website" | "staff";
  status: Status;
  appointment_at: string | null;
  contacted_at: string | null;
  completed_at: string | null;
  followup_nudged_at: string | null;
  reminder_sent_at: string | null;
  review_requested_at: string | null;
  updated_at: string;
};

export type InquiryEvent = {
  id: string;
  inquiry_id: string;
  created_at: string;
  actor_name: string | null;
  kind: "created" | "status" | "note" | "message";
  message: string;
};

export type MessageLog = {
  id: string;
  inquiry_id: string | null;
  created_at: string;
  channel: "email" | "whatsapp";
  recipient: string;
  purpose: string;
  status: "sent" | "failed" | "skipped";
  detail: string | null;
};

export type Member = {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  active: boolean;
  created_at: string;
};

export type CurrentUser = { id: string; email: string; full_name: string; role: Role };

export type NewInquiry = Omit<
  Inquiry,
  | "id"
  | "created_at"
  | "updated_at"
  | "status"
  | "appointment_at"
  | "contacted_at"
  | "completed_at"
  | "followup_nudged_at"
  | "reminder_sent_at"
  | "review_requested_at"
>;
