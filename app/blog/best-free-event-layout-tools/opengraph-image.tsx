// Share image for this post: same design as every other blog post (lib/blog-og.tsx).
import { BLOG_OG_SIZE, renderBlogOgImage } from "@/lib/blog-og";
import { getPostBySlug } from "@/lib/blog";

export const dynamic = "force-static";
export const size = BLOG_OG_SIZE;
export const contentType = "image/png";
export const alt = "Seven event layout tools compared";

export default async function Image() {
  return renderBlogOgImage(getPostBySlug("best-free-event-layout-tools").title, "best-free-event-layout-tools");
}
