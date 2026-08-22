import type { MetadataRoute } from "next";
import { ARENA_CRITERIA } from "@/lib/data/arena-criteria";

/**
 * sitemap.xml.
 *
 * Every route on the public site, including the two pre-launch placeholders —
 * they are real pages with real content, so they belong here. No route is
 * derived from vendor data, because the public site has none.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://arena.qadvantage.io";
  const now = new Date();

  return [
    { url: base, lastModified: now, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/criteria`, lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/methodology`, lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/policy`, lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/rankings`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/reviews`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    ...ARENA_CRITERIA.map((c) => ({
      url: `${base}/criteria/${c.id}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
