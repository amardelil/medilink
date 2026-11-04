"use server";
import { and, count, eq, gte, inArray } from "drizzle-orm";
import { appointments, db, doctors, services } from "@/db";
import { SLOT_LABELS, isDoctorAvailableOn, sortWeekdays, weekdayOf } from "@/lib/booking";
import { hasPgCode } from "@/lib/db-errors";
import { BOOKING_FIELDS, type BookingField, type BookingState, type BookingValues } from "@/lib/form-state";
import { generateReference } from "@/lib/reference";
import { appointmentSchema, toFieldErrors } from "@/lib/validation";

const MAX_REQUESTS_PER_PHONE_PER_DAY = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
function readValues(formData: FormData): BookingValues {
  return Object.fromEntries(BOOKING_FIELDS.map((field) => [field, readString(formData, field)])) as BookingValues;
}
function failure(values: BookingValues, message: string, fieldErrors: Partial<Record<BookingField, string>> = {}): BookingState {
  return { status: "error", message, fieldErrors, values };
}

export async function createAppointment(_previous: BookingState, formData: FormData): Promise<BookingState> {
  const values = readValues(formData);
  if (readString(formData, "website") !== "") return failure(values, "We couldn't process your request. Please try again.");

  const parsed = appointmentSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return failure(values, "Please fix the highlighted fields.", toFieldErrors<BookingField>(parsed.error));
  const input = parsed.data;

  try {
    const doctorRows = await db.select({ id: doctors.id, fullName: doctors.fullName, availableDays: doctors.availableDays }).from(doctors).where(and(eq(doctors.id, input.doctorId), eq(doctors.isActive, true))).limit(1);
    const doctor = doctorRows[0];
    if (!doctor) return failure(values, "Please fix the highlighted fields.", { doctorId: "That doctor is no longer available. Please choose another." });
    if (doctor.availableDays.length === 0) return failure(values, "Please fix the highlighted fields.", { doctorId: `${doctor.fullName} isn't taking online bookings right now.` });
    if (!isDoctorAvailableOn(input.preferredDate, doctor.availableDays)) return failure(values, "Please fix the highlighted fields.", { preferredDate: `${doctor.fullName} doesn't see patients on ${weekdayOf(input.preferredDate)}s. Available: ${sortWeekdays(doctor.availableDays).join(", ")}.` });

    if (input.serviceId !== undefined) {
      const serviceRows = await db.select({ id: services.id }).from(services).where(and(eq(services.id, input.serviceId), eq(services.isActive, true))).limit(1);
      if (serviceRows.length === 0) return failure(values, "Please fix the highlighted fields.", { serviceId: "That service is no longer available." });
    }

    const since = new Date(Date.now() - DAY_MS);
    const [recent, duplicates] = await Promise.all([
      db.select({ value: count() }).from(appointments).where(and(eq(appointments.patientPhone, input.patientPhone), gte(appointments.createdAt, since))),
      db.select({ reference: appointments.reference }).from(appointments).where(and(eq(appointments.patientPhone, input.patientPhone), eq(appointments.doctorId, doctor.id), eq(appointments.preferredDate, input.preferredDate), inArray(appointments.status, ["pending", "confirmed"]))).limit(1),
    ]);

    if ((recent[0]?.value ?? 0) >= MAX_REQUESTS_PER_PHONE_PER_DAY) return failure(values, "You've sent several requests today. Please call the clinic to book more.");
    if (duplicates[0]) return failure(values, `You already have a request with ${doctor.fullName} on that date (reference ${duplicates[0].reference}). We'll be in touch to confirm it.`);

    for (let attempt = 0; attempt < 3; attempt += 1) {
      try {
        const inserted = await db.insert(appointments).values({
            reference: generateReference(), patientName: input.patientName, patientPhone: input.patientPhone,
            patientEmail: input.patientEmail ?? null, doctorId: doctor.id, serviceId: input.serviceId ?? null,
            preferredDate: input.preferredDate, preferredSlot: input.preferredSlot, reason: input.reason ?? null,
          }).returning({ reference: appointments.reference });
        return { status: "success", reference: inserted[0].reference, doctorName: doctor.fullName, preferredDate: input.preferredDate, slotLabel: SLOT_LABELS[input.preferredSlot].label, phone: input.patientPhone };
      } catch (error) {
        if (hasPgCode(error, "23505")) continue;
        throw error;
      }
    }
  } catch (error) {
    console.error("createAppointment failed", error);
  }
  return failure(values, "Something went wrong on our side. Please try again in a moment.");
}