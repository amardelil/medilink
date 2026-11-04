import type { Metadata } from "next";
import Image from "next/image";
import { CalendarCheck, ClipboardList, PhoneCall, UserRoundCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { getAllServices } from "@/lib/queries";

export const metadata: Metadata = { title: "Our Services", description: "Explore our clinic services, from general consultations to specialist care." };
export const revalidate = 3600;

const steps = [
  { icon: ClipboardList, title: "Choose", text: "Pick a doctor, a day and a time of day." },
  { icon: PhoneCall, title: "Confirm", text: "We call you to confirm your slot." },
  { icon: UserRoundCheck, title: "Visit", text: "Arrive, get seen, get cared for." },
];

export default async function ServicesPage() {
  const services = await getAllServices();
  return (
    <>
      <Container as="section" className="py-16 lg:py-24">
        <SectionHeading as="h1" eyebrow="Our services" title="Care for every stage of life" description="Every service is delivered by experienced specialists in one welcoming place." />
        <ul className="mt-12 space-y-6">
          {services.map((service) => (
            <li key={service.id} id={service.slug}>
              <Card className="flex flex-col gap-6 md:flex-row md:items-center">
                {service.imageUrl ? (
                  <div className="relative aspect-video w-full overflow-hidden rounded-xl md:aspect-square md:w-40 md:shrink-0">
                    <Image src={service.imageUrl} alt="" fill sizes="(min-width: 768px) 160px, 100vw" className="object-cover" />
                  </div>
                ) : (
                  <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-primary-soft text-primary"><ServiceIcon name={service.icon} className="size-7" /></span>
                )}
                <div className="flex-1">
                  <h2 className="text-xl font-semibold text-ink">{service.name}</h2>
                  <p className="mt-2 leading-relaxed text-ink-muted">{service.description}</p>
                </div>
                <ButtonLink href={`/book?service=${service.slug}`} variant="secondary" className="self-start md:self-center">
                  <CalendarCheck className="size-4" aria-hidden="true" /> Book this service
                </ButtonLink>
              </Card>
            </li>
          ))}
        </ul>
      </Container>

      <section className="bg-surface-muted py-16">
        <Container>
          <h2 className="text-center text-2xl font-bold text-ink">How booking works</h2>
          <ol className="mt-10 grid gap-8 sm:grid-cols-3">
            {steps.map(({ icon: Icon, title, text }, index) => (
              <li key={title} className="text-center">
                <span className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary text-white"><Icon className="size-6" aria-hidden="true" /></span>
                <h3 className="mt-4 font-semibold text-ink">{index + 1}. {title}</h3>
                <p className="mt-1 text-sm text-ink-muted">{text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}