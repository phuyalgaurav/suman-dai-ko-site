import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { mediaUrl } from "@/lib/cms";
import { ContentImage } from "./content-image";
import { PhotoCarousel } from "./photo-carousel";

const trainingPhotos = [
  {
    src: "/media/fcan/certificate.webp",
    alt: "Suman Kattel and two representatives hold a certificate beneath the FCAN sign",
    caption: "Certificate presentation after two days of e-GP training.",
  },
  {
    src: "/media/fcan/discussion.webp",
    alt: "Suman speaks into a microphone among participants seated at laptops",
    caption: "Taking part in the classroom discussion.",
  },
  {
    src: "/media/fcan/programme.webp",
    alt: "Projected title slide for the Electronic Government Procurement System User Onboarding Training Programme",
    caption: "An introduction to Nepal’s electronic government procurement system.",
  },
  {
    src: "/media/fcan/presentation.webp",
    alt: "Suman receives his certificate from a presenter in front of the training screen",
    caption: "Receiving my certificate at FCAN.",
  },
  {
    src: "/media/fcan/fcan.webp",
    alt: "Suman seated beneath the Federation of Contractors’ Associations of Nepal sign",
    caption: "At the Federation of Contractors’ Associations of Nepal.",
  },
];

function TrainingCarousel() {
  return <PhotoCarousel label="FCAN e-GP training photos" photos={trainingPhotos} />;
}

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

export function MediaGallery() {
  return (
    <div className="media-preview-story">
      <TrainingCarousel />
      <div>
        <p className="eyebrow">December 2026</p>
        <h3><Link href="/media#fcan-training">FCAN e-GP Training</Link></h3>
        <p>Two days of learning, collaboration, and new perspectives!</p>
      </div>
    </div>
  );
}

function RallyCarousel() {
  const gallery = rallyPhotos.flatMap(({ path, alt, caption }) => {
    const src = mediaUrl(path);
    return src ? [{ src, alt, caption }] : [];
  });
  return <PhotoCarousel label="BIA scooter rally photos" photos={gallery} />;
}

export function MediaPhotos() {
  return (
    <>
      <section className="media-story" id="fcan-training" aria-labelledby="training-title">
        <div className="media-story-intro">
          <p className="eyebrow">December 2026</p>
          <h2 id="training-title">FCAN e-GP Training</h2>
          <p>Two days of learning, collaboration, and new perspectives! Grateful to FCAN for organizing an insightful EGP Training.</p>
          <p>#EGPTraining #FCAN #kattelkochalpal</p>
        </div>
        <TrainingCarousel />
      </section>
      <section className="media-story" id="rally-photos" aria-labelledby="rally-photos-title">
        <div className="media-story-intro">
          <p className="eyebrow">Kathmandu · December 3, 2026</p>
          <h2 id="rally-photos-title">BIA Four Wheel Scooter Rally</h2>
          <p>Riders gathered at Bhrikutimandap to mark the International Day of Persons with Disabilities.</p>
          <Link className="text-link" href={rallyArticle}>Read Suman’s account <ArrowUpRight size={17} aria-hidden="true" /></Link>
        </div>
        <RallyCarousel />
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
