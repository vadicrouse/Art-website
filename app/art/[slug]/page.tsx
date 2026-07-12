import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CommissionForm } from "@/components/commission-form";
import { OrderForm } from "@/components/order-form";
import { ZoomGallery } from "@/components/zoom-gallery";
import { getArtworkBySlug, getGalleryFilters, getSettings } from "@/lib/data";
import { formatShekels } from "@/lib/payments";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const artwork = await getArtworkBySlug(slug);
  if (!artwork) return {};

  return {
    title: artwork.seoTitle ?? artwork.title,
    description: artwork.seoDescription ?? artwork.description,
    alternates: { canonical: `/art/${artwork.slug}` },
    openGraph: {
      title: artwork.title,
      description: artwork.description,
      images: artwork.images[0]?.url ? [artwork.images[0].url] : []
    }
  };
}

export default async function ArtworkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [artwork, filters, settings] = await Promise.all([getArtworkBySlug(slug), getGalleryFilters(), getSettings()]);
  if (!artwork) notFound();

  const isSold = artwork.status === "SOLD";

  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[1.04fr_0.96fr] lg:py-16">
      <ZoomGallery images={artwork.images} />
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-sm font-extrabold uppercase text-cobalt">{artwork.category.name}</p>
        <h1 className="mt-3 font-serif text-5xl leading-tight">{artwork.title}</h1>
        <p className="mt-4 text-lg text-stone-600">{artwork.description}</p>
        <dl className="mt-6 grid grid-cols-2 gap-3 border-y border-stone-200 py-5">
          <div>
            <dt className="text-xs font-extrabold uppercase text-stone-500">Price</dt>
            <dd className="mt-1 font-serif text-2xl">{formatShekels(artwork.priceShekels)}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase text-stone-500">Dimensions</dt>
            <dd className="mt-1">{artwork.dimensions}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase text-stone-500">Surface</dt>
            <dd className="mt-1">{artwork.surfaceOption?.label ?? "Mixed surface"}</dd>
          </div>
          <div>
            <dt className="text-xs font-extrabold uppercase text-stone-500">Status</dt>
            <dd className="mt-1">{isSold ? "Sold" : "Available"}</dd>
          </div>
        </dl>
        <div className="mt-6 max-w-none text-lg leading-8 text-stone-700">
          <p>{artwork.story}</p>
        </div>
        <div className="mt-8">
          {isSold ? (
            <div className="grid gap-4">
              <div className="rounded-lg border border-gold/30 bg-gold/10 p-4">
                <p className="font-bold">This piece is sold.</p>
                <p className="mt-1 text-sm text-stone-600">
                  Commission a related artwork inspired by {artwork.title}
                  {artwork.allowRecreation ? " or request an exact recreation where possible." : "."}
                </p>
              </div>
              <CommissionForm surfaces={filters.surfaces} artworkId={artwork.id} artworkTitle={artwork.title} />
            </div>
          ) : artwork.priceShekels ? (
            <OrderForm artwork={artwork} />
          ) : (
            <Link className="inline-flex rounded bg-ink px-5 py-3 font-extrabold text-chalk focus-ring" href="/order-custom-artwork">
              Ask about this artwork
            </Link>
          )}
        </div>
        <p className="mt-5 text-sm text-stone-500">
          Questions? Email <a className="font-bold text-cobalt" href={`mailto:${settings.artistEmail}`}>{settings.artistEmail}</a>.
        </p>
      </div>
    </section>
  );
}
