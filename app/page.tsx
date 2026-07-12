import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Palette, ShieldCheck, Sparkles } from "lucide-react";
import { ArtworkCard } from "@/components/artwork-card";
import { ButtonLink, SectionHeading } from "@/components/ui";
import { getGalleryFilters, getPublicArtwork, getSettings } from "@/lib/data";

export default async function HomePage() {
  const [settings, featured, newest, filters] = await Promise.all([
    getSettings(),
    getPublicArtwork({ featured: true, take: 3 }),
    getPublicArtwork({ take: 6 }),
    getGalleryFilters()
  ]);

  return (
    <>
      <section className="relative min-h-[88vh] overflow-hidden bg-ink text-chalk">
        <Image className="object-cover opacity-70" src="/assets/hero-studio.png" alt="Esther's studio with canvases, objects, and pigments." fill priority />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/50 to-ink/10" />
        <div className="relative mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-center px-4 py-24 sm:px-6">
          <p className="text-sm font-extrabold uppercase text-gold">Original artwork and custom commissions</p>
          <h1 className="mt-4 max-w-4xl font-serif text-5xl leading-none sm:text-7xl">
            {settings.siteName}
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-chalk/82">
            Premium paintings, ceramic objects, and textile studies made for homes, collections, and spaces that reward close looking.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/gallery">Shop available art</ButtonLink>
            <ButtonLink href="/order-custom-artwork" variant="secondary">
              Order custom artwork
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="border-y border-stone-200 bg-chalk">
        <div className="mx-auto grid max-w-7xl gap-px px-4 sm:px-6 md:grid-cols-3">
          {[
            { icon: Palette, title: "Material rich", copy: "Layered pigment, clay, linen, paper, and visible handwork." },
            { icon: Sparkles, title: "Custom options", copy: "Commission a related artwork in your size, palette, and surface." },
            { icon: ShieldCheck, title: "Secure ordering", copy: "Admin-reviewed orders with PayPal and Bit payment support." }
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div className="grid gap-3 border-stone-200 py-8 md:border-r md:px-6 last:md:border-r-0" key={item.title}>
                <Icon className="text-clay" aria-hidden />
                <h2 className="font-serif text-2xl">{item.title}</h2>
                <p className="text-stone-600">{item.copy}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Featured art"
          title="Collector-ready pieces with a quiet modern presence"
          copy="Featured works stay live when sold at premium pricing, with a clear path to commission a related piece."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((artwork) => (
            <ArtworkCard artwork={artwork} key={artwork.id} />
          ))}
        </div>
      </section>

      <section className="bg-ink py-16 text-chalk lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="text-sm font-extrabold uppercase text-gold">Categories</p>
            <h2 className="mt-3 font-serif text-4xl leading-tight md:text-5xl">Find the right material language</h2>
            <p className="mt-5 text-chalk/70">
              Browse by paintings, ceramic objects, and textile studies. Search works by title, material, surface, or mood.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {filters.categories.map((category) => (
              <Link
                className="rounded-lg border border-chalk/15 bg-chalk/8 p-5 transition hover:bg-chalk/14 focus-ring"
                href={`/gallery?category=${category.slug}`}
                key={category.id}
              >
                <span className="text-sm font-bold uppercase text-gold">View</span>
                <h3 className="mt-8 font-serif text-2xl">{category.name}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading eyebrow="Newest pieces" title="Fresh from the studio" />
        <div className="grid gap-5 md:grid-cols-3">
          {newest.map((artwork) => (
            <ArtworkCard artwork={artwork} key={artwork.id} />
          ))}
        </div>
        <Link className="mt-8 inline-flex items-center gap-2 font-extrabold text-cobalt focus-ring" href="/gallery">
          View full gallery <ArrowRight size={18} />
        </Link>
      </section>
    </>
  );
}
