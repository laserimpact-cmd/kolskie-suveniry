"use client";

import { useState } from "react";

type Props = {
  images: string[];
  title: string;
};

export default function ProductGallery({
  images,
  title,
}: Props) {
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex gap-6">

      {/* Миниатюры */}

      <div className="flex flex-col gap-4">

        {images.map((image, index) => (

          <button
            key={index}
            onClick={() => setSelected(index)}
            className={`overflow-hidden rounded-2xl border transition-all
              ${
                selected === index
                  ? "border-cyan-400 scale-105"
                  : "border-white/10 hover:border-white/40"
              }`}
          >
            <img
              src={image}
              alt={`${title} ${index + 1}`}
              className="h-24 w-24 object-cover"
            />
          </button>

        ))}

      </div>

      {/* Большая фотография */}

      <div className="flex-1 overflow-hidden rounded-3xl border border-white/10 bg-white/5">

        <img
          src={images[selected]}
          alt={title}
          className="h-[650px] w-full object-cover transition duration-500 hover:scale-105"
        />

      </div>

    </div>
  );
}