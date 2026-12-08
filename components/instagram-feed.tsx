"use client";

import { useState } from "react";
import { Instagram } from "lucide-react";
import { instagram } from "@/lib/profile";

export function InstagramFeed() {
  const [showFeed, setShowFeed] = useState(false);

  return (
    <>
      <button
        aria-controls="instagram-feed"
        aria-expanded={showFeed}
        className="button"
        onClick={() => setShowFeed(!showFeed)}
        type="button"
      >
        <Instagram aria-hidden="true" size={17} />
        {showFeed ? "Hide Instagram feed" : "Show Instagram feed"}
      </button>
      <div id="instagram-feed" hidden={!showFeed}>
        {showFeed && (
          <iframe
            className="instagram-frame"
            src={`${instagram.url}embed/`}
            title="Latest public posts by Suman Kattel on Instagram"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        )}
      </div>
    </>
  );
}
