import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, getAdminSecret, verifySessionToken } from "@/lib/admin-session";

export async function isAdmin(): Promise<boolean> {
  const secret = getAdminSecret();
  if (secret === null) return false;
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value, secret);
}

export async function requireAdmin(): Promise<void> {
  if (!(await isAdmin())) redirect("/admin/login");
}