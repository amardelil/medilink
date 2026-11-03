import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";
import { DesktopLinks, MobileMenu } from "@/components/layout/nav-client";
import { navItems } from "@/lib/site";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Logo />
        <nav aria-label="Primary" className="flex items-center gap-2">
          <DesktopLinks items={navItems} />
          <ButtonLink href="/book" size="sm" className="ml-2 hidden md:inline-flex">
            Book appointment
          </ButtonLink>
          <MobileMenu items={navItems} />
        </nav>
      </Container>
    </header>
  );
}
