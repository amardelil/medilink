export const TIME_SLOTS = ["morning", "afternoon", "evening"] as const;
export type SlotValue = (typeof TIME_SLOTS)[number];

export const SLOT_LABELS: Record<SlotValue, { label: string; hours: string }> = {
  morning: { label: "Morning", hours: "8:00 – 12:00" },
  afternoon: { label: "Afternoon", hours: "12:00 – 16:00" },
  evening: { label: "Evening", hours: "16:00 – 19:00" },
};

export const BOOKING_WINDOW_DAYS = 90;

const DAY_NAMES = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const MONDAY_FIRST = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export function todayInAddis(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Addis_Ababa" }).format(new Date());
}

export function addDays(isoDate: string, days: number): string {
  const date = new Date(`${isoDate}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function isRealDate(isoDate: string): boolean {
  const date = new Date(`${isoDate}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === isoDate;
}

export function weekdayOf(isoDate: string): string {
  return DAY_NAMES[new Date(`${isoDate}T00:00:00Z`).getUTCDay()];
}

export function isDoctorAvailableOn(isoDate: string, availableDays: readonly string[]): boolean {
  return availableDays.includes(weekdayOf(isoDate));
}

export function sortWeekdays(days: readonly string[]): string[] {
  return MONDAY_FIRST.filter((day) => days.includes(day));
}

export function formatBookingDate(isoDate: string): string {
  return new Date(`${isoDate}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}
export const APPOINTMENT_STATUSES = ["pending", "confirmed", "completed", "cancelled"] as const;
export type AppointmentStatusValue = (typeof APPOINTMENT_STATUSES)[number];
export const STATUS_LABELS: Record<AppointmentStatusValue, string> = {
  pending: "Pending", confirmed: "Confirmed", completed: "Completed", cancelled: "Cancelled",
};
