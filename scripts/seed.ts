import { db, doctors, services, specializations, type NewDoctor } from "../src/db";

const specializationSeed = [
  { slug: "general-medicine", name: "General Medicine", description: "Primary care for adults and families." },
  { slug: "pediatrics", name: "Pediatrics", description: "Care for infants, children and adolescents." },
  { slug: "cardiology", name: "Cardiology", description: "Heart and circulatory health." },
  { slug: "orthopedics", name: "Orthopedics", description: "Bones, joints and mobility." },
];

const doctorSeed: (Omit<NewDoctor, "specializationId"> & { specSlug: string })[] = [
  { slug: "dr-selam-tadesse", fullName: "Dr. Selam Tadesse", title: "Consultant Physician", specSlug: "general-medicine", bio: "Selam provides comprehensive primary care with a focus on prevention.", yearsOfExperience: 14, consultationFeeEtb: 800, availableDays: ["Mon", "Tue", "Thu"], avatarSeed: "selam-tadesse" },
  { slug: "dr-dawit-bekele", fullName: "Dr. Dawit Bekele", title: "Consultant Cardiologist", specSlug: "cardiology", bio: "Dawit specializes in preventive cardiology and the management of hypertension.", yearsOfExperience: 18, consultationFeeEtb: 1500, availableDays: ["Tue", "Wed", "Fri"], avatarSeed: "dawit-bekele" },
  { slug: "dr-hana-girma", fullName: "Dr. Hana Girma", title: "Consultant Pediatrician", specSlug: "pediatrics", bio: "Hana cares for children from newborn to adolescence.", yearsOfExperience: 11, consultationFeeEtb: 1000, availableDays: ["Mon", "Wed", "Sat"], avatarSeed: "hana-girma" },
  { slug: "dr-yonas-alemu", fullName: "Dr. Yonas Alemu", title: "Orthopedic Surgeon", specSlug: "orthopedics", bio: "Yonas treats sports injuries, fractures and joint conditions.", yearsOfExperience: 16, consultationFeeEtb: 1500, availableDays: ["Mon", "Thu", "Fri"], avatarSeed: "yonas-alemu" },
];

const serviceSeed = [
  { slug: "general-consultation", name: "General Consultation", summary: "Check-ups, diagnosis and everyday care.", description: "Routine consultations and health screening.", icon: "Stethoscope", sortOrder: 1 },
  { slug: "child-health", name: "Child Health", summary: "Vaccinations, growth checks and care.", description: "Well-baby visits and immunizations.", icon: "Baby", sortOrder: 2 },
  { slug: "cardiac-care", name: "Cardiac Care", summary: "Heart health screening and monitoring.", description: "Blood pressure management and cardiac risk assessment.", icon: "HeartPulse", sortOrder: 3 },
  { slug: "orthopedic-care", name: "Orthopedic Care", summary: "Bone, joint and injury care.", description: "Treatment of fractures, sports injuries and joint pain.", icon: "Bone", sortOrder: 4 },
];

async function main() {
  await db.insert(specializations).values(specializationSeed).onConflictDoNothing();
  const specRows = await db.select({ id: specializations.id, slug: specializations.slug }).from(specializations);
  const idBySlug = new Map(specRows.map((row) => [row.slug, row.id]));
  
  const doctorRows: NewDoctor[] = [];
  for (const { specSlug, ...doctor } of doctorSeed) {
    const specializationId = idBySlug.get(specSlug);
    if (specializationId === undefined) throw new Error(`Unknown specialization: ${specSlug}`);
    doctorRows.push({ ...doctor, specializationId });
  }
  
  await db.insert(doctors).values(doctorRows).onConflictDoNothing();
  await db.insert(services).values(serviceSeed).onConflictDoNothing();
  console.log("Seed complete (mini-seed).");
}
main().catch(console.error);
