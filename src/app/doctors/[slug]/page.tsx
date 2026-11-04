import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarCheck, ChevronRight } from "lucide-react";
import { DoctorGrid } from "@/components/doctors/doctor-card";
import { DoctorAvatar } from "@/components/doctors/doctor-avatar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getDoctorBySlug, getDoctorSlugs, getRelatedDoctors } from "@/lib/queries";
import { cn } from "@/lib/utils";

export const revalidate = 3600;
export const dynamicParams = true;
type PageProps = { params: Promise<{ slug: string }> };
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] as const;

export async function generateStaticParams() {
  return getDoctorSlugs();
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) return { title: "Doctor not found" };
  return { title: `${doctor.fullName}, ${doctor.title}`, description: doctor.bio.slice(0, 155) };
}

export default async function DoctorProfilePage({ params }: PageProps) {
  const { slug } = await params;
  const doctor = await getDoctorBySlug(slug);
  if (!doctor) notFound();

  const related = await getRelatedDoctors(doctor.specializationId, doctor.id, 3);

  return (
    <>
      <Container as="section" className="py-10 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-1.5 text-sm text-ink-muted">
          <Link href="/doctors" className="hover:text-primary">Doctors</Link>
          <ChevronRight className="size-4" aria-hidden="true" />
          <span aria-current="page" className="font-medium text-ink">{doctor.fullName}</span>
        </nav>

        <div className="grid gap-8 lg:grid-cols-3">
          <Card className="flex flex-col items-center text-center lg:sticky lg:top-24 lg:self-start">
            <DoctorAvatar seed={doctor.avatarSeed} size={160} />
            <Badge variant="primary" className="mt-6">{doctor.specializationName}</Badge>
            <h1 className="mt-3 text-2xl font-bold text-ink">{doctor.fullName}</h1>
            <p className="mt-1 text-ink-muted">{doctor.title}</p>
            <ButtonLink href={`/book?doctor=${doctor.slug}`} size="lg" className="mt-8 w-full">
              <CalendarCheck className="size-5" aria-hidden="true" /> Book appointment
            </ButtonLink>
          </Card>

          <div className="space-y-8 lg:col-span-2">
            <Card>
              <h2 className="text-xl font-semibold text-ink">About</h2>
              <p className="mt-3 leading-relaxed text-ink-muted">{doctor.bio}</p>
            </Card>
            <Card>
              <h2 className="text-xl font-semibold text-ink">Availability</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {WEEKDAYS.map((day) => {
                  const available = doctor.availableDays.includes(day);
                  return (
                    <li key={day} className={cn("rounded-full px-4 py-2 text-sm font-medium", available ? "bg-primary text-white" : "bg-surface-muted text-ink-muted ring-1 ring-inset ring-line")}>
                      {day}<span className="sr-only">{available ? ": available" : ": not available"}</span>
                    </li>
                  );
                })}
              </ul>
            </Card>
            <Card>
              <h2 className="text-xl font-semibold text-ink">Details</h2>
              <dl className="mt-4 grid gap-6 sm:grid-cols-3">
                <div><dt className="text-sm text-ink-muted">Experience</dt><dd className="mt-1 font-semibold text-ink">{doctor.yearsOfExperience} years</dd></div>
                <div><dt className="text-sm text-ink-muted">Consultation fee</dt><dd className="mt-1 font-semibold text-ink">{doctor.consultationFeeEtb !== null ? `${doctor.consultationFeeEtb.toLocaleString("en-US")} ETB` : "Ask at reception"}</dd></div>
                <div><dt className="text-sm text-ink-muted">Specialty</dt><dd className="mt-1 font-semibold"><Link href={`/doctors?specialization=${doctor.specializationSlug}`} className="text-primary hover:underline">{doctor.specializationName}</Link></dd></div>
              </dl>
            </Card>
          </div>
        </div>
      </Container>

      {related.length > 0 ? (
        <section className="bg-surface-muted py-16">
          <Container>
            <h2 className="mb-8 text-2xl font-bold text-ink">More in {doctor.specializationName}</h2>
            <DoctorGrid doctors={related} />
          </Container>
        </section>
      ) : null}
    </>
  );
}