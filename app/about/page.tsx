import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about Esther's material-led art practice, process, and studio values."
};

export default function AboutPage() {
  return (
    <section className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:py-16">
      <div className="relative min-h-[420px] overflow-hidden rounded-lg">
        <Image src="/assets/hero-studio.png" alt="A warm artist studio filled with canvases and materials." fill className="object-cover" />
      </div>
      <div className="self-center">
        <p className="text-sm font-extrabold uppercase text-gold">About Esther</p>
        <h1 className="mt-3 font-serif text-5xl leading-tight">A studio practice shaped by touch, restraint, and color memory</h1>
        <div className="mt-6 grid gap-4 text-lg text-stone-600">
          <p>
            Esther creates paintings, ceramic objects, and textile studies for spaces that invite a slower kind of looking.
            Her work is grounded in material evidence: pigment blooms, paper fibers, clay pressure, and visible stitch.
          </p>
          <p>
            The studio serves collectors, designers, and private clients through available works and commissioned pieces.
            Every custom artwork starts with a conversation about scale, surface, mood, and how the piece will live in the room.
          </p>
        </div>
      </div>
    </section>
  );
}
