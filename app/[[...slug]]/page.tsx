import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteClient } from "@/components/site-client";
import { categoryBySlug, mainRoutes, routeMeta } from "@/lib/site-data";
import { blogPostBySlug } from "@/lib/blog";
import { siteUrl } from "@/lib/site-url";

type PageProps = { params: Promise<{ slug?: string[] }> };

function resolvePath(slug?:string[]) { return slug?.length ? `/${slug.join("/")}` : "/"; }
function isValid(pathname:string) { return mainRoutes.includes(pathname) || (pathname.startsWith("/products/") && !!categoryBySlug[pathname.replace("/products/","")]) || (pathname.startsWith("/blog/") && !!blogPostBySlug[pathname.replace("/blog/","")]); }

export async function generateMetadata({params}:PageProps):Promise<Metadata> {
  const {slug}=await params; const pathname=resolvePath(slug); const post=pathname.startsWith("/blog/") ? blogPostBySlug[pathname.slice(6)] : undefined; const meta=post ? {title:post.seoTitle,description:post.metaDescription} : routeMeta(pathname);
  return { title:meta.title, description:meta.description, alternates:{canonical:pathname}, openGraph:{title:meta.title,description:meta.description,type:post?"article":"website",locale:"en_NP",siteName:"Ashutosh Trade",...(post?{publishedTime:post.publishedAt,images:[{url:post.featuredImage,alt:post.featuredImageAlt}]}:{})} };
}

export default async function Page({params}:PageProps) {
  const {slug}=await params; const pathname=resolvePath(slug); if(!isValid(pathname))notFound();
  const post=pathname.startsWith("/blog/") ? blogPostBySlug[pathname.slice(6)] : undefined;
  const articleStructuredData = post ? {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.metaDescription,
    image: [`${siteUrl}${post.featuredImage}`],
    datePublished: post.publishedAt,
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: "Ashutosh Trade", logo: { "@type": "ImageObject", url: `${siteUrl}/assets/ashutosh-trade-logo.png` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": `${siteUrl}${pathname}` },
    inLanguage: "en-NP",
  } : null;
  return <>{articleStructuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(articleStructuredData)}}/>}<SiteClient pathname={pathname}/></>;
}
