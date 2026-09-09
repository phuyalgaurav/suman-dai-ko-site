import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { getMedia, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("media");
export default async function Page() {
  const [items, c] = await Promise.all([getMedia(), getPageContent("media")]);
  return (
    <section className="wrap py-16">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.id}>
              <ContentImage path={x.thumbnail_path} alt={x.thumbnail_alt} />
              <p className="eyebrow">{x.type}</p>
              <h2 className="mt-2 text-xl font-semibold">
                {x.external_url ? (
                  <a href={x.external_url} target="_blank" rel="noreferrer">
                    {x.title}
                  </a>
                ) : (
                  x.title
                )}
              </h2>
              {x.date && <time dateTime={x.date}>{x.date}</time>}
              <p className="mt-3 text-[#5c6964]">{x.description}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
