export type FieldErrors<K extends string> = Partial<Record<K, string>>;

export const BOOKING_FIELDS = ["patientName", "patientPhone", "patientEmail", "doctorId", "serviceId", "preferredDate", "preferredSlot", "reason"] as const;
export type BookingField = (typeof BOOKING_FIELDS)[number];
export type BookingValues = Record<BookingField, string>;

export type BookingState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: FieldErrors<BookingField>; values: BookingValues; }
  | { status: "success"; reference: string; doctorName: string; preferredDate: string; slotLabel: string; phone: string; };

export const INQUIRY_FIELDS = ["name", "email", "phone", "message"] as const;
export type InquiryField = (typeof INQUIRY_FIELDS)[number];
export type InquiryValues = Record<InquiryField, string>;

export type InquiryState =
  | { status: "idle" }
  | { status: "error"; message: string; fieldErrors: FieldErrors<InquiryField>; values: InquiryValues; }
  | { status: "success"; name: string };
export type LoginState = { error: string | null };
export type MutationResult = { ok: true } | { ok: false; error: string };
