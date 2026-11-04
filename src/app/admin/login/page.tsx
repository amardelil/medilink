import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { Card } from "@/components/ui/card";
import { getAdminSecret, MIN_PASSWORD_LENGTH } from "@/lib/admin-session";
import { isAdmin } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Sign in" };

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");
  const configured = getAdminSecret() !== null;

  return (
    <main id="main" className="flex flex-1 items-center justify-center bg-surface-muted px-4 py-16">
      <Card className="w-full max-w-sm p-8">
        <span className="flex size-12 items-center justify-center rounded-xl bg-primary-soft text-primary"><ShieldCheck className="size-6" aria-hidden="true" /></span>
        <h1 className="mt-5 text-2xl font-bold text-ink">Admin sign in</h1>
        <p className="mt-1 text-sm text-ink-muted">Enter the admin password to continue.</p>
        {!configured ? <p role="alert" className="mt-6 rounded-xl bg-warning-soft px-4 py-3 text-sm font-medium text-warning">Admin access is disabled: set <code>ADMIN_PASSWORD</code> ({MIN_PASSWORD_LENGTH}+ characters) in the environment.</p> : null}
        <div className="mt-6"><LoginForm /></div>
      </Card>
    </main>
  );
}