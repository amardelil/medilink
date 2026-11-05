import { HeartHandshake, Microscope, Phone, Siren, Stethoscope } from "lucide-react";
import { EMERGENCY_PHONE } from "@/lib/emergency";

const features = [
  { icon: Siren, title: "24/7 Emergency", description: "Round-the-clock emergency care with a rapid-response team always on call." },
  { icon: Stethoscope, title: "Qualified Doctors", description: "Experienced specialists across every major field, dedicated to accurate diagnosis." },
  { icon: Microscope, title: "Advanced Tech", description: "Modern diagnostic and treatment equipment for faster, more reliable results." },
  { icon: HeartHandshake, title: "Patient Care", description: "A warm, respectful approach that puts your comfort and recovery first." },
];

export function Features() {
  return (
    <section className="bg-surface py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-6 rounded-2xl bg-primary px-8 py-10 text-center text-white shadow-lg md:flex-row md:text-left">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">24/7 Emergency Service Available</h2>
            <p className="mt-2 text-lg text-white/85">Our emergency team is ready whenever you need us.</p>
          </div>
          <a href={`tel:${EMERGENCY_PHONE}`} className="inline-flex shrink-0 items-center gap-3 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white">
            <Phone className="h-5 w-5" aria-hidden="true" /> Call Now
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-xl border border-line bg-surface p-7 text-center shadow-sm transition-shadow hover:shadow-md">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
                <Icon className="h-7 w-7" aria-hidden="true" />
              </div>
              <h3 className="mt-5 text-xl font-semibold text-ink">{title}</h3>
              <p className="mt-2 text-ink-muted">{description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Features;