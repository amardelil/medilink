import type { Metadata } from "next";
import { ReadToggle } from "@/components/admin/read-toggle";
import { requireAdmin } from "@/lib/admin-auth";
import { getInquiries } from "@/lib/admin-queries";
import { formatTimestamp } from "@/lib/format";
import { cn } from "@/lib/utils";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage() {
  await requireAdmin();
  const rows = await getInquiries();
  return (
    <>
      <h1 className="text-3xl font-bold text-ink">Inquiries</h1>
      <p className="mt-2 text-ink-muted">Unread messages are listed first.</p>
      <div className="mt-8 overflow-x-auto rounded-card border border-line bg-white shadow-card">
        <table className="w-full min-w-[48rem] text-left text-sm">
          <caption className="sr-only">Patient inquiries</caption>
          <thead className="bg-surface-muted text-xs uppercase tracking-wide text-ink-muted">
            <tr>{["From", "Message", "Received", "Status"].map((heading) => <th key={heading} scope="col" className="px-4 py-3 font-semibold">{heading}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-line">
            {rows.length === 0 ? (
              <tr><td colSpan={4} className="px-4 py-12 text-center text-ink-muted">No inquiries yet.</td></tr>
            ) : (
              rows.map((row) => (
                <tr key={row.id} className={cn("align-top", !row.isRead && "bg-primary-soft/40")}>
                  <td className="px-4 py-4">
                    <p className={cn("text-ink", !row.isRead ? "font-semibold" : "font-medium")}>{row.name}</p>
                    <p><a href={`mailto:${row.email}`} className="text-ink-muted hover:text-primary">{row.email}</a></p>
                    {row.phone ? <a href={`tel:${row.phone}`} className="text-ink-muted hover:text-primary">{row.phone}</a> : null}
                  </td>
                  <td className="max-w-md px-4 py-4 text-ink-muted"><p className="whitespace-pre-wrap break-words">{row.message}</p></td>
                  <td className="whitespace-nowrap px-4 py-4 text-ink-muted">{formatTimestamp(row.createdAt)}</td>
                  <td className="px-4 py-4"><ReadToggle id={row.id} isRead={row.isRead} /></td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}