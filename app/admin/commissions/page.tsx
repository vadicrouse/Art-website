import { updateCommissionStatusAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

const statuses = ["NEW", "CONTACTED", "QUOTED", "IN_PROGRESS", "COMPLETED", "DECLINED"];

export default async function AdminCommissionsPage() {
  const requests = await prisma.commissionRequest.findMany({
    include: { images: true, artwork: true },
    orderBy: { createdAt: "desc" }
  });

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Requests</p>
      <h1 className="mt-2 font-serif text-5xl">Commission requests</h1>
      <div className="mt-8 grid gap-4">
        {requests.map((request) => (
          <article className="rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft" key={request.id}>
            <div className="flex flex-col justify-between gap-4 md:flex-row">
              <div>
                <h2 className="font-serif text-2xl">{request.name}</h2>
                <p className="text-stone-600">{request.email} {request.phone ? `· ${request.phone}` : ""}</p>
                <p className="mt-2 text-sm text-stone-500">Surface: {request.surface} · Size: {request.size} · Budget: ₪{request.budgetShekels}</p>
                {request.artwork ? <p className="mt-1 text-sm text-cobalt">Inspired by {request.artwork.title}</p> : null}
              </div>
              <form action={updateCommissionStatusAction} className="flex gap-2">
                <input type="hidden" name="id" value={request.id} />
                <select className="rounded border border-stone-300 px-3 py-2" name="status" defaultValue={request.status}>
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
                <button className="rounded bg-ink px-4 py-2 font-bold text-chalk focus-ring" type="submit">Save</button>
              </form>
            </div>
            <p className="mt-4 whitespace-pre-wrap text-stone-700">{request.description}</p>
            {request.images.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {request.images.map((image) => (
                  <a className="rounded border border-stone-300 px-3 py-2 text-sm font-bold focus-ring" href={image.url} key={image.id}>
                    {image.originalName}
                  </a>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>
    </section>
  );
}
