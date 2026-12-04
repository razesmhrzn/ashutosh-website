/** Published posts live here. Add approved articles to this array to publish them. */
export type BlogBlock =
  | { type: "paragraph"; text: string }
  | { type: "heading"; text: string }
  | { type: "list"; items: string[] };

export type BlogPost = {
  slug: string;
  title: string;
  description: string;
  featuredImage: string;
  featuredImageAlt: string;
  publishedAt: string; // YYYY-MM-DD
  author: string;
  seoTitle: string;
  metaDescription: string;
  body: BlogBlock[];
};

// There are no approved articles yet. See BLOG.md before adding a post.
export const blogPosts: BlogPost[] = [];

export const publishedBlogPosts = [...blogPosts].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const blogPostBySlug = Object.fromEntries(
  publishedBlogPosts.map(post => [post.slug, post]),
) as Record<string, BlogPost>;
