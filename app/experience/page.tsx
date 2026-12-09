import { ContentImage } from "@/components/content-image";
import { MilestoneTimeline } from "@/components/milestone-timeline";
import { PageHeading } from "@/components/page-heading";
import { ProfileSkills } from "@/components/profile-skills";
import { RichText } from "@/components/rich-text";
import { getExperiences, getPageContent, pageMetadata } from "@/lib/cms";

export const generateMetadata = () => pageMetadata("experience");

export default async function Page() {
  const [items, copy] = await Promise.all([
    getExperiences(),
    getPageContent("experience"),
  ]);
  return (
    <section className="wrap page-shell">
      <PageHeading content={copy} />
      <section className="profile-story-chapter mt-10" aria-labelledby="fieldwork-title">
        <div>
          <h2 className="profile-subheading" id="fieldwork-title">Surveying and municipal mapping</h2>
          <p className="mt-4 leading-relaxed text-muted">
            At Engineering Helpline I joined field visits as a GIS intern and helped prepare maps for Changunarayan and Suryabinayak. The placement combined survey work on site with map preparation.
          </p>
          <Link href="/projects/gis-fieldwork" className="text-link mt-4">
            Read the fieldwork entry <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <ContentImage path="/media/projects/surveying-fieldwork.png"
            alt="Suman Kattel alongside a surveying instrument in the field" className="profile-story-photo" />
          <figcaption>Suman with surveying equipment during fieldwork.</figcaption>
        </figure>
      </section>
      <section className="mt-12" aria-labelledby="milestones-title">
        <h2 className="profile-subheading" id="milestones-title">Major timeline</h2>
        <MilestoneTimeline />
      </section>
      <section className="mt-16 skills-section" id="skills" aria-labelledby="tools-title">
        <h2 className="profile-subheading" id="tools-title">Tools I use</h2>
        <p className="mt-3 max-w-3xl text-muted">I used GIS in my fieldwork internship. My CV lists basic training or familiarity with QGIS, AutoCAD, ETABS, and photo and video editing.</p>
        <ProfileSkills />
      </section>
      {items.length > 0 && (
        <section className="mt-16" aria-labelledby="additional-roles">
          <h2 className="profile-subheading" id="additional-roles">Additional roles</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {items.map((item) => (
              <article className="card" key={item.id}>
                <ContentImage path={item.logo_path} alt={item.logo_alt} />
                <p className="text-sm text-muted">{item.period}</p>
                <h3 className="mt-2 text-xl font-semibold">{item.organization}</h3>
                <p>{item.role}</p>
                <p className="text-sm text-muted">{item.location}</p>
                <p className="mt-3 text-muted">{item.summary}</p>
                {item.details && <RichText value={item.details} />}
              </article>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
