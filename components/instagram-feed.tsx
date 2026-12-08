"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Instagram, Play } from "lucide-react";
import { instagramFallback, type InstagramPost } from "@/lib/instagram";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "Asia/Kathmandu",
});

function InstagramCard({ post, repeat = false }: { post: InstagramPost; repeat?: boolean }) {
  const [failed, setFailed] = useState(false);
  const backup = instagramFallback.find((item) => item.id === post.id);
  const thumbnail = failed ? backup?.thumbnail : post.thumbnail;
  return (
    <a
      className="carousel-card"
      href={post.url}
      target="_blank"
      rel="noreferrer"
      aria-label={`${post.caption} on Instagram`}
      data-post={post.id}
      data-repeat={repeat || undefined}
      aria-hidden={repeat || undefined}
      tabIndex={repeat ? -1 : undefined}
    >
      <div className="carousel-image">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(max-width: 660px) 73vw, (max-width: 900px) 43vw, 380px"
            unoptimized={thumbnail.startsWith("https:")}
            onError={() => setFailed(true)}
          />
        ) : <Instagram size={40} aria-hidden="true" />}
        <span className="carousel-type">
          {post.kind === "reel" ? <Play size={14} aria-hidden="true" /> : <Instagram size={14} aria-hidden="true" />}
          {post.kind === "reel" ? "Reel" : "Post"}
        </span>
      </div>
      <span className="carousel-caption">
        <time dateTime={post.publishedAt}>{dateFormat.format(new Date(post.publishedAt))}</time>
        <span>{post.caption} <ArrowUpRight size={18} aria-hidden="true" /></span>
      </span>
    </a>
  );
}

export function InstagramFeed() {
  const carousel = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const lastInteraction = useRef(0);
  const touching = useRef(false);
  const [posts, setPosts] = useState(instagramFallback);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [tabVisible, setTabVisible] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(true);

  useEffect(() => {
    const host = carousel.current;
    if (!host) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.15 });
    observer.observe(host);
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduceMotion(motion.matches);
    const syncVisibility = () => setTabVisible(!document.hidden);
    syncMotion();
    syncVisibility();
    motion.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncMotion);
      document.removeEventListener("visibilitychange", syncVisibility);
    };
  }, []);

  useEffect(() => {
    if (!visible || !tabVisible) return;
    const controller = new AbortController();
    async function refresh() {
      try {
        const response = await fetch("/api/instagram", { signal: controller.signal });
        if (!response.ok) return;
        const { posts } = (await response.json()) as { posts: InstagramPost[] };
        if (!Array.isArray(posts) || !posts.length || controller.signal.aborted) return;
        setPosts(posts);
      } catch {
        // Keep the visible cards when the public profile is unavailable.
      }
    }
    void refresh();
    const timer = window.setInterval(refresh, 300_000);
    return () => {
      window.clearInterval(timer);
      controller.abort();
    };
  }, [visible, tabVisible]);

  const repeat = !reduceMotion && posts.length > 1;
  const rotating = repeat && visible && tabVisible && !hovered && !focused;
  useEffect(() => {
    const rail = track.current;
    if (!rail || !rotating) return;
    const first = rail.firstElementChild;
    const copy = rail.querySelector("[data-repeat]");
    if (!(first instanceof HTMLElement) || !(copy instanceof HTMLElement)) return;

    let loopWidth = 0;
    const measure = () => {
      loopWidth = copy.getClientRects().length
        ? copy.getBoundingClientRect().left - first.getBoundingClientRect().left
        : 0;
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(rail);
    let frame = 0;
    let previous = 0;
    let position = rail.scrollLeft;
    let lastWritten = position;

    function tick(now: number) {
      if (!rail) return;
      const elapsed = previous ? Math.min(now - previous, 50) : 0;
      previous = now;
      const actual = rail.scrollLeft;
      if (Math.abs(actual - lastWritten) > 1) {
        position = actual;
        lastWritten = actual;
        lastInteraction.current = now;
      }
      if (loopWidth > rail.clientWidth && !touching.current && now - lastInteraction.current > 1100) {
        position = ((position + elapsed * 0.03) % loopWidth + loopWidth) % loopWidth;
        rail.scrollLeft = position;
        lastWritten = rail.scrollLeft;
      }
      frame = requestAnimationFrame(tick);
    }

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [rotating, posts]);

  function holdScroll() {
    lastInteraction.current = performance.now();
  }

  return (
    <div
      className="instagram-carousel"
      ref={carousel}
      role="region"
      aria-label="Instagram posts"
      onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(true); }}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="carousel-track"
        ref={track}
        data-post-count={posts.length}
        onTouchStart={() => { touching.current = true; }}
        onTouchEnd={(event) => {
          touching.current = event.touches.length > 0;
          holdScroll();
        }}
        onTouchCancel={() => {
          touching.current = false;
          holdScroll();
        }}
        onWheel={holdScroll}
      >
        {posts.map((post) => <InstagramCard key={post.id + post.thumbnail} post={post} />)}
        {repeat && posts.map((post) => <InstagramCard key={`repeat-${post.id}${post.thumbnail}`} post={post} repeat />)}
      </div>
    </div>
  );
}
