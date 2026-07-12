import { AdminArtworkForm } from "@/components/admin-artwork-form";
import { prisma } from "@/lib/prisma";

export default async function NewArtworkPage() {
  const [categories, surfaces] = await Promise.all([
    prisma.category.findMany({ orderBy: { sortOrder: "asc" } }),
    prisma.surfaceOption.findMany({ orderBy: { sortOrder: "asc" } })
  ]);

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">New artwork</p>
      <h1 className="mt-2 font-serif text-5xl">Add artwork</h1>
      <div className="mt-8">
        <AdminArtworkForm categories={categories} surfaces={surfaces} />
      </div>
    </section>
  );
}
