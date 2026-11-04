"use server";
import { and, count, eq, gte } from "drizzle-orm";
import { db, inquiries } from "@/db";
import { INQUIRY_FIELDS, type InquiryField, type InquiryState, type InquiryValues } from "@/lib/form-state";
import { inquirySchema, toFieldErrors } from "@/lib/validation";

const MAX_INQUIRIES_PER_EMAIL_PER_DAY = 5;
const DAY_MS = 24 * 60 * 60 * 1000;

function readString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}
function failure(values: InquiryValues, message: string, fieldErrors: Partial<Record<InquiryField, string>> = {}): InquiryState {
  return { status: "error", message, fieldErrors, values };
}

export async function createInquiry(_previous: InquiryState, formData: FormData): Promise<InquiryState> {
  const values = Object.fromEntries(INQUIRY_FIELDS.map((field) => [field, readString(formData, field)])) as InquiryValues;
  if (readString(formData, "website") !== "") return failure(values, "We couldn't send your message. Please try again.");

  const parsed = inquirySchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return failure(values, "Please fix the highlighted fields.", toFieldErrors<InquiryField>(parsed.error));
  const input = parsed.data;

  try {
    const recent = await db.select({ value: count() }).from(inquiries).where(and(eq(inquiries.email, input.email), gte(inquiries.createdAt, new Date(Date.now() - DAY_MS))));
    if ((recent[0]?.value ?? 0) >= MAX_INQUIRIES_PER_EMAIL_PER_DAY) return failure(values, "You've sent several messages today. Please call the clinic if it's urgent.");

    await db.insert(inquiries).values({ name: input.name, email: input.email, phone: input.phone ?? null, message: input.message });
    return { status: "success", name: input.name };
  } catch (error) {
    console.error("createInquiry failed", error);
    return failure(values, "Something went wrong on our side. Please try again in a moment.");
  }
}