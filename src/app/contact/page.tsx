import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/contact/inquiry-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Contact Us", description: "Questions about our services or doctors? Send us a message or visit us." };

export default function ContactPage() {
  const details = [
    { icon: MapPin, label: "Address", value: siteConfig.address },
    { icon: Phone, label: "Phone", value: siteConfig.phone, href: `tel:${siteConfig.phone.replace(/\s/g, "")}` },
    { icon: Mail, label: "Email", value: siteConfig.email, href: `mailto:${siteConfig.email}` },
  ];

  return (
    <Container as="section" className="py-16 lg:py-24">
      <SectionHeading as="h1" eyebrow="Contact" title="We'd love to hear from you" description="Questions about a service or a doctor? Send a message and we'll reply." />
      <div className="mt-10 grid gap-8 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <ul className="space-y-5">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                  <div className="text-sm">
                    <p className="font-semibold text-ink">{label}</p>
                    {href ? <a href={href} className="text-ink-muted hover:text-primary">{value}</a> : <p className="text-ink-muted">{value}</p>}
                  </div>
                </li>
              ))}
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div className="text-sm">
                  <p className="font-semibold text-ink">Opening hours</p>
                  {siteConfig.hours.map((slot) => <p key={slot.days} className="text-ink-muted">{slot.days}: {slot.time}</p>)}
                </div>
              </li>
            </ul>
          </Card>
        </div>
        <Card className="p-6 sm:p-8 lg:col-span-3"><InquiryForm /></Card>
      </div>
    </Container>
  );
}