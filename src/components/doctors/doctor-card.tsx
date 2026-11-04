import Link from "next/link";
import { DoctorAvatar } from "@/components/doctors/doctor-avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import type { DoctorCardData } from "@/lib/queries";

export function DoctorCard({ doctor }: { doctor: DoctorCardData }) {
  return (
    <Card interactive className="relative flex h-full flex-col items-center text-center">
      <DoctorAvatar seed={doctor.avatarSeed} size={96} />
      <Badge variant="primary" className="mt-5">{doctor.specializationName}</Badge>
      <h3 className="mt-3 text-lg font-semibold text-ink">
        <Link href={`/doctors/${doctor.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-primary-ring">
          {doctor.fullName}
        </Link>
      </h3>
      <p className="mt-1 text-sm text-ink-muted">{doctor.title}</p>
      <p className="mt-4 text-sm font-medium text-ink">{doctor.yearsOfExperience} years of experience</p>
    </Card>
  );
}

export function DoctorGrid({ doctors }: { doctors: DoctorCardData[] }) {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {doctors.map((doctor) => (
        <li key={doctor.id}><DoctorCard doctor={doctor} /></li>
      ))}
    </ul>
  );
}