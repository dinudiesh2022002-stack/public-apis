import { timingSafeEqual } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import { systemRepo } from "@/lib/data";
import { appMode, env } from "@/lib/env";
import { sendAppointmentReminder, sendFollowupDigest, sendReviewRequest } from "@/lib/notify";

export const dynamic = "force-dynamic";
export const maxDuration = 60;

function authorised(req: NextRequest): boolean {
  if (!env.cronSecret) return appMode === "demo" && process.env.NODE_ENV !== "production";
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${env.cronSecret}`);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

/**
 * The automatic timer. Vercel calls this on the schedule in vercel.json.
 * 1. Staff reminder for enquiries nobody has contacted yet
 * 2. Patient reminder before confirmed appointments
 * 3. Review request after completed visits (only if the patient agreed)
 * 4. Delete old enquiries (data retention, UK GDPR)
 */
export async function GET(req: NextRequest) {
  if (!authorised(req)) return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  if (appMode === "unconfigured") return NextResponse.json({ error: "Not configured" }, { status: 503 });

  const repo = systemRepo();
  const now = Date.now();
  const stamp = new Date().toISOString();
  const result = { followups: 0, reminders: 0, reviews: 0, deleted: 0 };

  const overdue = await repo.dueFollowups(new Date(now - env.followupAfterHours * 3600_000));
  if (overdue.length) {
    await sendFollowupDigest(overdue);
    for (const i of overdue) await repo.updateInquiry(i.id, { followup_nudged_at: stamp });
    result.followups = overdue.length;
  }

  const upcoming = await repo.dueAppointmentReminders(new Date(now), new Date(now + env.reminderWindowHours * 3600_000));
  for (const i of upcoming) {
    await sendAppointmentReminder(i);
    await repo.updateInquiry(i.id, { reminder_sent_at: stamp });
    await repo.addEvent({ inquiry_id: i.id, actor_name: null, kind: "message", message: "Automatic appointment reminder sent" });
    result.reminders++;
  }

  if (env.googleReviewUrl) {
    const done = await repo.dueReviewRequests(new Date(now - env.reviewAfterHours * 3600_000));
    for (const i of done) {
      await sendReviewRequest(i);
      await repo.updateInquiry(i.id, { review_requested_at: stamp });
      await repo.addEvent({ inquiry_id: i.id, actor_name: null, kind: "message", message: "Review request sent" });
      result.reviews++;
    }
  }

  if (env.retentionDays > 0) {
    result.deleted = await repo.deleteOlderThan(new Date(now - env.retentionDays * 86400_000));
  }

  return NextResponse.json({ ok: true, ...result });
}
