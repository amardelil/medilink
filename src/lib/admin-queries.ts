import { cache } from "react";
import { and, asc, count, desc, eq, ne } from "drizzle-orm";
import { appointments, db, doctors, inquiries, services, type AppointmentStatus } from "@/db";

const ROW_LIMIT = 200;

export async function getAppointments(status?: AppointmentStatus) {
  return db.select({
      id: appointments.id, reference: appointments.reference, patientName: appointments.patientName,
      patientPhone: appointments.patientPhone, patientEmail: appointments.patientEmail,
      doctorName: doctors.fullName, serviceName: services.name, preferredDate: appointments.preferredDate,
      preferredSlot: appointments.preferredSlot, reason: appointments.reason, status: appointments.status,
      createdAt: appointments.createdAt,
    }).from(appointments)
    .innerJoin(doctors, eq(appointments.doctorId, doctors.id))
    .leftJoin(services, eq(appointments.serviceId, services.id))
    .where(status ? eq(appointments.status, status) : undefined)
    .orderBy(desc(appointments.createdAt)).limit(ROW_LIMIT);
}

export async function getAppointmentStatusCounts(): Promise<Record<AppointmentStatus, number>> {
  const rows = await db.select({ status: appointments.status, value: count() }).from(appointments).groupBy(appointments.status);
  const counts: Record<AppointmentStatus, number> = { pending: 0, confirmed: 0, completed: 0, cancelled: 0 };
  for (const row of rows) counts[row.status] = row.value;
  return counts;
}

export async function countAppointmentsOn(isoDate: string): Promise<number> {
  const rows = await db.select({ value: count() }).from(appointments).where(and(eq(appointments.preferredDate, isoDate), ne(appointments.status, "cancelled")));
  return rows[0]?.value ?? 0;
}

export async function getInquiries() {
  return db.select().from(inquiries).orderBy(asc(inquiries.isRead), desc(inquiries.createdAt)).limit(ROW_LIMIT);
}

export const getUnreadInquiryCount = cache(async (): Promise<number> => {
  const rows = await db.select({ value: count() }).from(inquiries).where(eq(inquiries.isRead, false));
  return rows[0]?.value ?? 0;
});