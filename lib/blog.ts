import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content/blog");

export type RelatedService = {
  label: string;
  href: string;
};

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  metaTitle?: string;
  metaDescription?: string;
  date: string;
  author: string;
  image?: string;
  imageAlt?: string;
  relatedServices: RelatedService[];
  /** "custom" = the post has its own page in app/blog/<slug>/ (see getMdxPostSlugs). */
  layout?: "custom";
};

export type BlogFaq = { q: string; a: string };

export type BlogPost = BlogPostMeta & {
  content: string;
  /** Optional `faqs` front matter: feeds the post's FAQPage schema. Keep the same questions in the post body. */
  faqs: BlogFaq[];
};

function parseFaqs(data: Record<string, unknown>): BlogFaq[] {
  const raw = data.faqs;
  if (!Array.isArray(raw)) return [];
  return raw.filter(
    (f): f is BlogFaq => !!f && typeof f === "object" && typeof (f as BlogFaq).q === "string" && typeof (f as BlogFaq).a === "string",
  );
}

function getMdxFiles(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs
    .readdirSync(postsDirectory)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));
}

function parseRelatedServices(data: Record<string, unknown>): RelatedService[] {
  const raw = data.relatedServices;
  if (!Array.isArray(raw)) return [];

  return raw
    .map((item) => {
      if (
        item &&
        typeof item === "object" &&
        "label" in item &&
        "href" in item &&
        typeof (item as RelatedService).label === "string" &&
        typeof (item as RelatedService).href === "string"
      ) {
        return item as RelatedService;
      }
      return null;
    })
    .filter((item): item is RelatedService => item !== null);
}

/** Every post, for the blog list and sitemap. */
export function getPostSlugs(): string[] {
  return getMdxFiles().map((file) => file.replace(/\.mdx?$/, ""));
}

/**
 * Posts drawn by app/blog/[slug] from their MDX body. A post with `layout: custom` in its front
 * matter has its own page at app/blog/<slug>/page.tsx; its .mdx file only feeds the blog list.
 */
export function getMdxPostSlugs(): string[] {
  return getPostSlugs().filter((slug) => getPostBySlug(slug).layout !== "custom");
}

export function getPostBySlug(slug: string): BlogPost {
  const fullPathMdx = path.join(postsDirectory, `${slug}.mdx`);
  const fullPathMd = path.join(postsDirectory, `${slug}.md`);
  const fullPath = fs.existsSync(fullPathMdx) ? fullPathMdx : fullPathMd;
  const fileContents = fs.readFileSync(fullPath, "utf8");
  const { data, content } = matter(fileContents);

  return {
    slug,
    title: data.title as string,
    description: data.description as string,
    metaTitle: typeof data.metaTitle === "string" ? data.metaTitle : undefined,
    metaDescription: typeof data.metaDescription === "string" ? data.metaDescription : undefined,
    date: data.date as string,
    author: data.author as string,
    image: typeof data.image === "string" ? data.image : undefined,
    imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
    relatedServices: parseRelatedServices(data as Record<string, unknown>),
    layout: data.layout === "custom" ? "custom" : undefined,
    content,
    faqs: parseFaqs(data as Record<string, unknown>),
  };
}

export function getAllPosts(): BlogPostMeta[] {
  return getPostSlugs()
    .map((slug) => {
      const post = getPostBySlug(slug);
      return {
        slug: post.slug,
        title: post.title,
        description: post.description,
        date: post.date,
        author: post.author,
        image: post.image,
        imageAlt: post.imageAlt,
        relatedServices: post.relatedServices,
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}
