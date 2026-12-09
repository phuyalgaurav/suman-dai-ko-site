import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Download,
  Mail, MapPin,
} from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { MediaGallery } from "@/components/media-photos";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { PhotoRail } from "@/components/photo-rail";
import {
  getHomeFeatures, getHomeSections, getLeadership, getPosts, getProjects,
  getSettings, getSocialLinks, getWebsiteContent, mediaUrl, pageMetadata,
} from "@/lib/cms";
import { cvPath, defaultPortrait, previousPortraits } from "@/lib/profile";

export const generateMetadata = () => pageMetadata("home");

function HomeSection({
  id, title, nepali, link, children, className = "",
}: {
  id: string;
  title: string;
  nepali?: string;
  link?: { href: string; label: string };
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`profile-section ${className}`} id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <div className="profile-section-heading">
          <div>
            {nepali && <p className="section-nepali" lang="ne">{nepali}</p>}
            <h2 id={`${id}-title`}>{title}</h2>
          </div>
          {link && <Link className="text-link" href={link.href}>{link.label} <ArrowUpRight size={17} aria-hidden="true" /></Link>}
        </div>
        {children}
      </div>
    </section>
  );
}

export default async function Home() {
  const [settings, socials, projects, leadership, posts, sections, features, copy] = await Promise.all([
    getSettings(), getSocialLinks(), getProjects(true), getLeadership(true),
    getPosts(), getHomeSections(), getHomeFeatures(), getWebsiteContent(),
  ]);
  const portraitPath = settings.portrait_path;
  const portrait = portraitPath && !previousPortraits.includes(portraitPath)
    ? mediaUrl(portraitPath) ?? defaultPortrait
    : defaultPortrait;
  const isFramedPortrait = portrait === defaultPortrait;
  const cv = mediaUrl(settings.cv_path) || cvPath;
  const sectionCopy = (key: string) => copy[`section_${key}`] ?? {};
  const take = <T,>(key: string, items: T[], fallback: number) => {
    const limit = Number(sectionCopy(key).item_limit);
    return items.slice(0, limit > 0 ? limit : fallback);
  };
  const sectionLink = (key: string, href: string, label: string) => ({
    href: sectionCopy(key).link_url || href,
    label: sectionCopy(key).link_label || label,
  });
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.site_name,
    jobTitle: "Civil engineer",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np",
    sameAs: socials.map((item) => item.url),
  };
  const featureLinks = ["#projects", "#leadership", "#media"];
  const biography = settings.biography?.split(/\n\s*\n/).filter(Boolean) ?? [];

  const blocks: Record<string, ReactNode> = {
    hero: (
      <section className="profile-landing" aria-labelledby="profile-name">
        <div className="profile-hero wrap">
          <div className="profile-intro">
            <div className="profile-identity">
              <p className="profile-location"><MapPin size={17} aria-hidden="true" /> Lalitpur, Nepal</p>
              <h1 id="profile-name">{settings.site_name}</h1>
              <p className="hero-nepali" lang="ne">{settings.name_nepali}</p>
              <p className="profile-role">Civil engineer</p>
            </div>
            <p className="profile-summary">
              I supervise construction work at Hamro Samrachana and am pursuing an MSc in Transportation Engineering &amp; Management in Lalitpur.
            </p>
            <div className="profile-actions">
              <Link className="button primary" href={copy.home?.primary_url || "/projects"}>
                {copy.home?.primary_label || "View projects"} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a className="button" href={cv} download="Suman Kattel - CV.pdf">
                <Download size={17} aria-hidden="true" /> Download CV
              </a>
            </div>
          </div>
          <figure className={isFramedPortrait ? "profile-photo profile-photo-framed" : "profile-photo"}>
            {isFramedPortrait ? (
              <>
                <div className="profile-photo-circle">
                  <Image
                    src={portrait}
                    alt="Suman Kattel holding the Nepal flag"
                    width={940}
                    height={1117}
                    loading="eager"
                    fetchPriority="high"
                    sizes="(max-width: 377px) 63vw, (max-width: 660px) 238px, 330px"
                  />
                </div>
                <Image
                  className="profile-photo-foreground"
                  src="/media/profile/suman-kattel-nepal-foreground.webp"
                  alt=""
                  width={940}
                  height={1117}
                  loading="eager"
                  sizes="(max-width: 377px) 63vw, (max-width: 660px) 238px, 330px"
                />
              </>
            ) : (
              <Image
                src={portrait}
                alt={settings.portrait_alt || "Suman Kattel"}
                fill
                loading="eager"
                fetchPriority="high"
                sizes="(max-width: 394px) 76vw, (max-width: 660px) 300px, (max-width: 900px) 40vw, 385px"
              />
            )}
          </figure>
        </div>
      </section>
    ),
    areas: features.length ? (
      <nav className="wrap focus-areas" aria-label={copy.areas?.title || "Areas of work"}>
        {features.map((item, index) => (
          <Link className="focus-area" key={item.id} href={item.link_url || featureLinks[index] || "/about"}>
            <ContentImage path={item.image_path} alt={item.image_alt} className="focus-area-image" sizes="(max-width: 486px) 74vw, (max-width: 660px) 360px, 75px" />
            <div>
              <span>{item.title}</span>
              {item.description && <small>{item.description}</small>}
            </div>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        ))}
      </nav>
    ) : null,
    introduction: biography.length ? (
      <HomeSection id="about" title="Engineering and community" nepali={sectionCopy("introduction").nepali}
        link={sectionLink("introduction", "/about", "More about me")} className="about-section">
        <div className="about-grid">
          <div className="about-copy about-copy-full">
            {biography.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          <p className="about-copy about-copy-mobile">
            I run construction projects at Hamro Samrachana and help make sport more inclusive through Nepal Para Cycling.
          </p>
          <div className="about-links">
            <a href="#timeline">Career timeline <ArrowUpRight size={17} aria-hidden="true" /></a>
            <Link href="/experience#skills">Tools I use <ArrowUpRight size={17} aria-hidden="true" /></Link>
          </div>
        </div>
      </HomeSection>
    ) : null,
    experience: (
      <HomeSection id="timeline" title="Experience and education" nepali={sectionCopy("experience").nepali}
        link={sectionLink("experience", "/experience", "Full timeline")} className="timeline-section">
        <MilestoneTimeline limit={3} />
      </HomeSection>
    ),
    projects: projects.length ? (
      <HomeSection id="projects" title="Selected work" nepali={sectionCopy("projects").nepali}
        link={sectionLink("projects", "/projects", "All projects")} className="project-section">
        <ul className="work-list">
          {take("projects", projects, 4).map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <div>
                  {project.category && <p className="eyebrow">{project.category}</p>}
                  <h3>{project.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
                  <p>{project.excerpt}</p>
                  {project.image && (
                    <ContentImage path={project.image} alt={project.coverAlt} className="profile-story-photo mt-4"
                      sizes="(max-width: 660px) 90vw, 390px" />
                  )}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </HomeSection>
    ) : null,
    leadership: leadership.length ? (
      <HomeSection id="leadership" title={sectionCopy("leadership").title || "Community roles"} nepali={sectionCopy("leadership").nepali}
        link={sectionLink("leadership", "/leadership", "All leadership roles")} className="leadership-section">
        <PhotoRail label="Featured leadership roles">
          {take("leadership", leadership, 4).map((item) => (
            <article className="project-preview leadership-preview" key={item.id}>
              <ContentImage path={item.image_path} alt={item.image_alt} className="project-image" sizes="(max-width: 660px) 80vw, (max-width: 900px) 45vw, 560px" />
              <div className="project-preview-copy">
                <p className="entry-role">{item.role}</p>
                <h3>{item.organization}</h3>
                <p>{item.summary.split("\n\n")[0]}</p>
              </div>
            </article>
          ))}
        </PhotoRail>
      </HomeSection>
    ) : null,
    media: (
      <HomeSection id="media" title="Photo gallery" nepali={sectionCopy("media").nepali}
        link={sectionLink("media", "/media", "View gallery")} className="media-section">
        <MediaGallery />
      </HomeSection>
    ),
    blog: (
      <HomeSection id="writing" title={sectionCopy("blog").title || "Notes and articles"} nepali={sectionCopy("blog").nepali}
        link={sectionLink("blog", "/blog", "All writing")} className="writing-section">
        {posts.length > 0 ? (
          <div className="project-grid writing-grid">
            {take("blog", posts, 3).map((post) => (
              <article className="project-preview" key={post.slug}>
                <Link href={`/blog/${post.slug}`}>
                  <ContentImage path={post.cover_image_path} alt={post.cover_alt} className="project-image" sizes="(max-width: 660px) 96px, (max-width: 900px) 45vw, 380px" />
                  <div className="project-preview-copy">
                    <h3>{post.title} <ArrowUpRight size={19} aria-hidden="true" /></h3>
                    <p>{post.excerpt}</p>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        ) : <p>{sectionCopy("blog").empty_text}</p>}
      </HomeSection>
    ),
    contact: (
      <section className="home-contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap home-contact-inner">
          <div>
            <p className="section-nepali" lang="ne">{sectionCopy("contact").nepali}</p>
            <h2 id="contact-title">{sectionCopy("contact").title || "Start a conversation."}</h2>
            <p>{sectionCopy("contact").description}</p>
          </div>
          <Link className="button primary" href={sectionLink("contact", "/contact", "Contact me").href}>
            <Mail size={18} aria-hidden="true" /> {sectionLink("contact", "/contact", "Contact me").label} <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </section>
    ),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      {sections.map((key) => <div key={key} className={`home-block home-block-${key}`}>{blocks[key]}</div>)}
    </>
  );
}
