import type { Metadata } from "next";
import { ArtworkCard } from "@/components/artwork-card";
import { GalleryFilters } from "@/components/gallery-filters";
import { getGalleryFilters, getPublicArtwork } from "@/lib/data";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Browse available paintings, ceramic objects, textile studies, sold works, and commissionable pieces."
};

export default async function GalleryPage({
  searchParams
}: {
  searchParams: Promise<{ category?: string; q?: string }>;
}) {
  const params = await searchParams;
  const [filters, artworks] = await Promise.all([
    getGalleryFilters(),
    getPublicArtwork({ category: params.category, query: params.q })
  ]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="mb-8">
        <p className="text-sm font-extrabold uppercase text-gold">Gallery</p>
        <h1 className="mt-3 font-serif text-5xl">Available and selected works</h1>
      </div>
      <GalleryFilters categories={filters.categories} activeCategory={params.category} query={params.q} />
      {artworks.length ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {artworks.map((artwork) => (
            <ArtworkCard artwork={artwork} key={artwork.id} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-stone-200 bg-chalk p-8 text-stone-600">
          No artworks matched that search. Try another material, title, or category.
        </div>
      )}
    </section>
  );
}
