// Share image for each MDX blog post: same design as the on-page thumbnail (see lib/blog-og.tsx).
import { BLOG_OG_SIZE, renderBlogOgImage } from "@/lib/blog-og";
import { getMdxPostSlugs, getPostBySlug } from "@/lib/blog";

export const dynamic = "force-static";
export const size = BLOG_OG_SIZE;
export const contentType = "image/png";
export const alt = "PixelPro Studios blog post";

export function generateStaticParams() {
  return getMdxPostSlugs().map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return renderBlogOgImage(getPostBySlug(slug).title, slug);
}
