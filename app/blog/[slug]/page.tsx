import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { getPost, mediaUrl, getSettings, getPageContent } from "@/lib/cms";
import { RichText, richTextWords } from "@/components/rich-text";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPost((await params).slug);
  if (!post) return {};
  const image = mediaUrl(post.og_image_path || post.cover_image_path);
  return {
    title: post.seo_title || post.title,
    description: post.seo_description || post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article" as const,
      title: post.seo_title || post.title,
      description: post.seo_description || post.excerpt,
      publishedTime: post.published_at ?? undefined,
      url: `/blog/${post.slug}`,
      images: image
        ? [{ url: image, alt: post.cover_alt || post.title }]
        : undefined,
    },
    twitter: image
      ? { card: "summary_large_image", images: [image] }
      : undefined,
  };
}
export default async function BlogPost({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPost((await params).slug);
  if (!post) notFound();
  const [settings, copy] = await Promise.all([
    getSettings(),
    getPageContent("blog"),
  ]);
  const words = richTextWords(post.content_json);
  const minutes = Math.max(1, Math.ceil(words / 220));
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.published_at,
    author: { "@type": "Person", name: settings.site_name },
    mainEntityOfPage: `${base}/blog/${post.slug}`,
    image: mediaUrl(post.og_image_path || post.cover_image_path) ?? undefined,
  };
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.eyebrow,
        item: `${base}/blog`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: post.title,
        item: `${base}/blog/${post.slug}`,
      },
    ],
  };
  const cover = mediaUrl(post.cover_image_path);
  return (
    <article className="wrap py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([jsonLd, breadcrumbs]).replace(
            /</g,
            "\\u003c",
          ),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-[#5c6964]">
        <Link className="underline" href="/blog">
          {copy.eyebrow}
        </Link>{" "}
        / {post.title}
      </nav>
      <p className="eyebrow mt-8">{copy.eyebrow}</p>
      <h1 className="mt-3 max-w-4xl text-4xl font-semibold sm:text-5xl">
        {post.title}
      </h1>
      <div className="mt-4 flex gap-3 text-sm text-[#5c6964]">
        <time dateTime={post.published_at ?? undefined}>
          {post.published_at
            ? new Date(post.published_at).toLocaleDateString("en-NP", {
                dateStyle: "long",
              })
            : ""}
        </time>
        <span>
          {minutes} {copy.reading_label}
        </span>
      </div>
      <p className="mt-6 max-w-3xl text-xl text-[#5c6964]">{post.excerpt}</p>
      {cover && post.cover_alt && (
        <Image
          className="mt-10 aspect-[3/2] w-full max-w-4xl object-cover"
          src={cover}
          alt={post.cover_alt}
          width={1200}
          height={800}
          priority
        />
      )}
      <ul className="mt-6 flex flex-wrap gap-3" aria-label="Article tags">
        {post.blog_post_tags.map(
          (item) =>
            item.blog_tags && (
              <li
                className="rounded-full border px-3 py-1 text-sm"
                key={item.blog_tags.slug}
              >
                {item.blog_tags.name}
              </li>
            ),
        )}
      </ul>
      <div className="mt-10 max-w-3xl">
        <RichText value={post.content_json} />
      </div>
    </article>
  );
}
