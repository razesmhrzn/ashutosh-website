import type { MetadataRoute } from "next";
import { categories } from "@/lib/site-data";
import { publishedBlogPosts } from "@/lib/blog";
import { siteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["/", "/about-us", "/products", "/blog", "/contact", ...categories.map(category => `/products/${category.slug}`)];
  return [
    ...pages.map(pathname => ({ url: `${siteUrl}${pathname}`, changeFrequency: "monthly" as const, priority: pathname === "/" ? 1 : 0.8 })),
    ...publishedBlogPosts.map(post => ({ url: `${siteUrl}/blog/${post.slug}`, lastModified: new Date(`${post.publishedAt}T00:00:00Z`), changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
