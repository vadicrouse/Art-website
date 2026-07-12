import { deleteFAQAction, saveFAQAction } from "@/app/admin/actions";
import { prisma } from "@/lib/prisma";

export default async function AdminFAQsPage() {
  const faqs = await prisma.fAQ.findMany({ orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] });

  return (
    <section>
      <p className="text-sm font-extrabold uppercase text-gold">Content</p>
      <h1 className="mt-2 font-serif text-5xl">FAQ editor</h1>
      <form action={saveFAQAction} className="mt-8 grid gap-4 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft">
        <input className="rounded border border-stone-300 px-3 py-3" name="question" placeholder="Question" required />
        <textarea className="rounded border border-stone-300 px-3 py-3" name="answer" placeholder="Answer" required />
        <input className="rounded border border-stone-300 px-3 py-3" name="sortOrder" type="number" defaultValue="0" />
        <label className="flex gap-2 font-bold"><input type="checkbox" name="published" defaultChecked /> Published</label>
        <button className="rounded bg-ink px-5 py-3 font-bold text-chalk focus-ring" type="submit">Add FAQ</button>
      </form>
      <div className="mt-6 grid gap-4">
        {faqs.map((faq) => (
          <form action={saveFAQAction} className="grid gap-3 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft" key={faq.id}>
            <input type="hidden" name="id" value={faq.id} />
            <input className="rounded border border-stone-300 px-3 py-3" name="question" defaultValue={faq.question} />
            <textarea className="rounded border border-stone-300 px-3 py-3" name="answer" defaultValue={faq.answer} />
            <input className="rounded border border-stone-300 px-3 py-3" name="sortOrder" type="number" defaultValue={faq.sortOrder} />
            <label className="flex gap-2 font-bold"><input type="checkbox" name="published" defaultChecked={faq.published} /> Published</label>
            <div className="flex gap-3">
              <button className="rounded bg-ink px-4 py-2 font-bold text-chalk focus-ring" type="submit">Save</button>
              <button formAction={deleteFAQAction} className="rounded border border-clay px-4 py-2 font-bold text-clay focus-ring" type="submit">Delete</button>
            </div>
          </form>
        ))}
      </div>
    </section>
  );
}
