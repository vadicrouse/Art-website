"use client";

import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import type { SurfaceOption } from "@prisma/client";

export function CommissionForm({
  surfaces,
  artworkId,
  artworkTitle
}: {
  surfaces: SurfaceOption[];
  artworkId?: string;
  artworkTitle?: string;
}) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  return (
    <form
      className="grid gap-4 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft md:grid-cols-2"
      onSubmit={(event) => {
        event.preventDefault();
        setError("");
        const form = event.currentTarget;
        const formData = new FormData(form);

        startTransition(async () => {
          const response = await fetch("/api/commissions", {
            method: "POST",
            body: formData
          });
          const result = (await response.json()) as { id?: string; error?: string };

          if (!response.ok || !result.id) {
            setError(result.error ?? "The request could not be sent.");
            return;
          }

          router.push(`/order-success?commission=${result.id}`);
        });
      }}
    >
      <input type="text" name="company" className="hidden" tabIndex={-1} autoComplete="off" />
      {artworkId ? <input type="hidden" name="artworkId" value={artworkId} /> : null}
      {artworkTitle ? (
        <div className="md:col-span-2 rounded border border-gold/30 bg-gold/10 p-3 text-sm font-semibold">
          Inspired by: {artworkTitle}
        </div>
      ) : null}
      <label className="grid gap-2 font-bold">
        Name
        <input className="rounded border border-stone-300 px-3 py-3" name="name" required />
      </label>
      <label className="grid gap-2 font-bold">
        Email
        <input className="rounded border border-stone-300 px-3 py-3" type="email" name="email" required />
      </label>
      <label className="grid gap-2 font-bold">
        Phone optional
        <input className="rounded border border-stone-300 px-3 py-3" name="phone" />
      </label>
      <label className="grid gap-2 font-bold">
        Preferred contact
        <select className="rounded border border-stone-300 px-3 py-3" name="preferredContact" required>
          <option>Email</option>
          <option>Phone</option>
          <option>WhatsApp</option>
        </select>
      </label>
      <label className="grid gap-2 font-bold">
        Surface
        <select className="rounded border border-stone-300 px-3 py-3" name="surface" required>
          {surfaces.map((surface) => (
            <option key={surface.id}>{surface.label}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-2 font-bold">
        Size
        <input className="rounded border border-stone-300 px-3 py-3" name="size" placeholder="Example: 80 x 100 cm" required />
      </label>
      <label className="grid gap-2 font-bold">
        Budget in shekels
        <input className="rounded border border-stone-300 px-3 py-3" type="number" name="budgetShekels" min="100" required />
      </label>
      <label className="grid gap-2 font-bold">
        Reference images
        <input className="rounded border border-dashed border-stone-400 bg-white px-3 py-6" type="file" name="images" multiple accept="image/*" />
      </label>
      <label className="grid gap-2 font-bold md:col-span-2">
        Description
        <textarea
          className="min-h-36 rounded border border-stone-300 px-3 py-3"
          name="description"
          required
          placeholder="Tell Esther about the room, mood, colors, subject, and timing."
        />
      </label>
      <label className="flex gap-3 text-sm md:col-span-2">
        <input className="mt-1" type="checkbox" name="acceptedTerms" value="true" required />
        I understand this request starts a conversation and does not guarantee a commission slot or final price.
      </label>
      {error ? <p className="rounded bg-red-50 p-3 text-sm font-semibold text-red-700 md:col-span-2">{error}</p> : null}
      <button className="rounded bg-clay px-5 py-3 font-extrabold text-chalk focus-ring md:col-span-2" disabled={pending} type="submit">
        {pending ? "Sending..." : "Send commission request"}
      </button>
    </form>
  );
}
