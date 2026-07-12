"use client";

import Image from "next/image";
import { useState } from "react";
import type { ArtworkImage } from "@prisma/client";

export function ZoomGallery({ images }: { images: ArtworkImage[] }) {
  const [active, setActive] = useState(images[0]);

  if (!active) return null;

  return (
    <div className="grid gap-3">
      <div className="group relative aspect-square overflow-hidden rounded-lg border border-stone-200 bg-stone-100">
        <Image
          className="object-cover transition duration-500 group-hover:scale-125"
          src={active.url}
          alt={active.alt}
          fill
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
        />
      </div>
      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image) => (
            <button
              className="relative aspect-square overflow-hidden rounded border border-stone-200 focus-ring"
              key={image.id}
              onClick={() => setActive(image)}
              type="button"
              aria-label={`View ${image.alt}`}
            >
              <Image src={image.url} alt={image.alt} fill className="object-cover" sizes="120px" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
