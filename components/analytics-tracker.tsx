"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  analyticsPath,
  analyticsSession,
  referralHost,
  type AnalyticsSession,
} from "@/lib/analytics";

let memorySession: AnalyticsSession | null = null;
const storageKey = "suman-website-visit";

export function AnalyticsTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const path = analyticsPath(pathname);
    if (
      !path ||
      navigator.doNotTrack === "1" ||
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl
    )
      return;

    let recorded = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    function record() {
      if (recorded || document.visibilityState !== "visible") return;
      recorded = true;
      let previous = memorySession;
      try {
        previous = JSON.parse(sessionStorage.getItem(storageKey) ?? "null");
      } catch {
        /* Storage is optional. */
      }
      memorySession = analyticsSession(
        previous,
        Date.now(),
        referralHost(document.referrer, location.origin),
      );
      try {
        sessionStorage.setItem(storageKey, JSON.stringify(memorySession));
      } catch {
        /* Keep the in-memory visit. */
      }
      const userAgent = navigator.userAgent;
      const device =
        /iPad|Tablet|Android(?!.*Mobile)/i.test(userAgent) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
          ? "tablet"
          : /Mobi|iPhone|Android/i.test(userAgent)
            ? "mobile"
            : "desktop";
      void fetch("/api/analytics", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_id: crypto.randomUUID(),
          session_id: memorySession.id,
          path,
          referrer: memorySession.referrer,
          device,
        }),
        keepalive: true,
      }).catch(() => {
        /* Analytics must never interrupt browsing. */
      });
    }
    function schedule() {
      if (document.visibilityState === "visible" && !recorded) {
        clearTimeout(timer);
        timer = setTimeout(record, 300);
      }
    }
    function restore(event: PageTransitionEvent) {
      if (event.persisted) {
        recorded = false;
        schedule();
      }
    }
    schedule();
    document.addEventListener("visibilitychange", schedule);
    window.addEventListener("pageshow", restore);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", schedule);
      window.removeEventListener("pageshow", restore);
    };
  }, [pathname]);

  return null;
}
