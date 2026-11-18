import Image from "next/image";
import type { ReactNode } from "react";
import { ArrowRight, CalendarCheck, CircleCheck, HeartPulse } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { heroImage } from "@/lib/site";
import { cn } from "@/lib/utils";

const checks = ["Experienced specialists", "Simple online booking", "Open six days a week"];

function Enter({ delay, className, children }: { delay: number; className?: string; children: ReactNode; }) {
  return (
    <div className={cn("animate-fade-up motion-reduce:animate-none", className)} style={{ animationDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-surface py-16 lg:py-24">
      <Container className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        
        {/* Left Side: Text */}
        <div>
          <Enter delay={0}><Badge variant="primary">Now booking online</Badge></Enter>
          <h1 className="mt-5 text-4xl font-bold leading-[1.1] text-ink sm:text-5xl lg:text-6xl">
            Healthcare that feels as caring as it is <span className="text-primary">capable.</span>
          </h1>
          <Enter delay={120}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-muted">
              Meet experienced doctors across multiple specialties and book your visit in minutes, with no phone queues and no waiting-room guesswork.
            </p>
          </Enter>
          <Enter delay={240} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/book" size="lg"><CalendarCheck className="size-5" aria-hidden="true" /> Book appointment</ButtonLink>
            <ButtonLink href="/doctors" size="lg" variant="secondary">Meet our doctors <ArrowRight className="size-5" aria-hidden="true" /></ButtonLink>
          </Enter>
          <Enter delay={360}>
            <ul className="mt-10 flex flex-col gap-3 text-sm font-medium text-ink sm:flex-row sm:gap-6">
              {checks.map((item) => (
                <li key={item} className="flex items-center gap-2"><CircleCheck className="size-5 text-accent" aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </Enter>
        </div>

        {/* Right Side: Image with Overlapping Card (Clinova Style) */}
        <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary-soft/50 transform rotate-2" />
          
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border-4 border-white shadow-xl">
            {heroImage.src ? (
              <Image src={heroImage.src} alt={heroImage.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover object-center" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-primary-soft"><HeartPulse className="size-24 text-primary/30" aria-hidden="true" /></div>
            )}
          </div>

          {/* Overlapping Floating Card */}
          <Enter delay={500} className="absolute -bottom-6 -left-6 z-10 hidden sm:block">
            <div className="flex animate-float items-center gap-3 rounded-2xl border border-line bg-white p-4 shadow-lg motion-reduce:animate-none">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <CalendarCheck className="size-5" aria-hidden="true" />
              </span>
              <p className="text-sm leading-snug text-ink-muted">
                <span className="block font-semibold text-ink">Book in under 2 minutes</span>
                Pick a doctor, a day and a time.
              </p>
            </div>
          </Enter>
        </div>

      </Container>
    </section>
  );
}