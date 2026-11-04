import { and, asc, count, desc, eq, getTableColumns, ne } from "drizzle-orm";
import { cache } from "react";
import { db, doctors, services, specializations } from "@/db";

export type ClinicStats = { doctors: number; specializations: number };

export async function getClinicStats(): Promise<ClinicStats> {
  const [doctorRows, specializationRows] = await Promise.all([
    db.select({ value: count() }).from(doctors).where(eq(doctors.isActive, true)),
    db.select({ value: count() }).from(specializations),
  ]);
  return { doctors: doctorRows[0]?.value ?? 0, specializations: specializationRows[0]?.value ?? 0 };
}

const doctorCardColumns = {
  id: doctors.id, slug: doctors.slug, fullName: doctors.fullName, title: doctors.title,
  yearsOfExperience: doctors.yearsOfExperience, avatarSeed: doctors.avatarSeed,
  specializationSlug: specializations.slug, specializationName: specializations.name,
};

export async function getFeaturedDoctors(limit = 4) {
  return db.select(doctorCardColumns).from(doctors).innerJoin(specializations, eq(doctors.specializationId, specializations.id)).where(eq(doctors.isActive, true)).orderBy(desc(doctors.yearsOfExperience)).limit(limit);
}
export type FeaturedDoctor = Awaited<ReturnType<typeof getFeaturedDoctors>>[number];

export async function getAllDoctors() {
  return db.select(doctorCardColumns).from(doctors).innerJoin(specializations, eq(doctors.specializationId, specializations.id)).where(eq(doctors.isActive, true)).orderBy(asc(doctors.fullName));
}
export type DoctorCardData = Awaited<ReturnType<typeof getAllDoctors>>[number];

export async function getSpecializationsWithDoctors() {
  return db.select({ slug: specializations.slug, name: specializations.name, doctorCount: count() }).from(specializations).innerJoin(doctors, eq(doctors.specializationId, specializations.id)).where(eq(doctors.isActive, true)).groupBy(specializations.id, specializations.slug, specializations.name).orderBy(asc(specializations.name));
}
export type SpecializationOption = Awaited<ReturnType<typeof getSpecializationsWithDoctors>>[number];

export async function getDoctorSlugs() {
  return db.select({ slug: doctors.slug }).from(doctors).where(eq(doctors.isActive, true));
}

export const getDoctorBySlug = cache(async (slug: string) => {
  const rows = await db.select({ ...getTableColumns(doctors), specializationName: specializations.name, specializationSlug: specializations.slug }).from(doctors).innerJoin(specializations, eq(doctors.specializationId, specializations.id)).where(and(eq(doctors.slug, slug), eq(doctors.isActive, true))).limit(1);
  return rows[0] ?? null;
});

export async function getRelatedDoctors(specializationId: number, excludeDoctorId: number, limit = 3) {
  return db.select(doctorCardColumns).from(doctors).innerJoin(specializations, eq(doctors.specializationId, specializations.id)).where(and(eq(doctors.specializationId, specializationId), ne(doctors.id, excludeDoctorId), eq(doctors.isActive, true))).orderBy(desc(doctors.yearsOfExperience)).limit(limit);
}

export async function getFeaturedServices(limit = 4) {
  return db.select({ id: services.id, slug: services.slug, name: services.name, summary: services.summary, icon: services.icon }).from(services).where(eq(services.isActive, true)).orderBy(asc(services.sortOrder)).limit(limit);
}
export type FeaturedService = Awaited<ReturnType<typeof getFeaturedServices>>[number];

export async function getAllServices() {
  return db.select().from(services).where(eq(services.isActive, true)).orderBy(asc(services.sortOrder));
}
export type ServiceRow = Awaited<ReturnType<typeof getAllServices>>[number];

export async function getBookingOptions() {
  const [doctorRows, serviceRows] = await Promise.all([
    db.select({ id: doctors.id, slug: doctors.slug, fullName: doctors.fullName, specializationName: specializations.name, availableDays: doctors.availableDays }).from(doctors).innerJoin(specializations, eq(doctors.specializationId, specializations.id)).where(eq(doctors.isActive, true)).orderBy(asc(doctors.fullName)),
    db.select({ id: services.id, slug: services.slug, name: services.name }).from(services).where(eq(services.isActive, true)).orderBy(asc(services.sortOrder)),
  ]);
  return { doctors: doctorRows, services: serviceRows };
}
export type BookingOptions = Awaited<ReturnType<typeof getBookingOptions>>;