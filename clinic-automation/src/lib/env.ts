import "server-only";

/**
 * Reads settings from environment variables (never from code).
 * Secret values are only ever read on the server.
 */
export const env = {
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL ?? "",
  supabasePublishableKey: process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "",
  supabaseSecretKey: process.env.SUPABASE_SECRET_KEY ?? "",

  demoMode: process.env.DEMO_MODE === "true",
  demoPassword: process.env.DEMO_PASSWORD ?? "",

  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  cronSecret: process.env.CRON_SECRET ?? "",

  resendApiKey: process.env.RESEND_API_KEY ?? "",
  emailFrom: process.env.EMAIL_FROM ?? "",
  staffNotifyEmails: (process.env.STAFF_NOTIFY_EMAILS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),

  whatsappToken: process.env.WHATSAPP_ACCESS_TOKEN ?? "",
  whatsappPhoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID ?? "",
  whatsappTemplateLang: process.env.WHATSAPP_TEMPLATE_LANG ?? "en_GB",
  staffWhatsappNumber: process.env.STAFF_WHATSAPP_NUMBER ?? "",

  googleReviewUrl: process.env.GOOGLE_REVIEW_URL ?? "",
  followupAfterHours: Number(process.env.FOLLOWUP_AFTER_HOURS ?? 2),
  reminderWindowHours: Number(process.env.REMINDER_WINDOW_HOURS ?? 36),
  reviewAfterHours: Number(process.env.REVIEW_AFTER_HOURS ?? 2),
  retentionDays: Number(process.env.RETENTION_DAYS ?? 365),
};

export const supabaseConfigured = Boolean(
  env.supabaseUrl && env.supabasePublishableKey && env.supabaseSecretKey,
);

/** "supabase" = real database. "demo" = sample data in memory. "unconfigured" = setup needed. */
export const appMode: "supabase" | "demo" | "unconfigured" = supabaseConfigured
  ? "supabase"
  : env.demoMode
    ? "demo"
    : "unconfigured";

export const emailEnabled = Boolean(env.resendApiKey && env.emailFrom);
export const whatsappEnabled = Boolean(env.whatsappToken && env.whatsappPhoneNumberId);
