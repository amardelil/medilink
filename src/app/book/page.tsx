import type { Metadata } from "next";
import { Suspense } from "react";
import { PhoneCall } from "lucide-react";
import { BookingForm } from "@/components/booking/booking-form";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { getBookingOptions } from "@/lib/queries";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = { title: "Book an Appointment", description: "Request an appointment with one of our doctors in under two minutes." };
export const revalidate = 3600;

function FormSkeleton() {
  return <div aria-busy="true" aria-label="Loading booking form" className="space-y-6">{[0, 1, 2, 3].map((i) => <div key={i} className="h-12 animate-pulse rounded-xl bg-surface-muted" />)}</div>;
}

export default async function BookPage() {
  const { doctors, services } = await getBookingOptions();
  return (
    <Container as="section" className="py-16 lg:py-24">
      <SectionHeading as="h1" eyebrow="Book online" title="Request your appointment" description="Tell us who you'd like to see and when. We'll call to confirm your slot." />
      <div className="mt-10 grid gap-8 lg:grid-cols-3">
        <Card className="p-6 sm:p-8 lg:col-span-2">
          {doctors.length > 0 ? (
            <Suspense fallback={<FormSkeleton />}><BookingForm doctors={doctors} services={services} /></Suspense>
          ) : <p className="text-ink-muted">Online booking is unavailable right now. Please call us.</p>}
        </Card>
        <aside className="space-y-6">
          <Card>
            <h2 className="text-lg font-semibold text-ink">What happens next</h2>
            <ol className="mt-4 list-decimal space-y-3 pl-5 text-sm text-ink-muted marker:font-semibold marker:text-primary">
              <li>You get a reference number straight away.</li>
              <li>Our team calls you to confirm the exact time.</li>
              <li>You visit, and we take it from there.</li>
            </ol>
          </Card>
          <Card className="flex items-start gap-3">
            <PhoneCall className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden="true" />
            <div className="text-sm">
              <p className="font-semibold text-ink">Prefer to call?</p>
              <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`} className="text-primary hover:underline">{siteConfig.phone}</a>
            </div>
          </Card>
        </aside>
      </div>
    </Container>
  );
}