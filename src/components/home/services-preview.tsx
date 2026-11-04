import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ServiceIcon } from "@/components/ui/service-icon";
import { ButtonLink } from "@/components/ui/button";
import type { FeaturedService } from "@/lib/queries";

export function ServicesPreview({ services }: { services: FeaturedService[] }) {
  if (services.length === 0) return null;
  return (
    <section className="py-20 bg-slate-50">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-12">
          <SectionHeading eyebrow="Our services" title="Complete care under one roof" description="From routine check-ups to specialist treatment." />
          <ButtonLink href="/services" variant="ghost" className="self-start sm:self-auto">All services <ArrowRight className="size-4" /></ButtonLink>
        </div>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.id}>
              <Card interactive className="relative h-full bg-white">
                <span className="flex size-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                  <ServiceIcon name={service.icon} className="size-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-ink">
                  <Link href={`/services#${service.slug}`} className="after:absolute after:inset-0">{service.name}</Link>
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{service.summary}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
