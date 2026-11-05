import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DoctorAvatar } from "@/components/doctors/doctor-avatar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import type { FeaturedDoctor } from "@/lib/queries";

export function FeaturedDoctors({ doctors }: { doctors: FeaturedDoctor[] }) {
  if (doctors.length === 0) return null;
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <SectionHeading eyebrow="Our doctors" title="Meet the people behind your care" description="Experienced specialists who take the time to listen." />
          <ButtonLink href="/doctors" variant="ghost" className="self-start sm:self-auto">All doctors <ArrowRight className="size-4" /></ButtonLink>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor) => (
            <li key={doctor.id}>
              <Card interactive className="relative flex h-full flex-col items-center text-center bg-slate-50/50 border-slate-100">
                <DoctorAvatar seed={doctor.avatarSeed} size={96} />
                <Badge variant="primary" className="mt-5 bg-teal-100 text-teal-800">{doctor.specializationName}</Badge>
                <h3 className="mt-3 text-lg font-semibold text-ink">
                  <Link href={`/doctors/${doctor.slug}`} className="after:absolute after:inset-0">{doctor.fullName}</Link>
                </h3>
                <p className="mt-1 text-sm text-ink-muted">{doctor.title}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
