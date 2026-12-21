import { manufacturingMethods, methodPath, comparePath } from "@/lib/manufacturing";
import { manufacturingLanguage as lang } from "@/lib/manufacturing-site";
import type { MetadataRoute } from "next";
import { portfolioCategories } from "@/lib/content";
import { servicePages } from "@/lib/service-pages";
import { cephe, sartname, metraj } from "@/lib/cephe";
import { siteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/works",
    "/concepts",
    "/services",
    "/about",
    "/fabrication",

    "/contact",
    "/privacy",

  ];

  return [
    ...[cephe, sartname, metraj].map(path => ({
      url: siteUrl + path, lastModified: "2026-12-21", changeFrequency: "monthly" as const, priority: path === cephe ? 0.95 : 0.85
    })),
    { url: `${siteUrl}/works/farmasi-boss-trip`, lastModified: "2026-09-19", changeFrequency: "monthly" as const, priority: 0.85 },
    { url: `${siteUrl}${comparePath(lang)}`, lastModified: "2026-09-13", changeFrequency: "monthly" as const, priority: 0.85 },
    ...manufacturingMethods.map(method => ({ url: `${siteUrl}${methodPath(method, lang)}`, lastModified: ["foam", "tooling"].includes(method.id) ? "2026-12-21" : "2026-09-13", changeFrequency: "monthly" as const, priority: 0.9 })),
    ...staticRoutes.map((route) => ({
      url: `${siteUrl}${route}`,
      lastModified: ["", "/services", "/contact"].includes(route) ? "2026-12-21" : undefined,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.8
    })),
    ...portfolioCategories.map((category) => ({
      url: `${siteUrl}/works/${category.slug}`,
      lastModified: ["cnc-manufacturing-processes", "historical-thematic-environments"].includes(category.slug) ? "2026-12-21" : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.7
    })),
    ...servicePages.map((service) => ({
      url: `${siteUrl}/${service.slug}`,
      lastModified: ["rolyef-ve-mimari-dekor", "cnc-strafor-isleme", "eps-xps-cnc-isleme"].includes(service.slug) ? "2026-12-21" : undefined,
      changeFrequency: "monthly" as const,
      priority: 0.85
    }))
  ];
}
