import { count, eq, sum } from "drizzle-orm";
import { db, doctors, services, specializations } from "@/db";

export async function getHomeStats() {
  try {
    const [doctorRows, specializationRows, serviceRows] = await Promise.all([
      db.select({ doctors: count(), years: sum(doctors.yearsOfExperience) }).from(doctors).where(eq(doctors.isActive, true)),
      db.select({ value: count() }).from(specializations),
      db.select({ value: count() }).from(services).where(eq(services.isActive, true)),
    ]);

    return {
      doctors: doctorRows[0]?.doctors ?? 0,
      years: Number(doctorRows[0]?.years ?? 0),
      specializations: specializationRows[0]?.value ?? 0,
      services: serviceRows[0]?.value ?? 0,
    };
  } catch (error) {
    console.error("Database wake-up failed, using fallback stats:", error);
    // Fallback data if the database is asleep so the page doesn't crash
    return {
      doctors: 8,
      years: 100,
      specializations: 7,
      services: 8,
    };
  }
}

export type HomeStats = Awaited<ReturnType<typeof getHomeStats>>;