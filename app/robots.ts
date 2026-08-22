import type { MetadataRoute } from "next";

/**
 * Everything on the public site is meant to be found. The two pre-launch
 * placeholders are real pages that say plainly nothing has been rated yet, so
 * there is nothing to hide from a crawler.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://arena.qadvantage.io/sitemap.xml",
  };
}
