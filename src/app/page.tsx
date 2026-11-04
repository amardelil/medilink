import { CtaBanner } from "@/components/home/cta-banner";
import { FeaturedDoctors } from "@/components/home/featured-doctors";
import { Hero } from "@/components/home/hero";
import { ServicesPreview } from "@/components/home/services-preview";
import { TrustStrip } from "@/components/home/trust-strip";
import { getClinicStats, getFeaturedDoctors, getFeaturedServices } from "@/lib/queries";

export const revalidate = 3600;

export default async function Home() {
  const [stats, featuredDoctors, featuredServices] = await Promise.all([
    getClinicStats(), getFeaturedDoctors(4), getFeaturedServices(4),
  ]);

  return (
    <>
      <Hero />
      <TrustStrip stats={stats} />
      <ServicesPreview services={featuredServices} />
      <FeaturedDoctors doctors={featuredDoctors} />
      <CtaBanner />
    </>
  );
}
