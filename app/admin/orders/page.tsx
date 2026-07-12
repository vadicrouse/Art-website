import { updateOrderStatusAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";
import { formatShekels } from "@/lib/payments";

const statuses = ["PENDING", "PAID", "FULFILLED", "CANCELLED", "REFUNDED"];

export default async function AdminOrdersPage() {
  const orders = await prisma.order.findMany({ include: { artwork: true }, orderBy: { createdAt: "desc" } });

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Commerce</p>
      <h1 className="mt-2 font-serif text-5xl">Orders</h1>
      <div className="mt-8 grid gap-4">
        {orders.map((order) => (
          <article className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft" key={order.id}>
            <div className="flex flex-col justify-between gap-4 md:flex-row">
              <div>
                <h2 className="font-serif text-2xl">{order.artwork.title}</h2>
                <p className="text-stone-600">{order.customerName} · {order.customerEmail}</p>
                <p className="mt-2 text-sm text-stone-500">{order.paymentMethod} · {formatShekels(order.amountShekels)} · {order.paymentReference ?? "No reference"}</p>
              </div>
              <form action={updateOrderStatusAction} className="flex gap-2">
                <input type="hidden" name="id" value={order.id} />
                <select className="rounded border border-stone-300 px-3 py-2" name="status" defaultValue={order.status}>
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
                <button className="rounded bg-ink px-4 py-2 font-bold text-chalk focus-ring" type="submit">Save</button>
              </form>
            </div>
            {order.notes ? <p className="mt-4 text-stone-700">{order.notes}</p> : null}
          </article>
        ))}
      </div>
    </section>
  );
}
