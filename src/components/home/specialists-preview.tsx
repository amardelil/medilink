import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { getFeaturedDoctors } from "@/lib/queries";

export async function SpecialistsPreview() {
  const doctors = await getFeaturedDoctors(4);
  if (doctors.length === 0) return null;

  return (
    <section className="bg-surface-muted py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
            Meet Our <span className="text-primary">Specialists</span>
          </h2>
          <p className="mt-4 text-lg text-ink-muted">
            Experienced doctors across every specialty, ready to care for you and your family.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.slug} doctor={doctor} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Link href="/doctors" className="inline-flex items-center gap-2 text-lg font-semibold text-primary transition-colors hover:text-primary-hover">
            View all doctors <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
export default SpecialistsPreview;