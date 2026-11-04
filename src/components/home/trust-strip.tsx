import { Container } from "@/components/ui/container";
import type { ClinicStats } from "@/lib/queries";

export function TrustStrip({ stats }: { stats: ClinicStats }) {
  const items = [
    { value: `${stats.doctors}+`, label: "Specialist Doctors" },
    { value: "99%", label: "Patient Satisfaction" },
    { value: `${stats.specializations}+`, label: "Medical Specialties" },
  ];

  return (
    <section className="pt-32 pb-16 bg-white">
      <Container>
        <div className="flex flex-wrap justify-center gap-12 sm:gap-24">
          {items.map((item) => (
            <div key={item.label} className="flex flex-col items-center text-center">
              <div className="flex size-24 items-center justify-center rounded-full border-4 border-teal-100 bg-white shadow-sm">
                <span className="text-2xl font-bold text-teal-700">{item.value}</span>
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-600 uppercase tracking-wide">{item.label}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
