import { HeartPulse } from "lucide-react";
import { CountUp } from "@/components/motion/count-up";
import { Reveal } from "@/components/motion/reveal";
import { Container } from "@/components/ui/container";

export const metadata = { robots: { index: false, follow: false } };

export default function MotionCheckPage() {
  return (
    <Container as="section" className="py-16">
      <h1 className="text-3xl font-bold text-ink">Motion check</h1>
      <p className="mt-2 text-ink-muted">Temporary page. Scroll down slowly.</p>
      
      <div className="h-[110vh]" aria-hidden="true" />
      
      <div className="grid gap-6 sm:grid-cols-3">
        {[0, 150, 300].map((delay) => (
          <Reveal key={delay} delay={delay}>
            <div className="rounded-card border border-line bg-white p-8 text-center shadow-card">Reveal, {delay} ms delay</div>
          </Reveal>
        ))}
      </div>
      
      <div className="mt-24 flex flex-wrap items-center gap-12">
        {/* Pure CSS pulse animation instead of Lottie */}
        <div className="relative flex size-24 items-center justify-center">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary opacity-20"></span>
          <span className="relative inline-flex size-16 items-center justify-center rounded-full bg-primary text-white">
            <HeartPulse className="size-8" />
          </span>
        </div>
        
        <p className="font-heading text-5xl font-bold text-primary"><CountUp value={8} /></p>
        <p className="font-heading text-5xl font-bold text-primary"><CountUp value={1200} suffix="+" /></p>
      </div>
      
      <div className="h-[40vh]" aria-hidden="true" />
    </Container>
  );
}