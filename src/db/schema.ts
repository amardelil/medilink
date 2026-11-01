import { relations, sql } from "drizzle-orm";
import {
  boolean,
  date,
  index,
  integer,
  pgEnum,
  pgTable,
  text,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";

/* ------------------------------- Enums ------------------------------- */

export const appointmentStatusEnum = pgEnum("appointment_status", [
  "pending",
  "confirmed",
  "completed",
  "cancelled",
]);

export const timeSlotEnum = pgEnum("time_slot", [
  "morning", // 08:00 – 12:00
  "afternoon", // 12:00 – 16:00
  "evening", // 16:00 – 19:00
]);

/* ---------------------------- Specializations ---------------------------- */

export const specializations = pgTable("specializations", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: varchar("slug", { length: 80 }).notNull().unique(),
  name: varchar("name", { length: 120 }).notNull(),
  description: text("description"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* -------------------------------- Doctors -------------------------------- */

export const doctors = pgTable(
  "doctors",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    slug: varchar("slug", { length: 120 }).notNull().unique(),
    fullName: varchar("full_name", { length: 160 }).notNull(),
    title: varchar("title", { length: 160 }).notNull(), // e.g. "Consultant Cardiologist"
    specializationId: integer("specialization_id")
      .notNull()
      .references(() => specializations.id, { onDelete: "restrict" }),
    bio: text("bio").notNull(),
    yearsOfExperience: integer("years_of_experience").notNull(),
    consultationFeeEtb: integer("consultation_fee_etb"),
    availableDays: text("available_days")
      .array()
      .notNull()
      .default(sql`ARRAY[]::text[]`), // e.g. {'Mon','Wed','Fri'}
    avatarSeed: varchar("avatar_seed", { length: 80 }).notNull(), // DiceBear seed
    isActive: boolean("is_active").notNull().default(true),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [index("doctors_specialization_idx").on(t.specializationId)],
);

/* -------------------------------- Services -------------------------------- */

export const services = pgTable("services", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  slug: varchar("slug", { length: 120 }).notNull().unique(),
  name: varchar("name", { length: 160 }).notNull(),
  summary: varchar("summary", { length: 280 }).notNull(),
  description: text("description").notNull(),
  icon: varchar("icon", { length: 60 }).notNull(), // lucide-react icon name
  imageUrl: text("image_url"),
  sortOrder: integer("sort_order").notNull().default(0),
  isActive: boolean("is_active").notNull().default(true),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

/* ------------------------------ Appointments ------------------------------ */

export const appointments = pgTable(
  "appointments",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    reference: varchar("reference", { length: 12 }).notNull().unique(), // shown on confirmation, e.g. "ML-7K2QX9"
    patientName: varchar("patient_name", { length: 160 }).notNull(),
    patientPhone: varchar("patient_phone", { length: 32 }).notNull(),
    patientEmail: varchar("patient_email", { length: 255 }),
    doctorId: integer("doctor_id")
      .notNull()
      .references(() => doctors.id, { onDelete: "restrict" }),
    serviceId: integer("service_id").references(() => services.id, {
      onDelete: "set null",
    }),
    preferredDate: date("preferred_date", { mode: "string" }).notNull(), // "YYYY-MM-DD"
    preferredSlot: timeSlotEnum("preferred_slot").notNull(),
    reason: text("reason"),
    status: appointmentStatusEnum("status").notNull().default("pending"),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (t) => [
    index("appointments_status_idx").on(t.status),
    index("appointments_doctor_idx").on(t.doctorId),
    index("appointments_created_idx").on(t.createdAt),
  ],
);

/* -------------------------------- Inquiries -------------------------------- */

export const inquiries = pgTable(
  "inquiries",
  {
    id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
    name: varchar("name", { length: 160 }).notNull(),
    email: varchar("email", { length: 255 }).notNull(),
    phone: varchar("phone", { length: 32 }),
    message: text("message").notNull(),
    isRead: boolean("is_read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (t) => [
    index("inquiries_is_read_idx").on(t.isRead),
    index("inquiries_created_idx").on(t.createdAt),
  ],
);

/* -------------------------------- Relations -------------------------------- */

export const specializationsRelations = relations(specializations, ({ many }) => ({
  doctors: many(doctors),
}));

export const doctorsRelations = relations(doctors, ({ one, many }) => ({
  specialization: one(specializations, {
    fields: [doctors.specializationId],
    references: [specializations.id],
  }),
  appointments: many(appointments),
}));

export const servicesRelations = relations(services, ({ many }) => ({
  appointments: many(appointments),
}));

export const appointmentsRelations = relations(appointments, ({ one }) => ({
  doctor: one(doctors, {
    fields: [appointments.doctorId],
    references: [doctors.id],
  }),
  service: one(services, {
    fields: [appointments.serviceId],
    references: [services.id],
  }),
}));

/* ---------------------------------- Types ---------------------------------- */

export type Specialization = typeof specializations.$inferSelect;
export type Doctor = typeof doctors.$inferSelect;
export type NewDoctor = typeof doctors.$inferInsert;
export type Service = typeof services.$inferSelect;
export type Appointment = typeof appointments.$inferSelect;
export type NewAppointment = typeof appointments.$inferInsert;
export type Inquiry = typeof inquiries.$inferSelect;
export type NewInquiry = typeof inquiries.$inferInsert;

export type AppointmentStatus = (typeof appointmentStatusEnum.enumValues)[number];
export type TimeSlot = (typeof timeSlotEnum.enumValues)[number];