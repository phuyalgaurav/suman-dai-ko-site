"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Instagram, Play } from "lucide-react";
import { instagramFallback, type InstagramPost } from "@/lib/instagram";

const dateFormat = new Intl.DateTimeFormat("en", {
  dateStyle: "medium",
  timeZone: "Asia/Kathmandu",
});

function InstagramCard({ post }: { post: InstagramPost }) {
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
    >
      <div className="carousel-image">
        {thumbnail ? (
          <Image
            src={thumbnail}
            alt=""
            fill
            sizes="(max-width: 580px) 90vw, (max-width: 900px) 45vw, 380px"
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
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const lastSwipe = useRef(0);
  const [feed, setFeed] = useState({ posts: instagramFallback, index: 0 });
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
        setFeed((current) => {
          const id = current.posts[current.index].id;
          return { posts, index: current.index === 0 ? 0 : Math.max(0, posts.findIndex((post) => post.id === id)) };
        });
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

  const rotating = visible && tabVisible && !hovered && !focused && !reduceMotion && feed.posts.length > 1;
  useEffect(() => {
    if (!rotating) return;
    const timer = window.setInterval(() => {
      setFeed((current) => ({ ...current, index: (current.index + 1) % current.posts.length }));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [rotating]);

  function step(delta: number) {
    setFeed((current) => ({
      ...current,
      index: (current.index + delta + current.posts.length) % current.posts.length,
    }));
  }

  const cards = [...feed.posts.slice(feed.index), ...feed.posts.slice(0, feed.index)].slice(0, 3);
  return (
    <div
      className="instagram-carousel"
      ref={carousel}
      role="region"
      aria-label="Instagram posts"
      aria-roledescription="carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
    >
      <div
        className="carousel-track"
        aria-live="off"
        onTouchStart={(event) => {
          if (event.touches.length !== 1) {
            swipeStart.current = null;
            return;
          }
          const finger = event.touches[0];
          swipeStart.current = { x: finger.clientX, y: finger.clientY };
        }}
        onTouchCancel={() => { swipeStart.current = null; }}
        onTouchEnd={(event) => {
          const start = swipeStart.current;
          swipeStart.current = null;
          const finger = event.changedTouches[0];
          if (!start || !finger) return;
          const x = finger.clientX - start.x;
          const y = finger.clientY - start.y;
          if (Math.abs(x) < 45 || Math.abs(x) < Math.abs(y) * 1.5) return;
          lastSwipe.current = Date.now();
          step(x < 0 ? 1 : -1);
        }}
        onClickCapture={(event) => {
          if (event.detail > 0 && Date.now() - lastSwipe.current < 400) event.preventDefault();
        }}
      >
        {cards.map((post) => <InstagramCard key={post.id + post.thumbnail} post={post} />)}
      </div>
      {feed.posts.length > 1 && (
        <div className="carousel-controls">
          <button type="button" className="icon-button" aria-label="Previous Instagram post" onClick={() => step(-1)}>
            <ArrowLeft size={19} aria-hidden="true" />
          </button>
          <span className="carousel-page" aria-label={`Post ${feed.index + 1} of ${feed.posts.length}`}>{feed.index + 1} / {feed.posts.length}</span>
          <button type="button" className="icon-button" aria-label="Next Instagram post" onClick={() => step(1)}>
            <ArrowRight size={19} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
