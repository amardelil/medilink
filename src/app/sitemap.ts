import type { MetadataRoute } from "next";
import { getDoctorSlugs } from "@/lib/queries";
import { getSiteUrl } from "@/lib/site-url";

export const revalidate = 3600;
const staticRoutes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 }, { path: "/doctors", priority: 0.9 }, { path: "/services", priority: 0.8 },
  { path: "/book", priority: 0.8 }, { path: "/contact", priority: 0.5 },
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = getSiteUrl();
  const doctorSlugs = await getDoctorSlugs();
  const url = (path: string) => new URL(path, base).toString();
  return [
    ...staticRoutes.map(({ path, priority }) => ({ url: url(path), priority })),
    ...doctorSlugs.map(({ slug }) => ({ url: url(`/doctors/${slug}`), priority: 0.7 })),
  ];
}