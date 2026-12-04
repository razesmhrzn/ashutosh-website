# Publish a blog article with Codex

The blog is intentionally empty until Ashutosh Trade approves a real article. All published content lives in [`lib/blog.ts`](lib/blog.ts). Ask Codex to add or update an article there, then review and deploy the change.

For each article, provide Codex with the approved title, copy, author, publication date, featured image, and any preferred search title or description. Codex should:

1. Put an optimized featured image in `public/assets/blog/` and set its path and descriptive alt text in the article record.
2. Add one `BlogPost` record to `blogPosts` in `lib/blog.ts`. Use a unique, lowercase hyphenated `slug` such as `choosing-washroom-supplies`. Set `publishedAt` to `YYYY-MM-DD`; use the actual publication date. Write a short card `description`, a distinct `seoTitle`, and a concise `metaDescription`.
3. Write the article body using `paragraph`, `heading`, and `list` blocks. Do not insert raw HTML. Check product claims and sources before publication.
4. Run `npm run build` and visit `/blog` plus `/blog/<slug>` to review the card, article, metadata, and layout.

The article automatically appears in newest-first order on `/blog`, gets its own canonical URL and SEO metadata, and is included in `/sitemap.xml`. To unpublish it, remove its record from `blogPosts` and rebuild. Do not add a record for a draft or placeholder article.

Example record shape (documentation only; this is **not** published):

```ts
{
  slug: "example-article-slug",
  title: "Approved article title",
  description: "One or two sentences for the listing card.",
  featuredImage: "/assets/blog/example-article-slug.webp",
  featuredImageAlt: "Description of the actual image",
  publishedAt: "2026-12-04",
  author: "Ashutosh Trade",
  seoTitle: "Approved article title | Ashutosh Trade",
  metaDescription: "A concise description of the article for search results.",
  body: [
    { type: "paragraph", text: "Approved opening paragraph." },
    { type: "heading", text: "Useful subheading" },
    { type: "list", items: ["First point", "Second point"] },
  ],
}
```
