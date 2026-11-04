import Link from "next/link";
import type { ReactNode } from "react";
import { LogOut } from "lucide-react";
import { logout } from "@/app/admin/actions";
import { AdminNav } from "@/components/admin/admin-nav";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { requireAdmin } from "@/lib/admin-auth";
import { getUnreadInquiryCount } from "@/lib/admin-queries";

export default async function PanelLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  const unread = await getUnreadInquiryCount();
  return (
    <div className="flex-1 bg-surface-muted">
      <header className="border-b border-line bg-white">
        <Container className="flex h-16 items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <Link href="/admin" className="font-heading text-lg font-bold text-ink">MediLink <span className="font-normal text-ink-muted">Admin</span></Link>
            <AdminNav unread={unread} />
          </div>
          <form action={logout}><Button type="submit" variant="ghost" size="sm"><LogOut className="size-4" aria-hidden="true" /> Sign out</Button></form>
        </Container>
      </header>
      <main id="main"><Container className="py-10">{children}</Container></main>
    </div>
  );
}