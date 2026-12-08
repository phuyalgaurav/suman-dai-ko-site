"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useRef, useState } from "react";

export type GalleryPhoto = {
  src: string;
  alt: string;
  caption?: string;
};

export function PhotoCarousel({
  label,
  photos,
}: {
  label: string;
  photos: GalleryPhoto[];
}) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [active, setActive] = useState(0);
  const multiple = photos.length > 1;

  function goTo(index: number) {
    const rail = track.current;
    const slide = rail?.children[index] as HTMLElement | undefined;
    if (rail && slide) {
      rail.scrollTo({ left: slide.offsetLeft, behavior: "auto" });
      setActive(index);
    }
  }

  return (
    <div className="photo-carousel" role="region" aria-label={label}>
      <div
        className="photo-carousel-track"
        id={trackId}
        ref={track}
        tabIndex={multiple ? 0 : undefined}
        onScroll={(event) => {
          const rail = event.currentTarget;
          const slideWidth = rail.firstElementChild?.getBoundingClientRect().width;
          if (slideWidth) setActive(Math.min(photos.length - 1, Math.max(0, Math.round(rail.scrollLeft / slideWidth))));
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            goTo(active + (event.key === "ArrowLeft" ? -1 : 1));
          }
        }}
      >
        {photos.map(({ src, alt, caption }, index) => (
          <figure className="photo-carousel-slide" key={`${src}-${index}`}>
            <div className="photo-carousel-image">
              <Image src={src} alt={alt} fill sizes="(max-width: 660px) 90vw, 900px" />
            </div>
            {caption && <figcaption>{caption}</figcaption>}
          </figure>
        ))}
      </div>
      {multiple && (
        <div className="photo-carousel-controls">
          <button className="icon-button" type="button" aria-label="Previous photo" aria-controls={trackId}
            disabled={active === 0} onClick={() => goTo(active - 1)}>
            <ChevronLeft size={21} aria-hidden="true" />
          </button>
          <span aria-live="polite" aria-atomic="true">{active + 1} / {photos.length}</span>
          <button className="icon-button" type="button" aria-label="Next photo" aria-controls={trackId}
            disabled={active === photos.length - 1} onClick={() => goTo(active + 1)}>
            <ChevronRight size={21} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
