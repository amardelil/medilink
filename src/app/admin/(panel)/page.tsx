import type { Metadata } from "next";
import Link from "next/link";
import { StatusSelect } from "@/components/admin/status-select";
import { Card } from "@/components/ui/card";
import type { AppointmentStatus } from "@/db";
import { requireAdmin } from "@/lib/admin-auth";
import { countAppointmentsOn, getAppointmentStatusCounts, getAppointments, getUnreadInquiryCount } from "@/lib/admin-queries";
import { APPOINTMENT_STATUSES, SLOT_LABELS, STATUS_LABELS, todayInAddis } from "@/lib/booking";
import { formatShortDate, formatTimestamp } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Appointments" };
type PageProps = { searchParams: Promise<{ status?: string }> };
const chipBase = "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-ring";

export default async function AppointmentsPage({ searchParams }: PageProps) {
  await requireAdmin();
  const { status: rawStatus } = await searchParams;
  const status: AppointmentStatus | undefined = APPOINTMENT_STATUSES.find((c) => c === rawStatus);

  const [rows, counts, unread, today] = await Promise.all([
    getAppointments(status), getAppointmentStatusCounts(), getUnreadInquiryCount(), countAppointmentsOn(todayInAddis()),
  ]);
  const total = Object.values(counts).reduce((sum, value) => sum + value, 0);
  const stats = [
    { label: "Pending requests", value: counts.pending, href: "/admin?status=pending" },
    { label: "Appointments today", value: today, href: undefined },
    { label: "Unread inquiries", value: unread, href: "/admin/inquiries" },
  ];

  return (
    <>
      <h1 className="text-3xl font-bold text-ink">Appointments</h1>
      <dl className="mt-8 grid gap-6 sm:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <dt className="text-sm text-ink-muted">{stat.label}</dt>
            <dd className="mt-2 font-heading text-4xl font-bold text-ink">{stat.value}</dd>
            {stat.href ? <Link href={stat.href} className="mt-3 inline-block text-sm font-medium text-primary hover:underline">View</Link> : null}
          </Card>
        ))}
      </dl>

      <nav aria-label="Filter by status" className="mt-10 flex flex-wrap gap-2">
        <Link href="/admin" aria-current={status === undefined ? "page" : undefined} className={cn(chipBase, status === undefined ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-surface-muted")}>All ({total})</Link>
        {APPOINTMENT_STATUSES.map((value) => (
          <Link key={value} href={`/admin?status=${value}`} aria-current={status === value ? "page" : undefined} className={cn(chipBase, status === value ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-surface-muted")}>
            {STATUS_LABELS[value]} ({counts[value]})
          </Link>
        ))}
      </nav>

      <div className="mt-6 overflow-x-auto rounded-card border border-line bg-white shadow-card">
        <table className="w-full min-w-[56rem] text-left text-sm">
          <caption className="sr-only">Appointment requests</caption>
          <thead className="bg-surface-muted text-xs uppercase tracking-wide text-ink-muted">
            <tr>{["Reference", "Patient", "Doctor / service", "Requested for", "Reason", "Status", "Received"].map((heading) => <th key={heading} scope="col" className="px-4 py-3 font-semibold">{heading}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 ? (
              <tr><td colSpan={7} className="px-4 py-12 text-center text-ink-muted">No appointments {status ? `with status "${STATUS_LABELS[status]}"` : "yet"}.</td></tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className="align-top">
                  <td className="px-4 py-4 font-mono text-xs font-semibold text-ink">{row.reference}</td>
                  <td className="px-4 py-4">
                    <p className="font-medium text-ink">{row.patientName}</p>
                    <a href={`tel:${row.patientPhone}`} className="text-ink-muted hover:text-primary">{row.patientPhone}</a>
                    {row.patientEmail ? <p><a href={`mailto:${row.patientEmail}`} className="text-ink-muted hover:text-primary">{row.patientEmail}</a></p> : null}
                  </td>
                  <td className="px-4 py-4"><p className="font-medium text-ink">{row.doctorName}</p><p className="text-ink-muted">{row.serviceName ?? "General visit"}</p></td>
                  <td className="px-4 py-4"><p className="font-medium text-ink">{formatShortDate(row.preferredDate)}</p><p className="text-ink-muted">{SLOT_LABELS[row.preferredSlot].label}</p></td>
                  <td className="max-w-xs px-4 py-4 text-ink-muted"><p className="line-clamp-3 whitespace-pre-wrap">{row.reason ?? "—"}</p></td>
                  <td className="px-4 py-4"><StatusSelect id={row.id} status={row.status} reference={row.reference} /></td>
                  <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatTimestamp(row.createdAt)}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}