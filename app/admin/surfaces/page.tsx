import { deleteSurfaceAction, saveSurfaceAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export default async function AdminSurfacesPage() {
  const surfaces = await prisma.surfaceOption.findMany({ orderBy: [{ sortOrder: "asc" }, { label: "asc" }] });

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Commission options</p>
      <h1 className="mt-2 font-serif text-5xl">Surface options</h1>
      <form action={saveSurfaceAction} className="mt-8 grid gap-4 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft md:grid-cols-[1fr_120px_auto_auto]">
        <input className="rounded border border-stone-300 px-3 py-3" name="label" placeholder="Surface label" required />
        <input className="rounded border border-stone-300 px-3 py-3" name="sortOrder" type="number" defaultValue="0" />
        <label className="flex items-center gap-2 font-bold"><input type="checkbox" name="active" defaultChecked /> Active</label>
        <button className="rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" type="submit">Add</button>
      </form>
      <div className="mt-6 grid gap-3">
        {surfaces.map((surface) => (
          <form action={saveSurfaceAction} className="grid gap-3 rounded-lg border border-stone-200 bg-chalk p-4 md:grid-cols-[1fr_120px_auto_auto_auto]" key={surface.id}>
            <input type="hidden" name="id" value={surface.id} />
            <input className="rounded border border-stone-300 px-3 py-3" name="label" defaultValue={surface.label} />
            <input className="rounded border border-stone-300 px-3 py-3" name="sortOrder" type="number" defaultValue={surface.sortOrder} />
            <label className="flex items-center gap-2 font-bold"><input type="checkbox" name="active" defaultChecked={surface.active} /> Active</label>
            <button className="rounded bg-ink px-4 py-2 font-bold text-chalk focus-ring" type="submit">Save</button>
            <button formAction={deleteSurfaceAction} className="rounded border border-clay px-4 py-2 font-bold text-clay focus-ring" type="submit">Delete</button>
          </form>
        ))}
      </div>
    </section>
  );
}
