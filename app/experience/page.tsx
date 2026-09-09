import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { RichText } from "@/components/rich-text";
import { getExperiences, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("experience");
export default async function Page() {
  const [items, c] = await Promise.all([
    getExperiences(),
    getPageContent("experience"),
  ]);
  return (
    <section className="wrap py-16">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.id}>
              <ContentImage path={x.logo_path} alt={x.logo_alt} />
              <p className="text-sm text-[#5c6964]">{x.period}</p>
              <h2 className="mt-2 text-xl font-semibold">{x.organization}</h2>
              <p>{x.role}</p>
              <p className="text-sm text-[#5c6964]">{x.location}</p>
              <p className="mt-3 text-[#5c6964]">{x.summary}</p>
              {x.details && <RichText value={x.details} />}
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
