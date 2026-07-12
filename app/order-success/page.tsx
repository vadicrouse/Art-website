import Link from "next/link";
import { createBitInstructions } from "@/lib/payments";

export default async function OrderSuccessPage({
  searchParams
}: {
  searchParams: Promise<{ order?: string; commission?: string }>;
}) {
  const params = await searchParams;
  const bit = params.order ? await createBitInstructions(params.order) : null;

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-3xl flex-col justify-center px-4 py-16 sm:px-6">
      <p className="text-sm font-extrabold uppercase text-gold">Success</p>
      <h1 className="mt-3 font-serif text-5xl leading-tight">
        {params.commission ? "Your commission request was sent." : "Your order request was created."}
      </h1>
      <p className="mt-5 text-lg text-stone-600">
        Esther has the details saved in the admin dashboard and will follow up by email.
      </p>
      {bit ? (
        <div className="mt-8 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft">
          <h2 className="font-serif text-2xl">Bit payment instructions</h2>
          <p className="mt-2 text-stone-600">Send ₪{bit.amountShekels} in Bit to {bit.phone} with this memo:</p>
          <p className="mt-3 rounded bg-white p-3 font-bold">{bit.memo}</p>
        </div>
      ) : null}
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link className="rounded bg-ink px-5 py-3 text-center font-bold text-chalk focus-ring" href="/gallery">
          Back to gallery
        </Link>
        <Link className="rounded border border-stone-300 bg-chalk px-5 py-3 text-center font-bold focus-ring" href="/contact">
          Contact Esther
        </Link>
      </div>
    </section>
  );
}
