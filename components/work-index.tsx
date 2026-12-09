import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ContentImage } from "./content-image";

type WorkEntry = {
  slug: string;
  title: string;
  category: string | null;
  excerpt: string;
  image: string | null;
  coverAlt: string | null;
};

export function WorkIndex({ entries, heading: Heading = "h2" }: {
  entries: WorkEntry[];
  heading?: "h2" | "h3";
}) {
  return (
    <ul className="work-index">
      {entries.map((entry) => (
        <li key={entry.slug}>
          <Link className="work-index-link" href={`/projects/${entry.slug}`}>
            <div>
              {entry.category && <p className="eyebrow">{entry.category}</p>}
              <Heading>{entry.title}</Heading>
              <p className="work-index-excerpt">{entry.excerpt}</p>
            </div>
            {entry.image && (
              <ContentImage path={entry.image} alt={entry.coverAlt} className="work-index-photo"
                sizes="(max-width: 520px) 84px, 176px" />
            )}
            <ArrowRight className="work-index-arrow" size={19} aria-hidden="true" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
