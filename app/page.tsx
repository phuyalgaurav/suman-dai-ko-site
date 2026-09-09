import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, ExternalLink } from "lucide-react";
import { Section } from "@/components/section";
import { ContentImage } from "@/components/content-image";
import { HeroMotion } from "@/components/hero-motion";
import {
  getExperiences,
  getHomeSections,
  getHomeFeatures,
  getLeadership,
  getMedia,
  getPosts,
  getProjects,
  getSettings,
  getWebsiteContent,
  getSocialLinks,
  mediaUrl,
  pageMetadata,
} from "@/lib/cms";
export const generateMetadata = () => pageMetadata("home");
export default async function Home() {
  const [
    experiences,
    leadership,
    projects,
    media,
    posts,
    sections,
    features,
    settings,
    copy,
    socials,
  ] = await Promise.all([
    getExperiences(true),
    getLeadership(true),
    getProjects(true),
    getMedia(true),
    getPosts(true),
    getHomeSections(),
    getHomeFeatures(),
    getSettings(),
    getWebsiteContent(),
    getSocialLinks(),
  ]);
  const h = copy.home ?? {};
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np";
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: settings.site_name,
      email: settings.public_email
        ? `mailto:${settings.public_email}`
        : undefined,
      address: settings.location,
      sameAs: socials.map((x) => x.url),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: settings.site_name,
      url: base,
    },
  ];
  const background = mediaUrl(h.image_path);
  const portrait = mediaUrl(settings.portrait_path);
  const cvPath = mediaUrl(settings.cv_path);
  const limit = <T,>(items: T[], key: string) => {
    const n = Number(copy[`section_${key}`]?.item_limit);
    return n > 0 ? items.slice(0, n) : items;
  };
  const blocks: Record<string, React.ReactNode> = {
    hero: (
      <section className="hero">
        <div
          className="hero-backdrop"
          aria-hidden="true"
          style={{ position: "absolute" }}
        >
          {background && (
            <Image
              src={background}
              alt=""
              fill
              priority
              quality={75}
              sizes="100vw"
            />
          )}
          <div className="hero-shade" />
          <div className="hero-blueprint-grid" />
          <HeroMotion />
        </div>
        <div
          className="hero-grid wrap"
          style={!portrait ? { gridTemplateColumns: "1fr" } : undefined}
        >
          <div className="hero-copy">
            <p className="eyebrow">{h.eyebrow}</p>
            <p className="nepali-line" lang="ne">
              {h.nepali}
            </p>
            <h1 className="hero-title">
              {h.title?.split("\n").map((line, index) => (
                <span className="title-line" key={index}>
                  <span>{line}</span>
                </span>
              ))}
            </h1>
            <p className="hero-positioning">{h.positioning}</p>
            <p className="hero-description">{h.description}</p>
            <div className="hero-actions">
              {h.primary_label && h.primary_url && (
                <Link className="button primary" href={h.primary_url}>
                  {h.primary_label}
                  <ArrowRight size={16} />
                </Link>
              )}
              {h.secondary_label && h.secondary_url && (
                <Link className="button" href={h.secondary_url}>
                  {h.secondary_label}
                </Link>
              )}
            </div>
            {cvPath && (
              <div
                className="hero-cv-actions"
                role="group"
                aria-label="Curriculum vitae"
              >
                <a className="hero-cv-link" href={cvPath} download>
                  <Download size={15} aria-hidden="true" />
                  {settings.cv_download_label || "Download CV"}
                </a>
                <a
                  className="hero-cv-link"
                  href={cvPath}
                  target="_blank"
                  rel="noreferrer"
                >
                  <ExternalLink size={15} aria-hidden="true" />
                  {settings.cv_view_label || "View CV"}
                </a>
              </div>
            )}
          </div>
          {portrait && (
            <figure className="hero-centered-portrait">
              <Image
                src={portrait}
                alt={settings.portrait_alt ?? ""}
                width={390}
                height={357}
                priority
              />
              <figcaption>
                <strong>{settings.site_name}</strong>
                <span>{h.portrait_caption}</span>
              </figcaption>
            </figure>
          )}
        </div>
      </section>
    ),
    areas: features.length ? (
      <section className="discipline-strip wrap" aria-label={copy.areas?.title}>
        {features.map((item) => (
          <article
            key={item.id}
            style={
              !item.image_path ? { gridTemplateColumns: "1fr" } : undefined
            }
          >
            <ContentImage
              path={item.image_path}
              alt={item.image_alt}
              className="aspect-[3/2] w-full object-cover"
            />
            <div>
              <p>{item.eyebrow}</p>
              <h2>
                {item.link_url ? (
                  <Link href={item.link_url}>{item.title}</Link>
                ) : (
                  item.title
                )}
              </h2>
              {item.description && <p>{item.description}</p>}
            </div>
          </article>
        ))}
      </section>
    ) : null,
    introduction: null,
    experience: experiences.length ? (
      <div className="grid gap-8 md:grid-cols-2">
        {limit(experiences, "experience").map((x) => (
          <article className="card" key={x.id}>
            <ContentImage path={x.logo_path} alt={x.logo_alt} />
            <p className="text-sm text-[#5c6964]">{x.period}</p>
            <h3 className="mt-2 text-xl font-semibold">{x.organization}</h3>
            <p>{x.role}</p>
            {x.location && (
              <p className="text-sm text-[#5c6964]">{x.location}</p>
            )}
            <p className="mt-3 text-[#5c6964]">{x.summary}</p>
          </article>
        ))}
      </div>
    ) : null,
    projects: projects.length ? (
      <div className="grid gap-8 md:grid-cols-2">
        {limit(projects, "projects").map((x) => (
          <article className="card" key={x.slug}>
            <ContentImage path={x.image} alt={x.coverAlt} />
            <h3 className="text-xl font-semibold">
              <Link href={`/projects/${x.slug}`}>{x.title}</Link>
            </h3>
            <p className="mt-3 text-[#5c6964]">{x.excerpt}</p>
            {copy.section_projects?.item_link_label && (
              <Link
                className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-[#175c53]"
                href={`/projects/${x.slug}`}
              >
                {copy.section_projects.item_link_label}
                <ArrowRight size={15} />
              </Link>
            )}
          </article>
        ))}
      </div>
    ) : null,
    leadership: leadership.length ? (
      <div className="grid gap-8 md:grid-cols-2">
        {limit(leadership, "leadership").map((x) => (
          <article key={x.id} className="card">
            <ContentImage path={x.image_path} alt={x.image_alt} />
            <p className="text-sm text-[#5c6964]">{x.period}</p>
            <h3 className="mt-2 text-xl font-semibold">
              {x.external_url ? (
                <a href={x.external_url} target="_blank" rel="noreferrer">
                  {x.organization}
                </a>
              ) : (
                x.organization
              )}
            </h3>
            <p>{x.role}</p>
            <p className="mt-3 text-[#5c6964]">{x.summary}</p>
          </article>
        ))}
      </div>
    ) : null,
    media: media.length ? (
      <div className="grid gap-8 md:grid-cols-2">
        {limit(media, "media").map((x) => (
          <article className="card" key={x.id}>
            <ContentImage path={x.thumbnail_path} alt={x.thumbnail_alt} />
            <p className="eyebrow">{x.type}</p>
            <h3 className="mt-2 text-xl font-semibold">
              {x.external_url ? (
                <a href={x.external_url} target="_blank" rel="noreferrer">
                  {x.title}
                </a>
              ) : (
                x.title
              )}
            </h3>
            {x.date && (
              <time className="text-sm" dateTime={x.date}>
                {x.date}
              </time>
            )}
            <p className="mt-3 text-[#5c6964]">{x.description}</p>
          </article>
        ))}
      </div>
    ) : null,
    blog: posts.length ? (
      <div className="grid gap-8 md:grid-cols-3">
        {limit(posts, "blog").map((x) => (
          <article className="card" key={x.slug}>
            <ContentImage path={x.cover_image_path} alt={x.cover_alt} />
            <h3 className="text-xl font-semibold">
              <Link href={`/blog/${x.slug}`}>{x.title}</Link>
            </h3>
            <p className="mt-3 text-[#5c6964]">{x.excerpt}</p>
          </article>
        ))}
      </div>
    ) : (
      <p>{copy.section_blog?.empty_text}</p>
    ),
    contact: null,
  };
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <div className="homepage-flow">
        {sections.map((key) => {
          if (key === "hero" || key === "areas")
            return <div key={key}>{blocks[key]}</div>;
          const c = copy[`section_${key}`];
          if (!c) return null;
          if (!blocks[key] && !["introduction", "contact"].includes(key))
            return null;
          return (
            <div className="content-section" key={key}>
              <Section
                label={c.eyebrow ?? ""}
                labelNepali={c.nepali ?? ""}
                title={c.title ?? ""}
              >
                {c.description && (
                  <p className="mb-6 max-w-3xl whitespace-pre-line text-lg leading-8 text-[#5c6964]">
                    {c.description}
                  </p>
                )}
                {blocks[key]}
                {c.link_label && c.link_url && (
                  <Link className="button mt-6" href={c.link_url}>
                    {c.link_label}
                    <ArrowRight size={16} />
                  </Link>
                )}
              </Section>
            </div>
          );
        })}
      </div>
    </>
  );
}
