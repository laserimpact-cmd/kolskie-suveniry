"use client";

import { useRegion } from "@/app/context/RegionContext";

const backgrounds: Record<string, string> = {
  khibiny: "/bg/khibiny.jpg",
  teriberka: "/bg/teriberka.jpg",
  murmansk: "/bg/murmansk.jpg",
  karelia: "/bg/karelia.jpg",
};

export default function Background({
  children,
}: {
  children: React.ReactNode;
}) {
  const { region } = useRegion();

  const bg = backgrounds[region] ?? backgrounds.khibiny;

  return (
    <div className="relative min-h-screen overflow-hidden">

      {/* BACKGROUND */}
      <div
        className="fixed inset-0 bg-cover bg-center scale-110 transition-all duration-700"
        style={{
          backgroundImage: `url(${bg})`,
        }}
      />

      {/* DARK LAYER (Apple style) */}
      <div className="fixed inset-0 bg-black/50" />

      {/* CONTENT */}
      <div className="relative z-10">{children}</div>

    </div>
  );
}