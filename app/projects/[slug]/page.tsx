import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { RichText } from "@/components/rich-text";
import { getProject, mediaUrl, getPageContent } from "@/lib/cms";
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  const image = mediaUrl(project?.og_image_path || project?.cover_image_path);
  return {
    title: project?.seo_title || project?.title || "Project",
    description: project?.seo_description || project?.excerpt,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: image ? { images: [{ url: image }] } : undefined,
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProject(slug);
  if (!project) notFound();
  const copy = await getPageContent("projects");
  const cover = mediaUrl(project.cover_image_path);
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np";
  const breadcrumbs = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: copy.eyebrow,
        item: `${base}/projects`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: project.title,
        item: `${base}/projects/${project.slug}`,
      },
    ],
  };
  return (
    <article className="wrap py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbs).replace(/</g, "\\u003c"),
        }}
      />
      <nav aria-label="Breadcrumb" className="text-sm text-muted">
        <Link className="underline" href="/projects">
          {copy.eyebrow}
        </Link>{" "}
        / {project.title}
      </nav>
      <p className="eyebrow mt-8">{project.category}</p>
      <h1 className="mt-2 text-4xl font-semibold">{project.title}</h1>
      {project.subtitle && (
        <p className="mt-4 text-xl text-muted">{project.subtitle}</p>
      )}
      {project.period_label && (
        <p className="mt-3 text-sm text-muted">{project.period_label}</p>
      )}
      <p className="prose mt-6 max-w-3xl">{project.excerpt}</p>
      {cover && (
        <Image
          className="profile-story-photo mt-8 max-w-4xl"
          src={cover}
          alt={project.cover_alt ?? ""}
          width={1200}
          height={800}
          sizes="(max-width: 660px) 90vw, 896px"
          priority
        />
      )}
      {project.content_json && (
        <div className="mt-8 max-w-3xl">
          <RichText value={project.content_json} />
        </div>
      )}
      {project.external_url && (
        <a
          className="button mt-8"
          href={project.external_url}
          target="_blank"
          rel="noreferrer"
        >
          {copy.external_label}
        </a>
      )}
      {project.project_media.length > 0 && (
        <section className="mt-14" aria-labelledby="project-gallery">
          <h2 id="project-gallery" className="text-2xl font-semibold">
            {copy.gallery_title}
          </h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {[...project.project_media]
              .sort((a, b) => a.sort_order - b.sort_order)
              .map((item) => {
                const source = mediaUrl(item.media_path);
                return source ? (
                  <figure key={item.media_path}>
                    <Image
                      src={source}
                      alt={item.alt_text}
                      width={800}
                      height={600}
                    />
                    {item.caption && (
                      <figcaption className="mt-2 text-sm text-muted">
                        {item.caption}
                      </figcaption>
                    )}
                  </figure>
                ) : null;
              })}
          </div>
        </section>
      )}
    </article>
  );
}
