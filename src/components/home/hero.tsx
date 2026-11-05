import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Phone } from "lucide-react";
import { EMERGENCY_PHONE } from "@/lib/emergency";

// Change this URL to your own image
const HERO_IMAGE =
  "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=2400&q=80";

export function Hero() {
  return (
    <section className="relative isolate flex min-h-screen items-center justify-center overflow-hidden">
      <Image
        src={HERO_IMAGE} alt="" fill priority sizes="100vw" className="-z-20 object-cover"
      />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-900/80 via-slate-900/70 to-slate-900/90" />

      <div className="mx-auto w-full max-w-5xl px-4 py-20 text-center sm:px-6">
        <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
          Welcome to <span className="text-primary">MediLink</span>
        </h1>
        <p className="mx-auto mt-8 max-w-3xl text-xl text-white/90 sm:text-2xl">
          Expert care, advanced technology, and a commitment to your health and well-being.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-5 sm:flex-row">
          <Link href="/book" className="inline-flex w-full items-center justify-center gap-3 rounded-lg bg-primary px-8 py-4 text-lg font-semibold text-white shadow-lg transition-colors hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-ring sm:w-auto">
            <CalendarDays className="h-6 w-6" aria-hidden="true" />
            Book Appointment
          </Link>
          <Link href={`tel:${EMERGENCY_PHONE}`} className="inline-flex w-full items-center justify-center gap-3 rounded-lg border-2 border-white/80 bg-transparent px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:w-auto">
            <Phone className="h-6 w-6" aria-hidden="true" />
            Emergency Contact
          </Link>
        </div>
      </div>
    </section>
  );
}
export default Hero;