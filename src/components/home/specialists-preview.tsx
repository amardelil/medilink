import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorCard } from "@/components/doctors/doctor-card";
import { getAllDoctors } from "@/lib/queries";
import { Marquee } from "@/components/ui/marquee";

export async function SpecialistsPreview() {
  const doctors = await getAllDoctors();
  if (doctors.length === 0) return null;

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 text-center">
        <h2 className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Meet Our <span className="text-primary">Specialists</span>
        </h2>
        <p className="mt-4 text-lg text-ink-muted">Experienced doctors across every specialty, ready to care for you and your family.</p>
      </div>

      <Marquee speed="80s" className="py-4">
        {doctors.map((doctor) => (
          <div key={doctor.id} className="mx-3 w-[320px] sm:w-[380px] shrink-0">
            <DoctorCard doctor={doctor} />
          </div>
        ))}
      </Marquee>

      <div className="mt-12 text-center">
        <Link href="/doctors" className="inline-flex items-center gap-2 text-lg font-semibold text-primary transition-colors hover:text-primary-hover">
          View all doctors <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}