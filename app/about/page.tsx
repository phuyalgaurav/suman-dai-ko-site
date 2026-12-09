import Link from "next/link";
import { ArrowUpRight, Download } from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { getSettings, getPageContent, mediaUrl, pageMetadata } from "@/lib/cms";
import { PageHeading } from "@/components/page-heading";
import { cvPath, defaultPortrait } from "@/lib/profile";

export const generateMetadata = () => pageMetadata("about");

const chapters = [
  {
    title: "On construction sites",
    text: "I founded Hamro Samrachana and work as managing director and project supervisor. My project experience includes a renovation in Harisiddhi, Lalitpur, and steel structure work in Thimi, Bhaktapur.",
    href: "/projects/hamro-samrachana",
    label: "Construction supervision",
  },
  {
    title: "From surveying to transport",
    text: "During my internship at Engineering Helpline, I joined field visits and helped prepare maps for Changunarayan and Suryabinayak. At Everest Engineering College, I studied the equipment at Panauti Hydropower and shared an upgrade report with the project office. I’m now studying Transportation Engineering & Management at Universal Engineering & Science College in Lalitpur.",
    href: "/experience",
    label: "Experience and education",
    image: "/media/projects/surveying-fieldwork.png",
    alt: "Suman Kattel beside a yellow surveying instrument",
    caption: "Suman with surveying equipment during fieldwork.",
  },
  {
    title: "Sport and local programs",
    text: "As treasurer of the Nepal Para Cycling Association, I help put on events and look after parts of the financial and administrative work. In 2024, I helped start the Bagmati Skating & Skateboarding Association. In Imadol, my community work has also included blood donation, a clean-up campaign, and youth activities.",
    href: "/leadership",
    label: "Community roles",
    image: "leadership/bia-rally-treasurer-cover.webp",
    alt: "Suman Kattel stands with other attendees at the BIA scooter rally",
    caption: "At the BIA Four Wheel Scooter Rally in Kathmandu, December 2026.",
  },
] as const;

export default async function Page() {
  const [settings, c] = await Promise.all([
    getSettings(),
    getPageContent("about"),
  ]);
  return (
    <article className="wrap page-shell">
      <div className="profile-story-intro">
        <div>
          <PageHeading content={c} />
          {settings.biography && (
            <p className="mt-5 max-w-xl whitespace-pre-line text-lg leading-relaxed text-muted">{settings.biography}</p>
          )}
          <a className="button mt-5" href={mediaUrl(settings.cv_path) ?? cvPath} download>
            <Download size={18} aria-hidden="true" /> Download CV
          </a>
        </div>
        <figure>
          <ContentImage path={defaultPortrait} alt="Suman Kattel outdoors holding the flag of Nepal"
            className="profile-story-portrait" priority sizes="(max-width: 660px) 76vw, 370px" />
        </figure>
      </div>
      <div className="profile-story-chapters">
        {chapters.map((chapter) => (
          <section className="profile-story-chapter" key={chapter.title}>
            <div>
              <h2 className="profile-subheading">{chapter.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{chapter.text}</p>
              <Link href={chapter.href} className="text-link mt-4">
                {chapter.label} <ArrowUpRight size={17} aria-hidden="true" />
              </Link>
            </div>
            {"image" in chapter && (
              <figure>
                <ContentImage path={chapter.image} alt={chapter.alt} className="profile-story-photo" />
                <figcaption>{chapter.caption}</figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
