import { Award, CalendarCheck, Stethoscope, Users } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

export function StatsStrip() {
  const items = [
    { icon: Users, label: "Specialist doctors", value: "8" },
    { icon: Stethoscope, label: "Medical specialties", value: "7" },
    { icon: Award, label: "Years of experience", value: "7+" },
    { icon: CalendarCheck, label: "Online booking", value: "24/7" },
  ];

  return (
    <section className="py-12 bg-white">
      <Marquee speed="40s" className="py-4">
        {items.map(({ icon: Icon, label, value }) => (
          <div key={label} className="flex items-center gap-4 px-8 border-r border-slate-200 last:border-0">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary">
              <Icon className="size-6" />
            </span>
            <div>
              <p className="font-heading text-3xl font-bold text-ink">{value}</p>
              <p className="text-sm text-ink-muted whitespace-nowrap">{label}</p>
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}