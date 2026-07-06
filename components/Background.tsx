// components/Background.tsx
"use client";

import { useEffect, useState } from "react";
import { useRegion } from "@/app/context/RegionContext";

// ... объект backgrounds остается прежним ...

export default function Background() { // Убрали { children }
  const { region } = useRegion();
  const activeRegion = (region && backgrounds[region]) ? region : "default";

  // ... useEffect остается прежним ...

  return (
    <div className="fixed inset-0 -z-50 pointer-events-none">
      {/* СЛОЙ 1: Предыдущий фон */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-110"
        style={{ backgroundImage: `url('${backgrounds[prevRegion]}')` }}
      />

      {/* СЛОЙ 2: Новый фон */}
      <div
        className={`absolute inset-0 bg-cover bg-center scale-110 transition-opacity duration-700 ${
          fade ? "opacity-100" : "opacity-0"
        }`}
        style={{ backgroundImage: `url('${backgrounds[activeRegion]}')` }}
      />

      {/* СЛОЙ 3: Затемнение и блюр */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
      
      {/* СЛОЙ 4: Виньетка */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.6)_100%)]" />
    </div>
  );
}