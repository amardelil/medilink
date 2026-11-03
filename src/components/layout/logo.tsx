import Link from "next/link";
import { HeartPulse } from "lucide-react";
import { siteConfig } from "@/lib/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-ring"
      aria-label={`${siteConfig.name} home`}
    >
      <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-white">
        <HeartPulse className="size-5" aria-hidden="true" />
      </span>
      <span className="font-heading text-xl font-bold tracking-tight text-ink">
        {siteConfig.name}
      </span>
    </Link>
  );
}
