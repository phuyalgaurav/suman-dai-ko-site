import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { getProjects, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("projects");
export default async function Page() {
  const [items, c] = await Promise.all([
    getProjects(),
    getPageContent("projects"),
  ]);
  return (
    <section className="wrap py-16">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.slug}>
              <ContentImage path={x.image} alt={x.coverAlt} />
              {x.category && <p className="eyebrow mb-2">{x.category}</p>}
              <h2 className="text-xl font-semibold">
                <Link href={`/projects/${x.slug}`}>{x.title}</Link>
              </h2>
              <p className="mt-3 text-muted">{x.excerpt}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
