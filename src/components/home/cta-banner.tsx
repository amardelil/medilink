import Link from "next/link";
import { CalendarDays } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="bg-primary text-white">
      <div className="mx-auto flex max-w-5xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
          Ready to Book Your Appointment?
        </h2>
        <p className="mt-5 max-w-2xl text-lg text-white/90 sm:text-xl">
          Choose your doctor, pick a day that suits you, and request your visit online in under two minutes.
        </p>
        <Link href="/book" className="mt-9 inline-flex items-center justify-center gap-3 rounded-lg bg-white px-8 py-4 text-lg font-semibold text-primary shadow-lg transition-colors hover:bg-primary-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primary">
          <CalendarDays className="h-6 w-6" aria-hidden="true" />
          Book Appointment
        </Link>
      </div>
    </section>
  );
}
export default CtaBanner;