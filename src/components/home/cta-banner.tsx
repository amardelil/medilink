import { CalendarCheck, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/lib/site";

export function CtaBanner() {
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <div className="rounded-3xl bg-teal-900 px-6 py-16 text-center text-white shadow-2xl sm:px-12">
          <h2 className="mx-auto max-w-2xl text-3xl font-bold sm:text-4xl">Ready to see a doctor? Book your visit today.</h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-teal-100">Choose your doctor and preferred time. We&apos;ll confirm your appointment directly.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/book" size="lg" className="bg-teal-500 hover:bg-teal-400 text-white border-0"><CalendarCheck className="size-5" /> Book appointment</ButtonLink>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="inline-flex h-12 items-center gap-2 rounded-full px-6 text-base font-medium text-white ring-1 ring-inset ring-white/30 hover:bg-white/10 transition">
              <Phone className="size-5" /> {siteConfig.phone}
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
