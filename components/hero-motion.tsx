"use client";

import dynamic from "next/dynamic";

const HeroOrbit = dynamic(
  () => import("./hero-orbit").then((module) => module.HeroOrbit),
  { ssr: false },
);

/** Keeps the WebGL enhancement out of the server-rendered hero. */
export function HeroMotion() {
  return <HeroOrbit />;
}
