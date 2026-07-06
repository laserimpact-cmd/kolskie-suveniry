"use client";

import { useState } from "react";
import { useRegion } from "@/app/context/RegionContext";

const regions = [
  {
    key: "khibiny",
    name: "Хибины",
    icon: "🏔️",
  },
  {
    key: "teriberka",
    name: "Териберка",
    icon: "🌊",
  },
  {
    key: "murmansk",
    name: "Мурманск",
    icon: "❄️",
  },
  {
    key: "karelia",
    name: "Карелия",
    icon: "🌲",
  },
] as const;

export default function Header() {
  const [open, setOpen] = useState(false);

  const { region, setRegion } = useRegion();

  const selectedRegion =
    regions.find((r) => r.key === region) || regions[0];

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-black/20 px-6 py-5 backdrop-blur-md">

        {/* LOGO */}
        <div className="flex items-center gap-3">
          <img
            src="/logo.png"
            alt="logo"
            className="h-16 w-16 rounded-full object-cover drop-shadow-[0_0_18px_rgba(0,220,255,0.35)] transition duration-500 hover:scale-110"
          />

          <div>
            <h2 className="text-2xl font-bold tracking-wider text-white">
              КОЛЬСКИЕ СУВЕНИРЫ
            </h2>

            <p className="text-xs text-white/50">
              Kola Peninsula • Minerals • Souvenirs
            </p>
          </div>
        </div>

        {/* NAV + REGION */}
        <div className="hidden md:flex items-center gap-8">

          <nav className="flex gap-8 text-white/80">
            <a href="#" className="hover:text-white transition">
              Каталог
            </a>

            <a href="#" className="hover:text-white transition">
              О бренде
            </a>

            <a href="#" className="hover:text-white transition">
              Контакты
            </a>
          </nav>

          {/* REGION SELECTOR */}
          <div className="relative">

            <button
              onClick={() => setOpen(!open)}
              className="flex items-center gap-3 rounded-full border border-cyan-400/20 bg-white/10 px-5 py-3 text-white backdrop-blur-xl transition-all duration-300 hover:bg-white/20 hover:border-cyan-300/50 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)]"
            >
              <span className="text-lg">
                {selectedRegion.icon}
              </span>

              <span className="font-medium">
                {selectedRegion.name}
              </span>

              <svg
                xmlns="http://www.w3.org/2000/svg"
                className={`h-4 w-4 transition-transform duration-300 ${
                  open ? "rotate-180" : ""
                }`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>

            </button>

            {open && (
              <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-white/10 bg-black/70 backdrop-blur-xl shadow-2xl">

                {regions.map((r) => (
                  <button
                    key={r.key}
                    onClick={() => {
                      setRegion(r.key);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center justify-between px-5 py-4 text-left transition ${
                      region === r.key
                        ? "bg-cyan-500/20 text-cyan-300"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span>{r.icon}</span>
                      <span>{r.name}</span>
                    </div>

                    {region === r.key && (
                      <span>✓</span>
                    )}
                  </button>
                ))}

              </div>
            )}

          </div>

        </div>

      </div>
    </header>
  );
}