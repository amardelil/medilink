import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

export default function Home() {
  return (
    <Container as="section" className="space-y-12 py-16">
      <SectionHeading
        as="h1"
        eyebrow="Design system"
        title="Calm, clear, clinical-but-warm"
        description="Temporary showcase page. Phase 3 replaces it with the real landing page."
      />

      <div className="flex flex-wrap gap-3">
        <ButtonLink href="/book" size="lg">Book appointment</ButtonLink>
        <Button variant="secondary" size="lg">Secondary</Button>
        <Button variant="ghost" size="lg">Ghost</Button>
        <Button disabled>Disabled</Button>
      </div>

      <div className="flex flex-wrap gap-2">
        <Badge>Neutral</Badge>
        <Badge variant="primary">Cardiology</Badge>
        <Badge variant="success">Confirmed</Badge>
        <Badge variant="warning">Pending</Badge>
        <Badge variant="danger">Cancelled</Badge>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {["General Medicine", "Pediatrics", "Cardiology"].map((name) => (
          <Card key={name} interactive>
            <h3 className="text-lg font-semibold">{name}</h3>
            <p className="mt-2 text-ink-muted">
              Body copy in slate-600 on white for comfortable AA contrast.
            </p>
          </Card>
        ))}
      </div>
    </Container>
  );
}
