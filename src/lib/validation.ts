import { z } from "zod";
import { BOOKING_WINDOW_DAYS, TIME_SLOTS, addDays, isRealDate, todayInAddis } from "@/lib/booking";

export function normalizeEthiopianPhone(input: string): string | null {
  const compact = input.replace(/[\s\-().]/g, "");
  const match = /^(?:\+251|251|0)([1-9]\d{8})$/.exec(compact);
  return match ? `+251${match[1]}` : null;
}

const blankToUndefined = (value: unknown): unknown => typeof value === "string" && value.trim() === "" ? undefined : value;
const phone = z.string().trim().min(1, "Phone number is required").refine((value) => normalizeEthiopianPhone(value) !== null, "Enter a valid Ethiopian phone number, e.g. 0911 234 567").transform((value) => normalizeEthiopianPhone(value) ?? value);
const optionalEmail = z.preprocess(blankToUndefined, z.email("Enter a valid email address").max(255).optional());

export const appointmentSchema = z.object({
  patientName: z.string().trim().min(2, "Please enter your full name").max(120, "Name is too long"),
  patientPhone: phone,
  patientEmail: optionalEmail,
  doctorId: z.coerce.number({ error: "Please choose a doctor" }).int("Please choose a doctor").positive("Please choose a doctor"),
  serviceId: z.preprocess(blankToUndefined, z.coerce.number().int().positive().optional()),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Choose a date").refine(isRealDate, "Choose a valid date").refine((date) => date >= todayInAddis(), "Choose a date from today onwards").refine((date) => date <= addDays(todayInAddis(), BOOKING_WINDOW_DAYS), `Bookings open up to ${BOOKING_WINDOW_DAYS} days ahead`),
  preferredSlot: z.enum(TIME_SLOTS, { error: "Please choose a time of day" }),
  reason: z.preprocess(blankToUndefined, z.string().trim().max(500, "Please keep this under 500 characters").optional()),
});

export type AppointmentInput = z.infer<typeof appointmentSchema>;

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(120, "Name is too long"),
  email: z.email("Enter a valid email address").max(255),
  phone: z.preprocess(blankToUndefined, phone.optional()),
  message: z.string().trim().min(10, "Please write at least a short sentence").max(1000, "Please keep your message under 1,000 characters"),
});

export type InquiryInput = z.infer<typeof inquirySchema>;

export function toFieldErrors<K extends string>(error: z.ZodError): Partial<Record<K, string>> {
  const { fieldErrors } = z.flattenError(error);
  const result: Partial<Record<K, string>> = {};
  for (const [key, messages] of Object.entries(fieldErrors)) {
    const first = (messages as string[])?.[0];
    if (first) result[key as K] = first;
  }
  return result;
}