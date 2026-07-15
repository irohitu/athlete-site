"use client";

import { useState } from "react";
import Image from "next/image";

export type Photo = {
  src: string;
  alt: string;
  category: "Race" | "Landscape" | "Portrait" | "Travel";
};

export default function PhotoGrid({ photos }: { photos: Photo[] }) {
  const categories = ["All", "Race", "Landscape", "Portrait", "Travel"] as const;
  const [active, setActive] = useState<(typeof categories)[number]>("All");
  const [selected, setSelected] = useState<Photo | null>(null);

  const filtered =
    active === "All" ? photos : photos.filter((p) => p.category === active);

  return (
    <div>
      <div className="mb-8 flex flex-wrap gap-3">
        {categories.map((c) => (
          <button
            key={c}
            onClick={() => setActive(c)}
            className={`px-4 py-2 text-xs uppercase tracking-widest2 transition-colors ${
              active === c
                ? "bg-bib text-ink"
                : "border hairline text-stone hover:text-bib"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {filtered.map((photo, i) => (
          <button
            key={i}
            onClick={() => setSelected(photo)}
            className="relative aspect-square overflow-hidden bg-panel"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 768px) 50vw, 25vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
            />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/95 p-6"
          onClick={() => setSelected(null)}
        >
          <div className="relative h-[80vh] w-full max-w-4xl">
            <Image
              src={selected.src}
              alt={selected.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>
          <button
            onClick={() => setSelected(null)}
            className="absolute right-6 top-6 bib-number"
          >
            CLOSE
          </button>
        </div>
      )}
    </div>
  );
}
