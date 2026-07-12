import Link from "next/link";
import { Search } from "lucide-react";
import type { Category } from "@prisma/client";

export function GalleryFilters({
  categories,
  activeCategory,
  query
}: {
  categories: Category[];
  activeCategory?: string;
  query?: string;
}) {
  return (
    <div className="mb-8 grid gap-4 rounded-lg border border-stone-200 bg-chalk p-4 shadow-soft md:grid-cols-[1fr_auto]">
      <form className="flex min-h-12 items-center gap-2 rounded border border-stone-300 bg-white px-3" action="/gallery">
        <Search size={18} className="text-stone-500" aria-hidden />
        <input
          className="w-full bg-transparent outline-none"
          name="q"
          defaultValue={query}
          placeholder="Search by title, color, material..."
          aria-label="Search artworks"
        />
        {activeCategory ? <input type="hidden" name="category" value={activeCategory} /> : null}
      </form>
      <div className="flex flex-wrap gap-2">
        <Link
          className={`rounded border px-4 py-3 text-sm font-bold focus-ring ${
            !activeCategory ? "border-ink bg-ink text-chalk" : "border-stone-300 bg-white"
          }`}
          href={query ? `/gallery?q=${encodeURIComponent(query)}` : "/gallery"}
        >
          All
        </Link>
        {categories.map((category) => (
          <Link
            className={`rounded border px-4 py-3 text-sm font-bold focus-ring ${
              activeCategory === category.slug ? "border-ink bg-ink text-chalk" : "border-stone-300 bg-white"
            }`}
            href={`/gallery?category=${category.slug}${query ? `&q=${encodeURIComponent(query)}` : ""}`}
            key={category.id}
          >
            {category.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
