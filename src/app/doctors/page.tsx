import type { Metadata } from "next";
import { Suspense } from "react";
import { DoctorGrid } from "@/components/doctors/doctor-card";
import { DoctorDirectory } from "@/components/doctors/doctor-directory";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getAllDoctors, getSpecializationsWithDoctors } from "@/lib/queries";

export const metadata: Metadata = {
  title: "Our Doctors",
  description: "Browse our specialist doctors by specialty and book your appointment online.",
};
export const revalidate = 3600;

export default async function DoctorsPage() {
  const [doctors, specializations] = await Promise.all([getAllDoctors(), getSpecializationsWithDoctors()]);
  return (
    <Container as="section" className="py-16 lg:py-24">
      <SectionHeading as="h1" eyebrow="Our doctors" title="Find the right specialist" description="Every doctor on our team is experienced, approachable and ready to see you. Filter by specialty to narrow your search." />
      <div className="mt-10">
        <Suspense fallback={<DoctorGrid doctors={doctors} />}>
          <DoctorDirectory doctors={doctors} specializations={specializations} />
        </Suspense>
      </div>
    </Container>
  );
}