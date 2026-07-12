import type { Metadata } from "next";
import { CommissionForm } from "@/components/commission-form";
import { getGalleryFilters } from "@/lib/data";

export const metadata: Metadata = {
  title: "Order Custom Artwork",
  description: "Request a custom painting, ceramic object, or textile artwork from Esther with reference images and budget."
};

export default async function OrderCustomArtworkPage() {
  const filters = await getGalleryFilters();

  return (
    <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
      <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <p className="text-sm font-extrabold uppercase text-gold">Commission</p>
          <h1 className="mt-3 font-serif text-5xl leading-tight">Order custom artwork</h1>
          <p className="mt-5 text-lg text-stone-600">
            Share your space, preferred surface, scale, budget, and inspiration. Esther reviews every request and replies with a clear path forward.
          </p>
          <ol className="mt-8 grid gap-4">
            {[
              ["1", "Request", "Send the form with details and optional reference images."],
              ["2", "Review", "Esther reviews material fit, timeline, and budget."],
              ["3", "Proposal", "You receive a proposal with size, price, payment schedule, and timing."],
              ["4", "Create", "Approved commissions move into sketches, material studies, and final artwork."]
            ].map(([number, title, copy]) => (
              <li className="grid grid-cols-[44px_1fr] gap-4 rounded-lg border border-stone-200 bg-chalk p-4" key={title}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ink font-bold text-chalk">{number}</span>
                <span>
                  <strong className="block font-serif text-xl">{title}</strong>
                  <span className="text-stone-600">{copy}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <CommissionForm surfaces={filters.surfaces} />
      </div>
    </section>
  );
}
