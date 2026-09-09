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
    <section className="wrap py-16">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.id}>
              <ContentImage path={x.image_path} alt={x.image_alt} />
              <p className="text-sm text-[#5c6964]">{x.period}</p>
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
              <p className="mt-3 text-[#5c6964]">{x.summary}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
