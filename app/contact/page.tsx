import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Esther's Art, browse social links, and read frequently asked questions."
};

export default async function ContactPage() {
  const [settings, faqs] = await Promise.all([
    getSettings(),
    prisma.fAQ.findMany({ where: { published: true }, orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] })
  ]);

  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:py-16">
      <p className="text-sm font-extrabold uppercase text-gold">Contact</p>
      <h1 className="mt-3 font-serif text-5xl leading-tight">Studio inquiries and collector support</h1>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <a className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft focus-ring" href={`mailto:${settings.artistEmail}`}>
          <span className="text-sm font-bold uppercase text-cobalt">Email</span>
          <strong className="mt-2 block text-xl">{settings.artistEmail}</strong>
        </a>
        {settings.whatsappUrl ? (
          <a className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft focus-ring" href={settings.whatsappUrl}>
            <span className="text-sm font-bold uppercase text-cobalt">WhatsApp</span>
            <strong className="mt-2 block text-xl">Message Esther</strong>
          </a>
        ) : null}
      </div>
      <div className="mt-12">
        <h2 className="font-serif text-4xl">Frequently asked questions</h2>
        <div className="mt-6 grid gap-4">
          {faqs.map((faq) => (
            <details className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft" key={faq.id}>
              <summary className="cursor-pointer font-bold">{faq.question}</summary>
              <p className="mt-3 text-stone-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
