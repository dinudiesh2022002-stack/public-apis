import Link from "next/link";
import { StatusBadge } from "@/components/ui";
import { userRepo } from "@/lib/data";
import { env } from "@/lib/env";
import { formatDate, formatDateTime, timeAgo } from "@/lib/time";
import { CONTACT_LABEL, STATUSES, STATUS_LABEL, type Inquiry, type Status } from "@/lib/types";

export const metadata = { title: "Enquiries" };

function isOverdue(i: Inquiry) {
  return i.status === "new" && Date.now() - Date.parse(i.created_at) > env.followupAfterHours * 3600_000;
}

export default async function DashboardPage({ searchParams }: PageProps<"/dashboard">) {
  const sp = await searchParams;
  const status = (STATUSES as readonly string[]).includes(String(sp.status)) ? (sp.status as Status) : "all";
  const q = typeof sp.q === "string" ? sp.q.slice(0, 60) : "";

  const repo = await userRepo();
  const [stats, list] = await Promise.all([repo.stats(), repo.listInquiries({ status, q })]);

  const cards: { key: Status; hint: string }[] = [
    { key: "new", hint: "Waiting for a call back" },
    { key: "contacted", hint: "Spoken to, no booking yet" },
    { key: "confirmed", hint: "Upcoming appointments" },
    { key: "completed", hint: "Visits done" },
  ];
  const tabHref = (s: string) => `/dashboard?${new URLSearchParams({ ...(s !== "all" && { status: s }), ...(q && { q }) })}`;

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Enquiries</h1>
          <p className="mt-1 text-sm text-muted">
            {stats.today} new today · {stats.total} in total
          </p>
        </div>
        <Link href="/dashboard/new" className="btn-primary self-start">
          + Add phone enquiry
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <Link
            key={c.key}
            href={tabHref(c.key)}
            className={`card p-4 transition hover:border-mint ${status === c.key ? "border-mint ring-4 ring-mint/10" : ""}`}
          >
            <p className="text-sm text-muted">{STATUS_LABEL[c.key]}</p>
            <p className="mt-1 text-3xl font-semibold tabular-nums">{stats[c.key]}</p>
            <p className="mt-1 text-xs text-muted">{c.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-1 flex gap-1 overflow-x-auto px-1">
          {(["all", ...STATUSES] as const).map((s) => (
            <Link
              key={s}
              href={tabHref(s)}
              className={`whitespace-nowrap rounded-full px-3 py-1.5 text-sm font-medium transition ${
                status === s ? "bg-brand text-white" : "bg-white text-muted ring-1 ring-line hover:text-ink"
              }`}
            >
              {s === "all" ? "All" : STATUS_LABEL[s]}
              {s !== "all" && <span className="ml-1.5 opacity-70">{stats[s]}</span>}
            </Link>
          ))}
        </div>
        <form className="flex gap-2" role="search">
          {status !== "all" && <input type="hidden" name="status" value={status} />}
          <input name="q" defaultValue={q} placeholder="Search name, phone, email" className="field lg:w-64" aria-label="Search enquiries" />
          <button className="btn-ghost">Search</button>
        </form>
      </div>

      {list.length === 0 ? (
        <div className="card mt-4 p-10 text-center text-muted">
          {q ? `No enquiries match “${q}”.` : "No enquiries here yet. New website requests appear automatically."}
        </div>
      ) : (
        <>
          {/* Desktop table */}
          <div className="card mt-4 hidden overflow-hidden md:block">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line bg-canvas/60 text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-4 py-3 font-medium">Patient</th>
                  <th className="px-4 py-3 font-medium">Treatment</th>
                  <th className="px-4 py-3 font-medium">Preferred / booked</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Received</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {list.map((i) => (
                  <tr key={i.id} className="group relative hover:bg-canvas/60">
                    <td className="px-4 py-3">
                      <Link href={`/dashboard/inquiries/${i.id}`} className="font-medium after:absolute after:inset-0">
                        {i.full_name}
                      </Link>
                      <p className="text-xs text-muted">
                        {i.phone} · {CONTACT_LABEL[i.contact_method]}
                      </p>
                    </td>
                    <td className="px-4 py-3">{i.service}</td>
                    <td className="px-4 py-3 text-muted">
                      {i.appointment_at && i.status === "confirmed" ? (
                        <span className="font-medium text-emerald-700">{formatDateTime(i.appointment_at)}</span>
                      ) : (
                        `${formatDate(i.preferred_date)}${i.preferred_time ? ` · ${i.preferred_time.split(" (")[0]}` : ""}`
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={i.status} />
                    </td>
                    <td className={`px-4 py-3 ${isOverdue(i) ? "font-medium text-rose-600" : "text-muted"}`}>
                      {timeAgo(i.created_at)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile cards */}
          <ul className="mt-4 space-y-3 md:hidden">
            {list.map((i) => (
              <li key={i.id}>
                <Link href={`/dashboard/inquiries/${i.id}`} className="card block p-4 active:bg-canvas">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{i.full_name}</p>
                      <p className="text-sm text-muted">{i.service}</p>
                    </div>
                    <StatusBadge status={i.status} />
                  </div>
                  <div className="mt-3 flex justify-between text-xs text-muted">
                    <span>
                      {i.status === "confirmed" && i.appointment_at
                        ? `Booked ${formatDateTime(i.appointment_at)}`
                        : `Prefers ${formatDate(i.preferred_date)}`}
                    </span>
                    <span className={isOverdue(i) ? "font-medium text-rose-600" : ""}>{timeAgo(i.created_at)}</span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
