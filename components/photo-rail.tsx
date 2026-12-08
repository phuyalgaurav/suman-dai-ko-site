"use client";

import type { ReactNode } from "react";

export function PhotoRail({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div
      className="project-grid home-photo-rail"
      aria-label={label}
      role="region"
      onFocus={(event) => {
        const rail = event.currentTarget;
        const card = event.target.closest(".project-preview");
        if (card && rail.scrollWidth > rail.clientWidth) {
          card.scrollIntoView({ block: "nearest", inline: "nearest" });
        }
      }}
    >
      {children}
    </div>
  );
}
