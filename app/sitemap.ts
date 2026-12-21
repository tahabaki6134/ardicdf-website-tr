import type { MetadataRoute } from "next";
import { allPages, pageLocales, pagePath, languageAlternates } from "@/lib/i18n/routes";
import { siteOrigin, internationalOrigin } from "@/lib/i18n/locales";

export default function sitemap(): MetadataRoute.Sitemap {
  return allPages
    .filter(page => pageLocales(page).includes("tr") && !["selection", "contact"].includes(page.kind))
    .map(page => ({
      url: siteOrigin + pagePath("tr", page),
      lastModified: "2026-12-21",
      changeFrequency: page.kind === "home" ? "weekly" as const : "monthly" as const,
      priority: page.kind === "home" ? 1 : page.kind === "method" ? 0.9 : 0.7,
      alternates: {
        languages: Object.fromEntries(Object.entries(languageAlternates(page))
          .map(([lang, path]) => [lang, (lang === "tr" ? siteOrigin : internationalOrigin) + path]))
      }
    }));
}
