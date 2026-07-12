import type { Artwork, ArtworkImage, Category, SurfaceOption } from "@prisma/client";
import Image from "next/image";
import { deleteArtworkAction, removeArtworkImageAction, saveArtworkAction } from "@/app/admin/actions";
import { ImageDropzone } from "@/components/image-dropzone";

export function AdminArtworkForm({
  artwork,
  categories,
  surfaces
}: {
  artwork?: Artwork & { images: ArtworkImage[] };
  categories: Category[];
  surfaces: SurfaceOption[];
}) {
  return (
    <div className="grid gap-6">
      <form action={saveArtworkAction} className="grid gap-5 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft md:grid-cols-2">
        {artwork ? <input type="hidden" name="id" value={artwork.id} /> : null}
        <label className="grid gap-2 font-bold">
          Title
          <input className="rounded border border-stone-300 px-3 py-3" name="title" defaultValue={artwork?.title} required />
        </label>
        <label className="grid gap-2 font-bold">
          SEO-friendly slug
          <input className="rounded border border-stone-300 px-3 py-3" name="slug" defaultValue={artwork?.slug} />
        </label>
        <label className="grid gap-2 font-bold">
          Price in shekels
          <input className="rounded border border-stone-300 px-3 py-3" type="number" name="priceShekels" defaultValue={artwork?.priceShekels ?? ""} />
        </label>
        <label className="grid gap-2 font-bold">
          Dimensions
          <input className="rounded border border-stone-300 px-3 py-3" name="dimensions" defaultValue={artwork?.dimensions} required />
        </label>
        <label className="grid gap-2 font-bold">
          Category
          <select className="rounded border border-stone-300 px-3 py-3" name="categoryId" defaultValue={artwork?.categoryId} required>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 font-bold">
          Surface
          <select className="rounded border border-stone-300 px-3 py-3" name="surfaceOptionId" defaultValue={artwork?.surfaceOptionId ?? ""}>
            <option value="">Mixed surface</option>
            {surfaces.map((surface) => (
              <option key={surface.id} value={surface.id}>
                {surface.label}
              </option>
            ))}
          </select>
        </label>
        <label className="grid gap-2 font-bold">
          Status
          <select className="rounded border border-stone-300 px-3 py-3" name="status" defaultValue={artwork?.status ?? "DRAFT"}>
            <option>DRAFT</option>
            <option>PUBLISHED</option>
            <option>SOLD</option>
            <option>HIDDEN</option>
          </select>
        </label>
        <div className="grid gap-2 rounded border border-stone-200 bg-white p-4">
          <label className="flex items-center gap-3 font-bold">
            <input type="checkbox" name="isFeatured" defaultChecked={artwork?.isFeatured} /> Featured
          </label>
          <label className="flex items-center gap-3 font-bold">
            <input type="checkbox" name="visible" defaultChecked={artwork?.visible ?? true} /> Visible
          </label>
          <label className="flex items-center gap-3 font-bold">
            <input type="checkbox" name="allowRecreation" defaultChecked={artwork?.allowRecreation ?? true} /> Allow exact recreation
          </label>
        </div>
        <label className="grid gap-2 font-bold md:col-span-2">
          Short description
          <textarea className="rounded border border-stone-300 px-3 py-3" name="description" defaultValue={artwork?.description} required />
        </label>
        <label className="grid gap-2 font-bold md:col-span-2">
          Full story
          <textarea className="min-h-32 rounded border border-stone-300 px-3 py-3" name="story" defaultValue={artwork?.story} required />
        </label>
        <label className="grid gap-2 font-bold">
          SEO title
          <input className="rounded border border-stone-300 px-3 py-3" name="seoTitle" defaultValue={artwork?.seoTitle ?? ""} />
        </label>
        <label className="grid gap-2 font-bold">
          SEO description
          <input className="rounded border border-stone-300 px-3 py-3" name="seoDescription" defaultValue={artwork?.seoDescription ?? ""} />
        </label>
        <div className="md:col-span-2">
          <ImageDropzone />
        </div>
        <button className="rounded bg-ink px-5 py-3 font-extrabold text-chalk focus-ring md:col-span-2" type="submit">
          Save artwork
        </button>
      </form>

      {artwork?.images.length ? (
        <div className="grid gap-3 rounded-lg border border-stone-200 bg-chalk p-5">
          <h2 className="font-serif text-2xl">Images</h2>
          <div className="grid gap-3 sm:grid-cols-3">
            {artwork.images.map((image) => (
              <div className="rounded border border-stone-200 bg-white p-3" key={image.id}>
                <div className="relative aspect-square overflow-hidden rounded">
                  <Image src={image.url} alt={image.alt} fill className="object-cover" sizes="240px" />
                </div>
                <form action={removeArtworkImageAction} className="mt-3">
                  <input type="hidden" name="id" value={image.id} />
                  <button className="text-sm font-bold text-clay focus-ring" type="submit">
                    Remove image
                  </button>
                </form>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {artwork ? (
        <form action={deleteArtworkAction}>
          <input type="hidden" name="id" value={artwork.id} />
          <button className="rounded border border-clay px-5 py-3 font-bold text-clay focus-ring" type="submit">
            Delete artwork
          </button>
        </form>
      ) : null}
    </div>
  );
}
