import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { services } from "@/content/services";
import { designExamples } from "@/content/work";
import { legalDocs } from "@/content/legal";

export default function sitemap(): MetadataRoute.Sitemap {
  // A lastmod that changes on every deploy is meaningless and gets ignored.
  // Bump this date only when page content actually changes.
  const lastContentChange = new Date("2026-12-25T00:00:00Z");

  const staticRoutes = [
    { path: "", priority: 1, changeFrequency: "weekly" as const },
    { path: "/websites", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/one-page-website", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/web-design-for-trades", priority: 0.8, changeFrequency: "monthly" as const },
    {
      path: "/social-media",
      priority: 0.9,
      changeFrequency: "weekly" as const,
    },
    { path: "/hosting", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/domains", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/work", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.7, changeFrequency: "yearly" as const },
    { path: "/quote", priority: 0.9, changeFrequency: "yearly" as const },
  ];

  return [
    ...staticRoutes.map((route) => ({
      url: `${site.url}${route.path}`,
      lastModified: lastContentChange,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    })),
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      lastModified: lastContentChange,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...designExamples.map((p) => ({
      url: `${site.url}/work/${p.slug}`,
      lastModified: lastContentChange,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
    ...legalDocs.map((d) => ({
      url: `${site.url}/legal/${d.slug}`,
      lastModified: lastContentChange,
      changeFrequency: "yearly" as const,
      priority: 0.3,
    })),
  ];
}
