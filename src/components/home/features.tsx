import { HeartHandshake, Microscope, Siren, Stethoscope } from "lucide-react";
import { Marquee } from "@/components/ui/marquee";

const features = [
  { icon: Siren, title: "24/7 Emergency", description: "Round-the-clock emergency care with a rapid-response team always on call." },
  { icon: Stethoscope, title: "Qualified Doctors", description: "Experienced specialists across every major field, dedicated to accurate diagnosis." },
  { icon: Microscope, title: "Advanced Tech", description: "Modern diagnostic and treatment equipment for faster, more reliable results." },
  { icon: HeartHandshake, title: "Patient Care", description: "A warm, respectful approach that puts your comfort and recovery first." },
];

export function Features() {
  return (
    <section className="bg-slate-50 py-16">
      <Marquee speed="60s" className="py-4">
        {features.map(({ icon: Icon, title, description }) => (
          <div key={title} className="mx-3 w-[300px] shrink-0 rounded-xl border border-line bg-white p-7 shadow-sm">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary-soft text-primary">
              <Icon className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-ink">{title}</h3>
            <p className="mt-2 text-sm text-ink-muted">{description}</p>
          </div>
        ))}
      </Marquee>
    </section>
  );
}