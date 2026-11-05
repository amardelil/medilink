import { CtaBanner } from "@/components/home/cta-banner";
import { EmergencyButton } from "@/components/home/emergency-button";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { SpecialistsPreview } from "@/components/home/specialists-preview";
import { StatsStrip } from "@/components/home/stats-strip";
import { Testimonials } from "@/components/home/testimonials";

export const metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <StatsStrip />
      <Features />
      <SpecialistsPreview />
      <CtaBanner />
      <Testimonials />
      <EmergencyButton />
    </>
  );
}