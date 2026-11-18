import { Activity, ArrowRight, CalendarCheck, CircleCheck, Microscope, MonitorSmartphone, ScanLine, ShieldCheck, Waves, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const features = [
  { icon: Activity, title: "Cardiac monitoring", text: "ECG and blood-pressure monitoring for fast, reliable heart checks." },
  { icon: ScanLine, title: "Digital imaging", text: "Digital X-ray with clear images available to your doctor right away." },
  { icon: Waves, title: "Ultrasound", text: "Non-invasive scans for abdominal, obstetric and cardiac assessment." },
  { icon: Microscope, title: "In-house laboratory", text: "Routine blood tests and screening processed on site." },
  { icon: MonitorSmartphone, title: "Digital records", text: "Your history in one secure place, so every doctor sees the full picture." },
  { icon: ShieldCheck, title: "Infection control", text: "Strict sterilization and hygiene protocols in every consultation room." },
];

const checks = ["Faster answers with on-site tests", "Results explained clearly by your doctor", "Your records kept secure and private"];
const ECG_PATH = "M0 60 H120 L132 60 L140 50 L150 60 L170 60 L180 72 L195 12 L210 92 L222 60 L250 60 L262 46 L278 60 H380 L392 60 L400 50 L410 60 L430 60 L440 72 L455 12 L470 92 L482 60 L510 60 L522 46 L538 60 H600";

export function TechnologySection() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <Container className="grid items-start gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <Reveal>
            <SectionHeading eyebrow="Our technology" title="Modern diagnostics, personal care" description="The right equipment in the same building as your doctor means fewer trips, fewer delays and clearer answers." />
          </Reveal>
          <Reveal delay={100}>
            <ul className="mt-8 space-y-3">
              {checks.map((item) => (
                <li key={item} className="flex items-center gap-3 font-medium text-ink">
                  <CircleCheck className="size-5 shrink-0 text-accent" aria-hidden="true" /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={200}>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/book" size="lg"><CalendarCheck className="size-5" aria-hidden="true" /> Book a visit</ButtonLink>
              <ButtonLink href="/services" size="lg" variant="secondary">Explore services <ArrowRight className="size-5" aria-hidden="true" /></ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={300}>
            <div aria-hidden="true" className="mt-10 overflow-hidden rounded-2xl bg-ink p-6 text-white">
              <div className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2 font-medium"><Activity className="size-4 text-white/70" /> Cardiac monitoring</span>
                <span className="flex items-center gap-1.5 text-xs text-white/70"><span className="size-2 animate-pulse rounded-full bg-emerald-400 motion-reduce:animate-none" /> Illustration</span>
              </div>
              <svg viewBox="0 0 600 100" fill="none" className="mt-4 h-auto w-full text-white/80">
                <path d={ECG_PATH} pathLength={1} stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" className="ecg-line" />
              </svg>
            </div>
          </Reveal>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2">
          {features.map(({ icon: Icon, title, text }, index) => (
            <li key={title}>
              <Reveal delay={index * 90} className="h-full">
                <Card interactive className="group h-full bg-white">
                  <span className="flex size-12 items-center justify-center rounded-2xl bg-primary-soft text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-white">
                    <Icon className="size-6" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold text-ink">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">{text}</p>
                </Card>
              </Reveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}