import Image from "next/image";
import { ArrowRight, CalendarCheck, HeartPulse, ShieldCheck, Stethoscope } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-teal-950 pt-20 pb-32 lg:pt-28 lg:pb-40">
      <Container className="relative z-10 grid items-center gap-14 lg:grid-cols-2">
        <div className="text-white">
          <h1 className="text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            A Great Place <br /> care for <span className="text-teal-400">yourself</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-teal-100/80">
            MediLink is focused on helping you discover your best health. Experience world-class medical care right here in Addis Ababa.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/book" size="lg" className="bg-teal-500 hover:bg-teal-400 text-white border-0">
              Book Appointment
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-col gap-3 text-sm font-medium text-teal-100 sm:flex-row sm:gap-6">
            <li className="flex items-center gap-2"><ShieldCheck className="size-5 text-teal-400" /> Experienced specialists</li>
            <li className="flex items-center gap-2"><ShieldCheck className="size-5 text-teal-400" /> Simple online booking</li>
          </ul>
        </div>

        <div className="relative hidden lg:block">
          <div className="relative aspect-square overflow-hidden rounded-3xl border-4 border-teal-800/50">
             <Image 
               src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80" 
               alt="Doctor smiling" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" priority 
             />
          </div>
        </div>
      </Container>

      <div className="absolute bottom-0 left-0 right-0 translate-y-1/2 px-4">
        <Container>
          <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-4 rounded-2xl bg-white p-4 shadow-xl sm:flex-row sm:px-8 sm:py-6 border border-slate-100">
             <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="bg-teal-50 p-3 rounded-full text-teal-600"><Stethoscope className="size-6" /></div>
                <div>
                   <p className="text-xs text-slate-500 font-medium uppercase">Choose Services</p>
                   <p className="font-semibold text-slate-800">General Consultation</p>
                </div>
             </div>
             <div className="hidden h-10 w-px bg-slate-200 sm:block"></div>
             <div className="flex items-center gap-3 w-full sm:w-auto">
                <div className="bg-teal-50 p-3 rounded-full text-teal-600"><CalendarCheck className="size-6" /></div>
                <div>
                   <p className="text-xs text-slate-500 font-medium uppercase">Choose Date</p>
                   <p className="font-semibold text-slate-800">Anytime soon</p>
                </div>
             </div>
             <ButtonLink href="/book" className="w-full sm:w-auto rounded-xl">Book Now</ButtonLink>
          </div>
        </Container>
      </div>
    </section>
  );
}