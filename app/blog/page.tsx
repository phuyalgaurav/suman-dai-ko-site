import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentImage } from "@/components/content-image";
import { PageHeading } from "@/components/page-heading";
import { getPosts, getPageContent, pageMetadata } from "@/lib/cms";
export const generateMetadata = () => pageMetadata("blog");
export default async function Page() {
  const [items, c] = await Promise.all([getPosts(), getPageContent("blog")]);
  return (
    <section className="wrap page-shell">
      <PageHeading content={c} />
      {items.length ? (
        <div className="writing-index mt-8 grid gap-6 md:grid-cols-2">
          {items.map((x) => (
            <article key={x.slug}>
              <Link href={`/blog/${x.slug}`} className="writing-index-link">
              <ContentImage path={x.cover_image_path} alt={x.cover_alt} className="profile-story-photo" />
              <div className="writing-index-copy">
              {x.published_at && (
                <time
                  className="text-sm text-muted"
                  dateTime={x.published_at}
                >
                  {new Date(x.published_at).toLocaleDateString("en-NP", {
                    dateStyle: "long",
                  })}
                </time>
              )}
              <h2 className="mt-2 text-xl font-semibold">
                {x.title} <ArrowRight size={18} aria-hidden="true" />
              </h2>
              <p className="mt-3 text-muted">{x.excerpt}</p>
              </div>
              </Link>
            </article>
          ))}
        </div>
      ) : (
        <p className="mt-8">{c.empty_text}</p>
      )}
    </section>
  );
}
