import "server-only";
import { emailEnabled, env } from "@/lib/env";

export type SendResult = { status: "sent" | "failed" | "skipped"; detail: string | null };

/** Sends an email through Resend (https://resend.com). */
export async function sendEmail(to: string, subject: string, html: string): Promise<SendResult> {
  if (!emailEnabled) return { status: "skipped", detail: "Email not configured" };
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.resendApiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.emailFrom, to: [to], subject, html }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { status: "failed", detail: `Resend ${res.status}: ${(await res.text()).slice(0, 200)}` };
    const body = (await res.json()) as { id?: string };
    return { status: "sent", detail: body.id ?? null };
  } catch (e) {
    return { status: "failed", detail: e instanceof Error ? e.message : "Unknown error" };
  }
}
