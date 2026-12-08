import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Download, Facebook, Instagram, Linkedin,
  Mail, MapPin,
} from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { InstagramFeed } from "@/components/instagram-feed";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { ProfileSkills } from "@/components/profile-skills";
import { PhotoRail } from "@/components/photo-rail";
import {
  getHomeFeatures, getHomeSections, getLeadership, getMedia, getPosts, getProjects,
  getSettings, getSocialLinks, getWebsiteContent, mediaUrl, pageMetadata,
} from "@/lib/cms";
import { instagram } from "@/lib/instagram";
import { cvPath, defaultPortrait, previousPortraits } from "@/lib/profile";

export const generateMetadata = () => pageMetadata("home");

const socialIcons = {
  Facebook,
  Instagram,
  LinkedIn: Linkedin,
};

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
  const [settings, socials, projects, leadership, media, posts, sections, features, copy] = await Promise.all([
    getSettings(), getSocialLinks(), getProjects(true), getLeadership(true), getMedia(true),
    getPosts(), getHomeSections(), getHomeFeatures(), getWebsiteContent(),
  ]);
  const portraitPath = settings.portrait_path;
  const portrait = portraitPath && !previousPortraits.includes(portraitPath)
    ? mediaUrl(portraitPath) ?? defaultPortrait
    : defaultPortrait;
  const isFramedPortrait = portrait === defaultPortrait;
  const cv = mediaUrl(settings.cv_path) || cvPath;
  const blueHour = "/media/hero/survey-hydropower-blue-hour.png";
  const nightLandscape = mediaUrl(copy.home?.image_path) || blueHour;
  const dayLandscape = nightLandscape === blueHour
    ? "/media/hero/survey-hydropower-daylight.webp"
    : nightLandscape;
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
      <section className="hero-scene" aria-labelledby="profile-name">
        <Image className="hero-landscape" src={dayLandscape} alt="" fill sizes="100vw" />
        <div className="hero-reading-scrim" aria-hidden="true" />
        <div className="hero-night-layer" aria-hidden="true">
          <Image className="hero-landscape" src={nightLandscape} alt="" fill sizes="100vw" />
        </div>
        <div className="hero-light" aria-hidden="true" />
        <div className="profile-hero wrap">
          <div className="profile-intro">
            <div className="profile-identity">
              <p className="profile-location"><MapPin size={17} aria-hidden="true" /> Lalitpur, Nepal</p>
              <h1 id="profile-name">{settings.site_name}</h1>
              <p className="hero-nepali" lang="ne">{settings.name_nepali}</p>
              <p className="profile-role">Civil engineer &amp; community organizer</p>
            </div>
            <p className="profile-summary">
              I lead construction projects at Hamro Samrachana and support inclusive sport through the Nepal Para Cycling Association.
            </p>
            <div className="profile-actions">
              <Link className="button primary" href={copy.home?.primary_url || "/projects"}>
                {copy.home?.primary_label || "View projects"} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
              <a className="button" href={cv} download="Suman Kattel - CV.pdf">
                <Download size={17} aria-hidden="true" /> Download CV
              </a>
            </div>
            <nav className="hero-social" aria-label="Social profiles">
              {socials.map((item) => {
                const Icon = socialIcons[item.label as keyof typeof socialIcons] || ArrowUpRight;
                return (
                  <a key={item.url} href={item.url} target="_blank" rel="noreferrer">
                    <Icon size={17} aria-hidden="true" /> {item.label}
                  </a>
                );
              })}
            </nav>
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
                    sizes="(max-width: 394px) 76vw, (max-width: 660px) 300px, (max-width: 900px) 40vw, 410px"
                  />
                </div>
                <Image
                  className="profile-photo-foreground"
                  src="/media/profile/suman-kattel-nepal-foreground.webp"
                  alt=""
                  width={940}
                  height={1117}
                  loading="eager"
                  sizes="(max-width: 394px) 76vw, (max-width: 660px) 300px, (max-width: 900px) 40vw, 410px"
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
        <div className="wrap hero-bottom">
          <a className="profile-scroll" href="#timeline"><ArrowDown size={16} aria-hidden="true" /> Explore my journey</a>
          <Link className="profile-scroll hero-contact" href="/contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></Link>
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
            <a href="#skills">Skills &amp; tools <ArrowUpRight size={17} aria-hidden="true" /></a>
            <a href="#instagram">Recent Instagram posts <ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
        </div>
      </HomeSection>
    ) : null,
    experience: (
      <>
        <HomeSection id="timeline" title="Major timeline" nepali={sectionCopy("experience").nepali}
          link={sectionLink("experience", "/experience", "Full timeline")} className="timeline-section">
          <MilestoneTimeline limit={4} />
        </HomeSection>
        <HomeSection id="skills" title="Skills &amp; tools" className="skills-section">
          <ProfileSkills />
        </HomeSection>
      </>
    ),
    projects: projects.length ? (
      <HomeSection id="projects" title="Selected work" nepali={sectionCopy("projects").nepali}
        link={sectionLink("projects", "/projects", "All projects")} className="project-section">
        <PhotoRail label="Featured projects">
          {take("projects", projects, 4).map((project) => (
            <article className="project-preview" key={project.slug}>
              <Link href={`/projects/${project.slug}`}>
                <ContentImage path={project.image} alt={project.coverAlt} className="project-image" sizes="(max-width: 660px) 80vw, (max-width: 900px) 45vw, 560px" />
                <div className="project-preview-copy">
                  <h3>{project.title} <ArrowUpRight size={20} aria-hidden="true" /></h3>
                  <p>{project.excerpt}</p>
                </div>
              </Link>
            </article>
          ))}
        </PhotoRail>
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
                <p>{item.summary}</p>
              </div>
            </article>
          ))}
        </PhotoRail>
      </HomeSection>
    ) : null,
    media: (
      <>
        <HomeSection id="instagram" title="On Instagram"
          link={{ href: instagram.url, label: instagram.handle }} className="social-section">
          <InstagramFeed />
        </HomeSection>
        {media.length > 0 && (
          <HomeSection id="media" title={sectionCopy("media").title || "Media and programs"} nepali={sectionCopy("media").nepali}
            link={sectionLink("media", "/media", "All media")} className="media-section">
            <PhotoRail label="Featured media">
              {take("media", media, 4).map((item) => (
                <article className="project-preview media-preview" key={item.id}>
                  <ContentImage path={item.thumbnail_path} alt={item.thumbnail_alt} className="project-image" sizes="(max-width: 660px) 80vw, (max-width: 900px) 45vw, 560px" />
                  <div className="project-preview-copy">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    {item.external_url && (
                      <a className="text-link" href={item.external_url} target="_blank" rel="noreferrer">
                        View media <ArrowUpRight size={16} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </PhotoRail>
          </HomeSection>
        )}
      </>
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
