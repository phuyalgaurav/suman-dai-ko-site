import { ArrowUpRight } from "lucide-react";
import { MediaPhotos } from "@/components/media-photos";
import { getMedia, pageMetadata } from "@/lib/cms";

export const generateMetadata = () => pageMetadata("media");

export default async function Page() {
  const items = await getMedia();

  return (
    <section className="wrap py-16 media-gallery-page">
      <h1>Field and community photos</h1>
      <MediaPhotos />
      {items.length ? (
        <details className="media-archive" id="archive">
          <summary>Videos and programs archive</summary>
          <ul>
            {items.map((item) => (
              <li key={item.id}>
                <h2>
                  {item.external_url ? (
                    <a className="text-link" href={item.external_url} target="_blank" rel="noreferrer">
                      {item.title} <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                  ) : item.title}
                </h2>
                {item.date && <time dateTime={item.date}>{item.date}</time>}
                {item.description && <p>{item.description}</p>}
              </li>
            ))}
          </ul>
        </details>
      ) : null}
    </section>
  );
}
