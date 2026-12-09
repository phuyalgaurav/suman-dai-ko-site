import { ArrowUpRight } from "lucide-react";
import { InstagramFeed } from "@/components/instagram-feed";
import { MediaPhotos } from "@/components/media-photos";
import { getMedia, pageMetadata } from "@/lib/cms";
import { instagram } from "@/lib/instagram";

export const generateMetadata = () => pageMetadata("media");

export default async function Page() {
  const items = await getMedia();

  return (
    <section className="wrap page-shell media-gallery-page">
      <h1>Photo stories</h1>
      <MediaPhotos />
      <section className="media-photo-notes" id="instagram" aria-labelledby="media-instagram-title">
        <div className="profile-section-heading">
          <h2 id="media-instagram-title">On Instagram</h2>
          <a className="text-link" href={instagram.url} target="_blank" rel="noreferrer">
            {instagram.handle} <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
        <InstagramFeed />
      </section>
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
