"use client";

import { useEffect, useRef } from "react";

type OrbitProps = { active?: boolean };

/**
 * A deliberately small Three.js enhancement. Three is imported only after the
 * hero is visible on a capable desktop device, so it never blocks the page or
 * the hero image.
 */
export function HeroOrbit({ active = true }: OrbitProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = window.matchMedia("(min-width: 900px)");
    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection as
      | { saveData?: boolean; effectiveType?: string }
      | undefined;

    if (
      !canvas ||
      !active ||
      reduceMotion.matches ||
      !desktop.matches ||
      connection?.saveData ||
      connection?.effectiveType === "2g"
    ) {
      return;
    }

    let dispose: (() => void) | undefined;
    let cancelled = false;
    let observer: IntersectionObserver | undefined;
    let idleHandle: number | undefined;

    const start = () => {
      if (cancelled) return;
      void import("three").then((THREE) => {
      if (cancelled || !canvas) return;

      const renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.25));

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
      camera.position.set(0, 0, 7.4);

      const group = new THREE.Group();
      const material = new THREE.LineBasicMaterial({
        color: 0x9b87ff,
        transparent: true,
        opacity: 0.36,
      });

      for (let ring = 0; ring < 10; ring += 1) {
        const points = [];
        const radius = 1.35 + ring * 0.18;
        for (let index = 0; index <= 80; index += 1) {
          const angle = (index / 80) * Math.PI * 2;
          const ripple = Math.sin(angle * 3 + ring * 0.6) * 0.12;
          points.push(
            new THREE.Vector3(
              Math.cos(angle) * (radius + ripple),
              Math.sin(angle) * (radius + ripple) * 0.54,
              Math.sin(angle * 2 + ring) * 0.26,
            ),
          );
        }
        group.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points), material));
      }
      group.rotation.set(-0.24, 0.22, -0.42);
      scene.add(group);

      const resize = () => {
        const { width, height } = canvas.getBoundingClientRect();
        renderer.setSize(width, height, false);
        camera.aspect = width / Math.max(height, 1);
        camera.updateProjectionMatrix();
      };
      resize();

      let frame = 0;
      let previous = 0;
      const render = (time: number) => {
        frame = requestAnimationFrame(render);
        if (time - previous < 33) return;
        previous = time;
        group.rotation.z += 0.0008;
        group.rotation.y += 0.00045;
        renderer.render(scene, camera);
      };
      frame = requestAnimationFrame(render);
      window.addEventListener("resize", resize, { passive: true });

      dispose = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        group.traverse((node) => {
          if (node instanceof THREE.Line) node.geometry.dispose();
        });
        material.dispose();
        renderer.dispose();
      };
      });
    };

    const idleWindow = window as typeof window & {
      requestIdleCallback?: (callback: IdleRequestCallback, options?: IdleRequestOptions) => number;
      cancelIdleCallback?: (handle: number) => void;
    };
    const defer = () => {
      if (idleWindow.requestIdleCallback) {
        idleHandle = idleWindow.requestIdleCallback(start, { timeout: 1800 });
      } else {
        idleHandle = window.setTimeout(start, 420);
      }
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            defer();
          }
        },
        { rootMargin: "160px" },
      );
      observer.observe(canvas);
    } else {
      defer();
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      if (idleHandle !== undefined) {
        if (idleWindow.cancelIdleCallback) {
          idleWindow.cancelIdleCallback(idleHandle);
        } else {
          window.clearTimeout(idleHandle);
        }
      }
      dispose?.();
    };
  }, [active]);

  return <canvas ref={canvasRef} aria-hidden="true" className="hero-orbit" />;
}
