"use client";

import dynamic from "next/dynamic";

const AnomalousMatterHero = dynamic(
  () =>
    import("@/components/ui/anomalous-matter-hero").then(
      (mod) => mod.AnomalousMatterHero
    ),
  { ssr: false }
);

export function HeroScene() {
  return <AnomalousMatterHero />;
}
