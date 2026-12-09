import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { getLeadership, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("leadership");
export default async function Page() {
  const [items, c] = await Promise.all([
    getLeadership(),
    getPageContent("leadership"),
  ]);
  return (
    <section className="wrap page-shell">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.id}>
              {x.image_path && (
                <figure className="mb-5">
                  <ContentImage path={x.image_path} alt={x.image_alt} className="profile-story-photo" />
                  {x.image_path.includes("bia-rally") && (
                    <figcaption className="mt-2 text-sm text-muted">BIA Four Wheel Scooter Rally, Kathmandu · December 2026</figcaption>
                  )}
                </figure>
              )}
              <p className="text-sm text-muted">{x.period}</p>
              <h2 className="mt-2 text-xl font-semibold">
                {x.external_url ? (
                  <a href={x.external_url} target="_blank" rel="noreferrer">
                    {x.organization}
                  </a>
                ) : (
                  x.organization
                )}
              </h2>
              <p>{x.role}</p>
              <p className="mt-3 whitespace-pre-line leading-relaxed text-muted">{x.summary}</p>
              {x.image_path?.includes("bia-rally") && (
                <Link className="text-link mt-4" href="/blog/bia-scooter-rally-2026">
                  Read about the rally <ArrowUpRight size={17} aria-hidden="true" />
                </Link>
              )}
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
      <section className="profile-story-chapter mt-14" aria-labelledby="local-programs-title">
        <div>
          <h2 className="profile-subheading" id="local-programs-title">Community work in Imadol</h2>
          <p className="mt-4 leading-relaxed text-muted">
            Suman took part in a neighbourhood clean-up with Mahalaxmi Jaguruk Yuba Club and joined blood donation and cultural programs with FRENZ of Imadol Youth Club. He also helped run a painting event and speech competition with Imadol CWISS Club.
          </p>
          <Link className="text-link mt-4" href="/projects/local-programs">
            Read about the local programs <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
        <figure>
          <ContentImage path="/media/projects/local-program.png"
            alt="Suman Kattel and another participant hold a plaque at a program" className="profile-story-photo" />
          <figcaption>Suman at a community program in Bagmati.</figcaption>
        </figure>
      </section>
    </section>
  );
}
