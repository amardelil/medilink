import { db, doctors, services, specializations, type NewDoctor } from "../src/db";
import { count } from "drizzle-orm";

const specializationSeed = [
  { slug: "general-medicine", name: "General Medicine", description: "Primary care for adults and families." },
  { slug: "pediatrics", name: "Pediatrics", description: "Care for infants, children and adolescents." },
  { slug: "cardiology", name: "Cardiology", description: "Heart and circulatory health." },
  { slug: "orthopedics", name: "Orthopedics", description: "Bones, joints and mobility." },
  { slug: "obstetrics-gynecology", name: "Obstetrics & Gynecology", description: "Women's health, pregnancy and childbirth." },
  { slug: "ophthalmology", name: "Ophthalmology", description: "Eye health and vision care." },
  { slug: "dermatology", name: "Dermatology", description: "Skin, hair and nail conditions." },
];

const doctorSeed: (Omit<NewDoctor, "specializationId"> & { specSlug: string })[] = [
  { slug: "dr-selam-tadesse", fullName: "Dr. Selam Tadesse", title: "Consultant Physician", specSlug: "general-medicine", bio: "Selam provides comprehensive primary care with a focus on prevention and long-term health. She is known for taking time to explain diagnoses in plain language.", yearsOfExperience: 14, consultationFeeEtb: 800, availableDays: ["Mon", "Tue", "Thu"], avatarSeed: "selam-tadesse" },
  { slug: "dr-biruk-haile", fullName: "Dr. Biruk Haile", title: "Family Physician", specSlug: "general-medicine", bio: "Biruk looks after patients of all ages, from routine check-ups to managing chronic conditions such as hypertension and diabetes, with a calm, practical approach.", yearsOfExperience: 9, consultationFeeEtb: 700, availableDays: ["Mon", "Wed", "Fri", "Sat"], avatarSeed: "biruk-haile" },
  { slug: "dr-hana-girma", fullName: "Dr. Hana Girma", title: "Consultant Pediatrician", specSlug: "pediatrics", bio: "Hana cares for children from newborn to adolescence, with a gentle, family-centred approach to growth, vaccinations and childhood illness.", yearsOfExperience: 11, consultationFeeEtb: 1000, availableDays: ["Mon", "Wed", "Sat"], avatarSeed: "hana-girma" },
  { slug: "dr-dawit-bekele", fullName: "Dr. Dawit Bekele", title: "Consultant Cardiologist", specSlug: "cardiology", bio: "Dawit specializes in preventive cardiology and the management of hypertension and heart disease, helping patients understand and lower their cardiac risk.", yearsOfExperience: 18, consultationFeeEtb: 1500, availableDays: ["Tue", "Wed", "Fri"], avatarSeed: "dawit-bekele" },
  { slug: "dr-yonas-alemu", fullName: "Dr. Yonas Alemu", title: "Orthopedic Surgeon", specSlug: "orthopedics", bio: "Yonas treats sports injuries, fractures and joint conditions, guiding patients from first consultation through to recovery.", yearsOfExperience: 16, consultationFeeEtb: 1500, availableDays: ["Mon", "Thu", "Fri"], avatarSeed: "yonas-alemu" },
  { slug: "dr-meron-assefa", fullName: "Dr. Meron Assefa", title: "Consultant Obstetrician & Gynecologist", specSlug: "obstetrics-gynecology", bio: "Meron supports women through every stage of life, from routine gynecological care to pregnancy and delivery, in a respectful, reassuring setting.", yearsOfExperience: 13, consultationFeeEtb: 1200, availableDays: ["Tue", "Thu", "Sat"], avatarSeed: "meron-assefa" },
  { slug: "dr-abel-getachew", fullName: "Dr. Abel Getachew", title: "Consultant Ophthalmologist", specSlug: "ophthalmology", bio: "Abel diagnoses and treats a wide range of eye conditions, from vision changes and eye infections to long-term eye health monitoring.", yearsOfExperience: 12, consultationFeeEtb: 1200, availableDays: ["Mon", "Wed", "Thu"], avatarSeed: "abel-getachew" },
  { slug: "dr-liya-mekonnen", fullName: "Dr. Liya Mekonnen", title: "Consultant Dermatologist", specSlug: "dermatology", bio: "Liya treats skin, hair and nail conditions for adults and children, with a focus on clear explanations and treatment plans that fit daily life.", yearsOfExperience: 8, consultationFeeEtb: 1100, availableDays: ["Tue", "Fri", "Sat"], avatarSeed: "liya-mekonnen" },
];

const serviceSeed = [
  { slug: "general-consultation", name: "General Consultation", summary: "Check-ups, diagnosis and everyday care for the whole family.", description: "Routine consultations, health screening and ongoing management of common conditions, with referrals to specialists when you need them.", icon: "Stethoscope", sortOrder: 1 },
  { slug: "child-health", name: "Child Health", summary: "Vaccinations, growth checks and care for little ones.", description: "Well-baby visits, immunizations, developmental checks and treatment of childhood illness, delivered with a gentle touch.", icon: "Baby", sortOrder: 2 },
  { slug: "cardiac-care", name: "Cardiac Care", summary: "Heart health screening, monitoring and treatment plans.", description: "Blood pressure management, cardiac risk assessment and follow-up care to keep your heart healthy for the long term.", icon: "HeartPulse", sortOrder: 3 },
  { slug: "orthopedic-care", name: "Orthopedic Care", summary: "Bone, joint and injury care, from diagnosis to recovery.", description: "Assessment and treatment of fractures, sports injuries and joint pain, with clear guidance on recovery.", icon: "Bone", sortOrder: 4 },
  { slug: "womens-health", name: "Women's Health", summary: "Gynecological care, pregnancy support and more.", description: "Routine gynecological check-ups, antenatal and postnatal care, and support through every stage of life.", icon: "Flower2", sortOrder: 5 },
  { slug: "eye-care", name: "Eye Care", summary: "Vision checks and treatment of eye conditions.", description: "Comprehensive eye examinations, diagnosis and treatment of eye infections and conditions, and ongoing eye health monitoring.", icon: "Eye", sortOrder: 6 },
  { slug: "skin-care", name: "Skin Care", summary: "Treatment for skin, hair and nail conditions.", description: "Diagnosis and treatment of acne, eczema, infections and other skin, hair and nail concerns for all ages.", icon: "Sparkles", sortOrder: 7 },
  { slug: "laboratory-diagnostics", name: "Laboratory & Diagnostics", summary: "Tests and screening to support your diagnosis.", description: "Routine blood tests and screening that support your doctor's diagnosis and help track your health over time.", icon: "FlaskConical", sortOrder: 8 },
];

async function main() {
  for (const spec of specializationSeed) {
    await db.insert(specializations).values(spec).onConflictDoUpdate({ target: specializations.slug, set: { name: spec.name, description: spec.description } });
  }
  const specRows = await db.select({ id: specializations.id, slug: specializations.slug }).from(specializations);
  const idBySlug = new Map(specRows.map((row) => [row.slug, row.id]));

  for (const { specSlug, ...doctor } of doctorSeed) {
    const specializationId = idBySlug.get(specSlug);
    if (specializationId === undefined) throw new Error(`Unknown specialization: ${specSlug}`);
    const row: NewDoctor = { ...doctor, specializationId };
    await db.insert(doctors).values(row).onConflictDoUpdate({ target: doctors.slug, set: row });
  }

  for (const service of serviceSeed) {
    await db.insert(services).values(service).onConflictDoUpdate({ target: services.slug, set: service });
  }

  const [doctorCount, specCount, serviceCount] = await Promise.all([
    db.select({ value: count() }).from(doctors), db.select({ value: count() }).from(specializations), db.select({ value: count() }).from(services),
  ]);
  console.log(`Seed complete: ${doctorCount[0]?.value} doctors, ${specCount[0]?.value} specializations, ${serviceCount[0]?.value} services.`);
}
main().catch(console.error);