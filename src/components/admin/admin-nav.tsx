"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AdminNav({ unread }: { unread: number }) {
  const pathname = usePathname();
  const items = [
    { href: "/admin", label: "Appointments", active: pathname === "/admin" },
    { href: "/admin/inquiries", label: "Inquiries", active: pathname.startsWith("/admin/inquiries") },
  ];

  return (
    <nav aria-label="Admin" className="flex items-center gap-1">
      {items.map((item) => (
        <Link key={item.href} href={item.href} aria-current={item.active ? "page" : undefined}
          className={cn("flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors", item.active ? "bg-primary-soft text-primary" : "text-ink-muted hover:bg-surface-muted hover:text-ink")}>
          {item.label}
          {item.href === "/admin/inquiries" && unread > 0 ? <Badge variant="primary">{unread}</Badge> : null}
        </Link>
      ))}
    </nav>
  );
}