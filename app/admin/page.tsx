import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function AdminDashboardPage() {
  const [artworks, commissions, orders, revenue, newestCommissions] = await Promise.all([
    prisma.artwork.count(),
    prisma.commissionRequest.count(),
    prisma.order.count(),
    prisma.order.aggregate({ _sum: { amountShekels: true }, where: { status: "PAID" } }),
    prisma.commissionRequest.findMany({ orderBy: { createdAt: "desc" }, take: 5 })
  ]);

  const cards = [
    ["Artworks", artworks],
    ["Commission requests", commissions],
    ["Orders", orders],
    ["Paid revenue", `₪${revenue._sum.amountShekels ?? 0}`]
  ];

  return (
    <section>
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-extrabold uppercase text-gold">Overview</p>
          <h1 className="mt-2 font-serif text-5xl">Dashboard</h1>
        </div>
        <Link className="rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" href="/admin/artworks/new">
          Add artwork
        </Link>
      </div>
      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {cards.map(([label, value]) => (
          <div className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft" key={label}>
            <p className="text-sm font-bold uppercase text-stone-500">{label}</p>
            <p className="mt-3 font-serif text-4xl">{value}</p>
          </div>
        ))}
      </div>
      <div className="mt-8 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft">
        <h2 className="font-serif text-3xl">Newest commission requests</h2>
        <div className="mt-5 grid gap-3">
          {newestCommissions.map((item) => (
            <Link className="rounded border border-stone-200 bg-white p-4 focus-ring" href="/admin/commissions" key={item.id}>
              <span className="font-bold">{item.name}</span>
              <span className="ml-3 text-sm text-stone-500">{item.status}</span>
              <p className="mt-1 line-clamp-1 text-stone-600">{item.description}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
