import "server-only";
import { env, whatsappEnabled } from "@/lib/env";
import type { SendResult } from "./email";

/**
 * Sends an APPROVED WhatsApp template message via the official
 * WhatsApp Business Cloud API (Meta). Templates must be created and approved
 * in Meta's WhatsApp Manager first — see docs/WHATSAPP-SETUP.md.
 */
export async function sendWhatsAppTemplate(
  toE164: string,
  template: string,
  params: string[],
): Promise<SendResult> {
  if (!whatsappEnabled) return { status: "skipped", detail: "WhatsApp not configured" };
  const to = toE164.replace(/^\+/, "");
  try {
    const res = await fetch(`https://graph.facebook.com/v21.0/${env.whatsappPhoneNumberId}/messages`, {
      method: "POST",
      headers: { Authorization: `Bearer ${env.whatsappToken}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        messaging_product: "whatsapp",
        to,
        type: "template",
        template: {
          name: template,
          language: { code: env.whatsappTemplateLang },
          components: [
            { type: "body", parameters: params.map((text) => ({ type: "text", text: text.slice(0, 200) })) },
          ],
        },
      }),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return { status: "failed", detail: `WhatsApp ${res.status}: ${(await res.text()).slice(0, 200)}` };
    const body = (await res.json()) as { messages?: { id: string }[] };
    return { status: "sent", detail: body.messages?.[0]?.id ?? null };
  } catch (e) {
    return { status: "failed", detail: e instanceof Error ? e.message : "Unknown error" };
  }
}
