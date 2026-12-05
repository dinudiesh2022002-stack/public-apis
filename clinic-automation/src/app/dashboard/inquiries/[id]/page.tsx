import Link from "next/link";
import { notFound } from "next/navigation";
import { NoteForm, StatusUpdater } from "@/components/InquiryActions";
import { StatusBadge } from "@/components/ui";
import { userRepo } from "@/lib/data";
import { whatsappEnabled } from "@/lib/env";
import { formatDate, formatDateTime, timeAgo, utcToClinicLocalInput } from "@/lib/time";
import { CONTACT_LABEL } from "@/lib/types";

export const metadata = { title: "Enquiry" };

export default async function InquiryPage({ params }: PageProps<"/dashboard/inquiries/[id]">) {
  const { id } = await params;
  const data = await (await userRepo()).getInquiry(id);
  if (!data) notFound();
  const { inquiry: i, events, messages } = data;

  const canNotify = Boolean(i.email) || (i.contact_method === "whatsapp" && whatsappEnabled);
  const waNumber = i.phone.replace(/^\+/, "");

  const details: [string, string][] = [
    ["Treatment", i.service],
    ["Preferred date", formatDate(i.preferred_date)],
    ["Preferred time", i.preferred_time ?? "Any time"],
    ["Contact by", CONTACT_LABEL[i.contact_method]],
    ["Phone", i.phone],
    ["Email", i.email ?? "—"],
    ["Patient", i.is_new_patient ? "New patient" : "Existing patient"],
    ["Feedback message", i.feedback_ok ? "Allowed" : "Not allowed"],
    ["Source", i.source === "website" ? "Website form" : "Added by staff"],
    ["Received", formatDateTime(i.created_at)],
  ];

  return (
    <div>
      <Link href="/dashboard" className="text-sm font-medium text-muted hover:text-ink">← All enquiries</Link>

      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold tracking-tight">{i.full_name}</h1>
            <StatusBadge status={i.status} />
          </div>
          <p className="mt-1 text-sm text-muted">
            {i.service} · received {timeAgo(i.created_at)}
            {i.status === "confirmed" && i.appointment_at && (
              <> · <span className="font-medium text-emerald-700">booked {formatDateTime(i.appointment_at)}</span></>
            )}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`tel:${i.phone}`} className="btn-primary">Call</a>
          <a href={`https://wa.me/${waNumber}`} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp</a>
          {i.email && <a href={`mailto:${i.email}`} className="btn-ghost">Email</a>}
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <h2 className="font-semibold">Details</h2>
            <dl className="mt-4 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {details.map(([k, v]) => (
                <div key={k}>
                  <dt className="text-xs uppercase tracking-wide text-muted">{k}</dt>
                  <dd className="mt-0.5 break-words text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-semibold">Activity</h2>
            <div className="mt-4">
              <NoteForm id={i.id} />
            </div>
            <ol className="mt-6 space-y-4 border-l border-line pl-5">
              {events.map((e) => (
                <li key={e.id} className="relative">
                  <span
                    className={`absolute -left-[25px] top-1.5 size-2.5 rounded-full ring-4 ring-white ${
                      e.kind === "note" ? "bg-amber-400" : e.kind === "status" ? "bg-mint" : "bg-slate-300"
                    }`}
                  />
                  <p className="whitespace-pre-wrap text-sm">{e.message}</p>
                  <p className="mt-0.5 text-xs text-muted">
                    {e.actor_name ?? "System"} · {formatDateTime(e.created_at)}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>

        <div className="space-y-6">
          <section className="card p-5 sm:p-6">
            <h2 className="mb-4 font-semibold">Update status</h2>
            <StatusUpdater
              id={i.id}
              status={i.status}
              appointmentLocal={i.appointment_at ? utcToClinicLocalInput(i.appointment_at) : ""}
              canNotify={canNotify}
            />
          </section>

          <section className="card p-5 sm:p-6">
            <h2 className="font-semibold">Messages sent</h2>
            {messages.length === 0 ? (
              <p className="mt-3 text-sm text-muted">No messages yet.</p>
            ) : (
              <ul className="mt-3 divide-y divide-line">
                {messages.map((m) => (
                  <li key={m.id} className="flex items-start justify-between gap-3 py-2.5 text-sm">
                    <div>
                      <p className="font-medium capitalize">{m.purpose.replace(/_/g, " ")}</p>
                      <p className="text-xs text-muted">
                        {m.channel} → {m.recipient} · {formatDateTime(m.created_at)}
                      </p>
                      {m.status !== "sent" && m.detail && <p className="text-xs text-muted">{m.detail}</p>}
                    </div>
                    <span
                      className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                        m.status === "sent"
                          ? "bg-emerald-50 text-emerald-700"
                          : m.status === "failed"
                            ? "bg-rose-50 text-rose-700"
                            : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {m.status}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
