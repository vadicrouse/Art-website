import { notFound } from "next/navigation";
import { AdminArtworkForm } from "@/components/admin-artwork-form";
import { prisma } from "@/lib/prisma";

export default async function EditArtworkPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [artwork, categories, surfaces] = await Promise.all([
    prisma.artwork.findUnique({ where: { id }, include: { images: { orderBy: { sortOrder: "asc" } } } }),
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.surfaceOption.findMany({ orderBy: { sortOrder: "asc" } })
  ]);
  if (!artwork) notFound();

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Edit artwork</p>
      <h1 className="mt-2 font-serif text-5xl">{artwork.title}</h1>
      <div className="mt-8">
        <AdminArtworkForm artwork={artwork} categories={categories} surfaces={surfaces} />
      </div>
    </section>
  );
}
