"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { Artwork } from "@prisma/client";
import { formatShekels } from "@/lib/payments";

export function OrderForm({ artwork }: { artwork: Artwork }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-3 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        setError("");
        const formData = new FormData(event.currentTarget);

        startTransition(async () => {
          const response = await fetch("/api/orders", { method: "POST", body: formData });
          const result = (await response.json()) as { redirectUrl?: string; orderId?: string; error?: string };
          if (!response.ok) {
            setError(result.error ?? "Order could not be created.");
            return;
          }
          router.push(result.redirectUrl ?? `/order-success?order=${result.orderId}`);
        });
      }}
    >
      <input type="hidden" name="artworkId" value={artwork.id} />
      <p className="font-serif text-2xl">{formatShekels(artwork.priceShekels)}</p>
      <label className="grid gap-1 font-bold">
        Name
        <input className="rounded border border-stone-300 px-3 py-3" name="customerName" required />
      </label>
      <label className="grid gap-1 font-bold">
        Email
        <input className="rounded border border-stone-300 px-3 py-3" type="email" name="customerEmail" required />
      </label>
      <label className="grid gap-1 font-bold">
        Phone optional
        <input className="rounded border border-stone-300 px-3 py-3" name="customerPhone" />
      </label>
      <label className="grid gap-1 font-bold">
        Payment option
        <select className="rounded border border-stone-300 px-3 py-3" name="paymentMethod">
          <option value="PAYPAL">PayPal</option>
          <option value="BIT">Bit</option>
        </select>
      </label>
      <label className="grid gap-1 font-bold">
        Notes
        <textarea className="rounded border border-stone-300 px-3 py-3" name="notes" rows={3} />
      </label>
      {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700">{error}</p> : null}
      <button className="rounded bg-ink px-5 py-3 font-extrabold text-chalk focus-ring" disabled={pending} type="submit">
        {pending ? "Preparing..." : "Reserve artwork"}
      </button>
    </form>
  );
}
