import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      // Public pages, product categories, blog articles, images and framework
      // assets remain crawlable so search engines can render the site.
      allow: "/",
      // Keep non-public endpoints and likely future private areas out of search.
      disallow: ["/api/", "/admin/", "/dashboard/", "/preview/", "/draft/"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
