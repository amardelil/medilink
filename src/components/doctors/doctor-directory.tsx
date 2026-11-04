"use client";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { DoctorGrid } from "@/components/doctors/doctor-card";
import { cn } from "@/lib/utils";
import type { DoctorCardData, SpecializationOption } from "@/lib/queries";

const chipBase = "rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-ring";

export function DoctorDirectory({ doctors, specializations }: { doctors: DoctorCardData[]; specializations: SpecializationOption[]; }) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const requested = searchParams.get("specialization");
  const active = specializations.some((s) => s.slug === requested) ? requested : null;
  const visible = active ? doctors.filter((doctor) => doctor.specializationSlug === active) : doctors;

  function select(slug: string | null) {
    const params = new URLSearchParams(searchParams.toString());
    if (slug) params.set("specialization", slug);
    else params.delete("specialization");
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  }

  return (
    <div>
      <div role="group" aria-label="Filter doctors by specialization" className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={active === null} onClick={() => select(null)} className={cn(chipBase, active === null ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-surface-muted")}>
          All ({doctors.length})
        </button>
        {specializations.map((spec) => (
          <button key={spec.slug} type="button" aria-pressed={active === spec.slug} onClick={() => select(spec.slug)} className={cn(chipBase, active === spec.slug ? "bg-primary text-white" : "bg-surface text-ink ring-1 ring-inset ring-line hover:bg-surface-muted")}>
            {spec.name} ({spec.doctorCount})
          </button>
        ))}
      </div>
      <p className="mt-6 text-sm text-ink-muted" aria-live="polite">Showing {visible.length} of {doctors.length} doctors</p>
      <div className="mt-6">
        {visible.length > 0 ? <DoctorGrid doctors={visible} /> : (
          <p className="rounded-card border border-dashed border-line p-10 text-center text-ink-muted">No doctors match this filter yet.</p>
        )}
      </div>
    </div>
  );
}