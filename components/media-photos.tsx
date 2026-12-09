import { mediaUrl } from "@/lib/cms";
import { PhotoCarousel } from "./photo-carousel";

const photos = [
  {
    path: "projects/local-programs/bia-rally-community-cover.webp",
    alt: "Suman Kattel and other attendees stand in front of the seated audience at the BIA scooter rally",
    caption: "The gathering on the International Day of Persons with Disabilities, December 3, 2026.",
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

export function MediaPhotos() {
  const gallery = photos.flatMap(({ path, alt, caption }) => {
    const src = mediaUrl(path);
    return src ? [{ src, alt, caption }] : [];
  });

  return <PhotoCarousel label="Photos from the field and community events" photos={gallery} />;
}
