import Image from "next/image";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { formatShekels } from "@/lib/payments";

export default async function AdminArtworksPage() {
  const artworks = await prisma.artwork.findMany({
    include: { images: { orderBy: { sortOrder: "asc" } }, category: true },
    orderBy: { updatedAt: "desc" }
  });

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-extrabold uppercase text-gold">Inventory</p>
          <h1 className="mt-2 font-serif text-5xl">Artworks</h1>
        </div>
        <Link className="rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" href="/admin/artworks/new">
          Add artwork
        </Link>
      </div>
      <div className="mt-8 grid gap-4">
        {artworks.map((artwork) => (
          <Link className="grid gap-4 rounded-lg border border-stone-200 bg-chalk p-4 shadow-soft focus-ring md:grid-cols-[110px_1fr_auto]" href={`/admin/artworks/${artwork.id}`} key={artwork.id}>
            <div className="relative aspect-square overflow-hidden rounded bg-stone-100">
              {artwork.images[0] ? <Image src={artwork.images[0].url} alt={artwork.title} fill className="object-cover" sizes="110px" /> : null}
            </div>
            <div>
              <h2 className="font-serif text-2xl">{artwork.title}</h2>
              <p className="mt-1 text-stone-600">{artwork.category.name} · {artwork.dimensions}</p>
              <p className="mt-2 text-sm text-stone-500">{artwork.status} · {artwork.visible ? "Visible" : "Hidden"} · {artwork.isFeatured ? "Featured" : "Standard"}</p>
            </div>
            <p className="font-bold">{formatShekels(artwork.priceShekels)}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
