import Link from "next/link";
import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { getPosts, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("blog");
export default async function Page() {
  const [items, c] = await Promise.all([getPosts(), getPageContent("blog")]);
  return (
    <section className="wrap py-16">
      <PageHeading content={c} />
      {items.length ? (
        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {items.map((x) => (
            <article className="card" key={x.slug}>
              <ContentImage path={x.cover_image_path} alt={x.cover_alt} />
              {x.published_at && (
                <time
                  className="text-sm text-[#5c6964]"
                  dateTime={x.published_at}
                >
                  {new Date(x.published_at).toLocaleDateString("en-NP", {
                    dateStyle: "long",
                  })}
                </time>
              )}
              <h2 className="mt-2 text-2xl font-semibold">
                <Link href={`/blog/${x.slug}`}>{x.title}</Link>
              </h2>
              <p className="mt-3 text-[#5c6964]">{x.excerpt}</p>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
