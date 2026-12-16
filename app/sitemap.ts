import type { MetadataRoute } from "next";
import { categories } from "@/lib/site-data";
import { publishedBlogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages = ["/", "/about-us", "/products", "/blog", "/resources", "/contact"];
  const categoryPages = categories.map(category => `/products/${category.slug}`);

  const pageEntries = [...staticPages, ...categoryPages].map(pathname => ({
    url: `${siteUrl}${pathname}`,
    changeFrequency: "monthly" as const,
    priority: pathname === "/" ? 1 : 0.8,
  }));

  // blogPosts is the source of truth for approved, publicly accessible articles.
  // Keep this derived from publishedBlogPosts so new published articles appear
  // automatically and unpublished/private content is not included.
  const blogEntries = publishedBlogPosts.map(post => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(`${post.publishedAt}T00:00:00Z`),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Protect the XML output from duplicate URLs if content is added twice.
  return [...pageEntries, ...blogEntries].filter(
    (entry, index, entries) => entries.findIndex(candidate => candidate.url === entry.url) === index,
  );
}
