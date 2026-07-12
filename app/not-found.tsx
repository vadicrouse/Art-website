import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] w-full max-w-4xl flex-col items-start justify-center px-6 py-24">
      <p className="text-sm font-bold uppercase text-clay">404</p>
      <h1 className="mt-3 font-serif text-5xl">This page is not in the studio.</h1>
      <p className="mt-4 max-w-xl text-lg text-stone-600">
        The artwork or page may have moved. Return to the gallery to keep looking.
      </p>
      <Link className="mt-8 rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" href="/gallery">
        View gallery
      </Link>
    </section>
  );
}
