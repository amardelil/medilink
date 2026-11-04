"use server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { appointments, db, inquiries } from "@/db";
import { requireAdmin } from "@/lib/admin-auth";
import { SESSION_COOKIE, SESSION_MAX_AGE_SECONDS, createSessionToken, getAdminSecret, verifyPassword } from "@/lib/admin-session";
import { APPOINTMENT_STATUSES } from "@/lib/booking";
import type { LoginState, MutationResult } from "@/lib/form-state";

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function login(_previous: LoginState, formData: FormData): Promise<LoginState> {
  const secret = getAdminSecret();
  if (secret === null) return { error: "Admin access isn't configured. Set ADMIN_PASSWORD (12+ characters)." };
  const password = formData.get("password");
  const valid = typeof password === "string" && (await verifyPassword(password, secret));
  if (!valid) { await sleep(750); return { error: "Incorrect password." }; }
  const store = await cookies();
  store.set(SESSION_COOKIE, await createSessionToken(secret), {
    httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/admin", maxAge: SESSION_MAX_AGE_SECONDS,
  });
  redirect("/admin");
}

export async function logout(): Promise<void> {
  const store = await cookies();
  store.delete({ name: SESSION_COOKIE, path: "/admin" });
  redirect("/admin/login");
}

const statusInput = z.object({ id: z.number().int().positive(), status: z.enum(APPOINTMENT_STATUSES) });
export async function updateAppointmentStatus(id: number, status: string): Promise<MutationResult> {
  await requireAdmin();
  const parsed = statusInput.safeParse({ id, status });
  if (!parsed.success) return { ok: false, error: "Invalid request." };
  try {
    const rows = await db.update(appointments).set({ status: parsed.data.status }).where(eq(appointments.id, parsed.data.id)).returning({ id: appointments.id });
    if (rows.length === 0) return { ok: false, error: "Appointment not found." };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (error) {
    console.error("updateAppointmentStatus failed", error);
    return { ok: false, error: "Couldn't update. Please try again." };
  }
}

const readInput = z.object({ id: z.number().int().positive(), isRead: z.boolean() });
export async function setInquiryRead(id: number, isRead: boolean): Promise<MutationResult> {
  await requireAdmin();
  const parsed = readInput.safeParse({ id, isRead });
  if (!parsed.success) return { ok: false, error: "Invalid request." };
  try {
    const rows = await db.update(inquiries).set({ isRead: parsed.data.isRead }).where(eq(inquiries.id, parsed.data.id)).returning({ id: inquiries.id });
    if (rows.length === 0) return { ok: false, error: "Inquiry not found." };
    revalidatePath("/admin", "layout");
    return { ok: true };
  } catch (error) {
    console.error("setInquiryRead failed", error);
    return { ok: false, error: "Couldn't update. Please try again." };
  }
}