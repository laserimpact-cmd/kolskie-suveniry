"use client";

import { useState } from "react";

export default function RegionSelector() {
  const [region, setRegion] = useState("murmansk");

  return (
    <section
      style={{
        padding: "40px",
        background: "#0b0b0b",
        color: "white",
        display: "flex",
        gap: "20px",
        alignItems: "center",
      }}
    >
      <h3 style={{ margin: 0 }}>Регион:</h3>

      <select
        value={region}
        onChange={(e) => setRegion(e.target.value)}
        style={{
          padding: "10px",
          borderRadius: "8px",
          background: "#111",
          color: "white",
          border: "1px solid #333",
        }}
      >
        <option value="murmansk">Мурманская область</option>
        <option value="kola">Кольский полуостров</option>
        <option value="spb">Санкт-Петербург</option>
      </select>
    </section>
  );
}