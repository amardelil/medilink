import { CtaBanner } from "@/components/home/cta-banner";
import { EmergencyButton } from "@/components/home/emergency-button";
import { Features } from "@/components/home/features";
import { Hero } from "@/components/home/hero";
import { SpecialistsPreview } from "@/components/home/specialists-preview";
import { StatsStrip } from "@/components/home/stats-strip";
import { TechnologySection } from "@/components/home/technology-section";
import { Testimonials } from "@/components/home/testimonials";

export const metadata = { alternates: { canonical: "/" } };
export const revalidate = 3600;

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <div className="border-t border-slate-200"><StatsStrip /></div>
      <div className="border-t border-slate-200"><Features /></div>
      <div className="border-t border-slate-200"><SpecialistsPreview /></div>
      <div className="border-t border-slate-200"><TechnologySection /></div>
      <CtaBanner />
      <div className="border-t border-slate-200"><Testimonials /></div>
      <EmergencyButton />
    </div>
  );
}