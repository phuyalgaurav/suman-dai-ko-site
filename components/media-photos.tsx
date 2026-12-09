import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mediaUrl } from "@/lib/cms";
import { ContentImage } from "./content-image";
import { PhotoCarousel } from "./photo-carousel";

const rallyArticle = "/blog/bia-scooter-rally-2026";
const rallyPhotos = [
  {
    path: "projects/local-programs/bia-rally-community-cover.webp",
    alt: "Suman Kattel and other attendees stand in front of the seated audience at the BIA scooter rally",
    caption: "Suman, at left, stands with attendees during the rally.",
  },
  {
    path: "blog/bia-scooter-rally-2026/scooters-at-the-start.webp",
    alt: "Participants lined up on their scooters at the BIA rally",
    caption: "Riders line up for the BIA Four Wheel Scooter Rally at Bhrikutimandap, Kathmandu.",
  },
  {
    path: "blog/bia-scooter-rally-2026/rally-cover.webp",
    alt: "Suman Kattel seated in front of the BIA scooter rally banner",
    caption: "Suman at the third BIA Four Wheel Scooter Rally.",
  },
  {
    path: "blog/bia-scooter-rally-2026/with-another-attendee.webp",
    alt: "Suman Kattel and another rally attendee standing outdoors",
    caption: "Suman with a fellow attendee at the scooter rally.",
  },
];

const otherPhotos = [
  {
    path: "/media/projects/surveying-fieldwork.png",
    alt: "Suman Kattel beside a surveying instrument in the field",
    caption: "Suman with surveying equipment during fieldwork.",
  },
  {
    path: "/media/projects/local-program.png",
    alt: "Suman Kattel and another participant hold a plaque at a program",
    caption: "A moment from a community program in Bagmati.",
  },
  {
    path: "/media/leadership/skating-association.png",
    alt: "Members of the Bagmati Skating and Skateboarding Association gathered behind a banner",
    caption: "The first general assembly of the Bagmati Skating & Skateboarding Association.",
  },
];

export function MediaPreview() {
  const { path, alt } = rallyPhotos[1];

  return (
    <Link className="media-preview-story" href="/media#rally-photos">
      <ContentImage path={path} alt={alt} className="media-preview-photo"
        sizes="(max-width: 660px) 90vw, 700px" />
      <div>
        <p className="eyebrow">Kathmandu · December 2026</p>
        <h3>BIA Four Wheel Scooter Rally</h3>
        <span className="text-link">See the rally photos <ArrowUpRight size={17} aria-hidden="true" /></span>
      </div>
    </Link>
  );
}

export function MediaPhotos() {
  const gallery = rallyPhotos.flatMap(({ path, alt, caption }) => {
    const src = mediaUrl(path);
    return src ? [{ src, alt, caption }] : [];
  });

  return (
    <>
      <section className="media-story" id="rally-photos" aria-labelledby="rally-photos-title">
        <div className="media-story-intro">
          <p className="eyebrow">Kathmandu · December 3, 2026</p>
          <h2 id="rally-photos-title">BIA Four Wheel Scooter Rally</h2>
          <p>Riders gathered at Bhrikutimandap to mark the International Day of Persons with Disabilities.</p>
          <Link className="text-link" href={rallyArticle}>Read Suman’s account <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <PhotoCarousel label="BIA scooter rally photos" photos={gallery} />
      </section>
      <section className="media-photo-notes" aria-labelledby="photo-notes-title">
        <h2 id="photo-notes-title">From the field and the community</h2>
        <div className="media-photo-grid">
          {otherPhotos.map(({ path, alt, caption }) => (
            <figure key={path}>
              <ContentImage path={path} alt={alt} className="media-note-photo"
                sizes="(max-width: 600px) 90vw, (max-width: 900px) 43vw, 370px" />
              <figcaption>{caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
