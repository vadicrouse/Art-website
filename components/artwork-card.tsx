import Image from "next/image";
import Link from "next/link";
import type { Artwork, ArtworkImage, Category, SurfaceOption } from "@prisma/client";
import { formatShekels } from "@/lib/payments";

export type ArtworkWithRelations = Artwork & {
  category: Category;
  surfaceOption: SurfaceOption | null;
  images: ArtworkImage[];
};

export function ArtworkCard({ artwork }: { artwork: ArtworkWithRelations }) {
  const image = artwork.images[0];

  return (
    <article className="group overflow-hidden rounded-lg border border-stone-200 bg-chalk shadow-soft">
      <Link className="block focus-ring" href={`/art/${artwork.slug}`}>
        <div className="relative aspect-square overflow-hidden bg-stone-200">
          {image ? (
            <Image
              className="object-cover transition duration-500 group-hover:scale-105"
              src={image.url}
              alt={image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            />
          ) : null}
          {artwork.status === "SOLD" ? (
            <span className="absolute left-3 top-3 rounded bg-ink px-3 py-1 text-xs font-extrabold uppercase text-chalk">
              Sold
            </span>
          ) : null}
        </div>
        <div className="p-5">
          <p className="text-xs font-extrabold uppercase text-cobalt">{artwork.category.name}</p>
          <h3 className="mt-2 font-serif text-2xl leading-tight">{artwork.title}</h3>
          <p className="mt-2 line-clamp-2 text-sm text-stone-600">{artwork.description}</p>
          <div className="mt-5 flex items-center justify-between gap-4 border-t border-stone-200 pt-4">
            <span className="text-sm text-stone-600">{artwork.dimensions}</span>
            <span className="font-extrabold">{formatShekels(artwork.priceShekels)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
