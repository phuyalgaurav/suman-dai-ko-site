import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Download,
  MapPin,
  Play,
} from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { InstagramFeed } from "@/components/instagram-feed";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { ProfileSkills } from "@/components/profile-skills";
import { getProjects, getSettings, getSocialLinks, mediaUrl, pageMetadata } from "@/lib/cms";
import { cvPath, defaultPortrait, instagram, legacyPortrait } from "@/lib/profile";

export const generateMetadata = () => pageMetadata("home");

export default async function Home() {
  const [settings, socials, projects] = await Promise.all([
    getSettings(),
    getSocialLinks(),
    getProjects(true),
  ]);
  const portraitPath = settings.portrait_path;
  const portrait = portraitPath && portraitPath !== legacyPortrait
    ? mediaUrl(portraitPath) ?? defaultPortrait
    : defaultPortrait;
  const post = instagram.latestPost;
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: settings.site_name,
    jobTitle: "Civil engineer",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://sumankattel.com.np",
    sameAs: socials.map((item) => item.url),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <section className="profile-hero wrap" aria-labelledby="profile-name">
        <div className="profile-intro">
          <p className="profile-location"><MapPin size={16} aria-hidden="true" /> Lalitpur, Nepal</p>
          <h1 id="profile-name">{settings.site_name}</h1>
          <p className="profile-role">Civil engineer &amp;<br className="hidden sm:block" /> community organizer</p>
          <p className="profile-summary">
            I lead construction projects at Hamro Samrachana and help grow inclusive sport through the Nepal Para Cycling Association.
          </p>
          <div className="profile-actions">
            <Link className="button primary" href="/contact">
              Get in touch <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
            <a className="button" href={cvPath} download="Suman Kattel - CV.pdf">
              <Download size={17} aria-hidden="true" /> Download CV
            </a>
          </div>
          <a className="profile-scroll" href="#timeline">
            <ArrowDown size={16} aria-hidden="true" /> Explore my journey
          </a>
        </div>
        <figure className="profile-photo">
          <Image
            src={portrait}
            alt={portrait === defaultPortrait ? "Suman Kattel outdoors in Nepal" : settings.portrait_alt || "Suman Kattel"}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(max-width: 740px) 90vw, 470px"
          />
        </figure>
      </section>

      <section className="profile-section timeline-section" id="timeline" aria-labelledby="timeline-title">
        <div className="wrap">
          <div className="profile-section-heading">
            <h2 id="timeline-title">Major timeline</h2>
            <p>Construction, transport engineering, and community leadership.</p>
          </div>
          <MilestoneTimeline limit={5} />
          <div className="profile-section-end">
            <Link className="button" href="/experience">See the full timeline <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="profile-section wrap" id="skills" aria-labelledby="skills-title">
        <div className="profile-section-heading">
          <h2 id="skills-title">Skills &amp; tools</h2>
        </div>
        <ProfileSkills />
      </section>

      {projects.length > 0 && (
        <section className="profile-section project-section" aria-labelledby="work-title">
          <div className="wrap">
            <div className="profile-section-heading">
              <h2 id="work-title">Selected work</h2>
              <Link className="text-link" href="/projects">All projects <ArrowUpRight size={17} aria-hidden="true" /></Link>
            </div>
            <div className="project-grid">
              {projects.slice(0, 2).map((project) => (
                <article className="project-preview" key={project.slug}>
                  <Link href={`/projects/${project.slug}`}>
                    <ContentImage path={project.image} alt={project.coverAlt} className="project-image" />
                    <div className="project-preview-copy">
                      <h3>{project.title} <ArrowUpRight size={19} aria-hidden="true" /></h3>
                      <p>{project.excerpt}</p>
                    </div>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="profile-section wrap social-section" id="instagram" aria-labelledby="instagram-title">
        <div className="profile-section-heading">
          <h2 id="instagram-title">On Instagram</h2>
          <a className="text-link" href={instagram.url} target="_blank" rel="noreferrer">
            {instagram.handle} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <article className="social-post">
          <a
            href={post.url}
            target="_blank"
            rel="noreferrer"
            className="social-thumbnail"
            aria-label="Watch 110 days of morning walks on Instagram"
          >
            <Image src={post.thumbnail} alt="Suman Kattel walking outdoors" fill sizes="(max-width: 600px) 90vw, 240px" />
            <span className="social-play"><Play size={21} aria-hidden="true" /></span>
          </a>
          <div className="social-copy">
            <time dateTime={post.date}>{post.dateLabel}</time>
            <h3>{post.title}</h3>
            <a className="text-link" href={post.url} target="_blank" rel="noreferrer">
              Watch the reel <ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
        </article>
        <InstagramFeed />
      </section>
    </>
  );
}
