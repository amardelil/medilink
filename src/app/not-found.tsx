import { SiteShell } from "@/components/layout/site-shell";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
export default function NotFound() {
  return (
    <SiteShell>
      <Container as="section" className="py-24 text-center">
        <p className="text-sm font-semibold text-primary">404</p>
        <h1 className="mt-3 text-4xl font-bold text-ink">Page not found</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-muted">We couldn&apos;t find what you were looking for. It may have moved, or the link may be incorrect.</p>
        <ButtonLink href="/doctors" className="mt-8">Browse our doctors</ButtonLink>
      </Container>
    </SiteShell>
  );
}