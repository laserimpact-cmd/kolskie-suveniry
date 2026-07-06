"use client";

import { createContext, useContext, useState } from "react";

export type Region =
  | "khibiny"
  | "teriberka"
  | "murmansk"
  | "karelia";

type RegionContextType = {
  region: Region;
  setRegion: (r: Region) => void;
};

const RegionContext = createContext<RegionContextType | null>(null);

export function RegionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [region, setRegion] = useState<Region>("khibiny");

  return (
    <RegionContext.Provider value={{ region, setRegion }}>
      {children}
    </RegionContext.Provider>
  );
}

export function useRegion() {
  const ctx = useContext(RegionContext);

  if (!ctx) {
    throw new Error("useRegion must be used inside RegionProvider");
  }

  return ctx;
}