import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import CTA from "@/components/CTASection";
import BlogPostMotion from "@/components/blog/BlogPostMotion";
import MdxContent from "@/components/blog/MdxContent";
import { EditorialThumbnail } from "@/components/blog/EditorialThumbnail";
import JsonLd, {
  blogPostingJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
} from "@/components/JsonLd";
import { getMdxPostSlugs, getPostBySlug } from "@/lib/blog";
import { pageMetadata } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getMdxPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  try {
    const post = getPostBySlug(slug);
    // share image made at build time by ./opengraph-image.tsx (same design as the on-page thumbnail)
    const ogImage = `/blog/${slug}/opengraph-image`;
    return {
      ...pageMetadata({
        title: post.metaTitle ?? post.title,
        description: post.metaDescription ?? post.description,
        path: `/blog/${slug}`,
        type: "article",
        ogImage,
      }),
      openGraph: {
        ...pageMetadata({
          title: post.metaTitle ?? post.title,
          description: post.metaDescription ?? post.description,
          path: `/blog/${slug}`,
          type: "article",
          ogImage,
        }).openGraph,
        type: "article",
        publishedTime: post.date,
        authors: [post.author],
      },
    };
  } catch {
    return {
      title: "Blog",
    };
  }
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-SG", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const slugs = getMdxPostSlugs();

  if (!slugs.includes(slug)) {
    notFound();
  }

  const post = getPostBySlug(slug);

  return (
    <>
      <JsonLd
        data={blogPostingJsonLd({
          title: post.title,
          description: post.description,
          slug: post.slug,
          date: post.date,
          author: post.author,
          image: post.image,
        })}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${slug}` },
        ])}
      />
      {post.faqs.length > 0 ? (
        <JsonLd data={faqPageJsonLd(post.faqs.map((f) => ({ question: f.q, answer: f.a })))} />
      ) : null}
      <main className="min-h-screen pt-32 pb-16 px-4 md:px-8 bg-gradient-to-b from-brand-black from-70% to-brand-silver/10">
        <BlogPostMotion>
          <Link
            href="/blog/"
            className="inline-block text-sm uppercase tracking-wide text-brand-silver hover:text-brand-off-white transition-colors mb-10"
          >
            ← Back to Blog
          </Link>

          <header className="mb-12 space-y-4">
            <time
              dateTime={post.date}
              className="text-sm text-brand-silver/80 font-sans tracking-wide"
            >
              {formatDate(post.date)}
            </time>
            <h1 className="text-4xl md:text-6xl font-display font-bold text-brand-off-white leading-tight">
              {post.title}
            </h1>
            <p className="text-lg md:text-xl font-light text-brand-off-white/80 leading-relaxed">
              {post.description}
            </p>
            <p className="text-sm text-brand-silver/70">{post.author}</p>
          </header>

          <EditorialThumbnail title={post.title} slug={slug} className="mb-12 rounded-2xl border border-white/5" />

          {post.image && (
            <div className="relative mb-12 mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-white/5">
              <Image
                src={post.image}
                alt={post.imageAlt ?? post.title}
                width={590}
                height={740}
                className="h-auto w-full"
                priority
              />
            </div>
          )}

          <article>
            <MdxContent source={post.content} />
          </article>

          {post.relatedServices.length > 0 && (
            <aside className="mt-16 pt-10 border-t border-white/10">
              <h2 className="text-sm uppercase tracking-wide text-brand-silver mb-4">
                Related services
              </h2>
              <ul className="flex flex-wrap gap-x-6 gap-y-2">
                {post.relatedServices.map((service) => (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="text-brand-off-white hover:text-brand-silver transition-colors underline underline-offset-4 decoration-white/20 hover:decoration-brand-silver"
                    >
                      {service.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </BlogPostMotion>
      </main>
      <CTA />
    </>
  );
}
