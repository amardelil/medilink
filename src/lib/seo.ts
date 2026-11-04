import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";
type PageSeo = { title: string; description: string; path: string };
export function buildMetadata({ title, description, path }: PageSeo): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: "website", siteName: siteConfig.name, locale: "en_US", url: path, title: fullTitle, description },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 0 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}