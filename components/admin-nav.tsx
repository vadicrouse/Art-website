import Link from "next/link";
import { logoutAction } from "@/app/admin/actions";

const links = [
  ["Dashboard", "/admin"],
  ["Artworks", "/admin/artworks"],
  ["Commissions", "/admin/commissions"],
  ["Orders", "/admin/orders"],
  ["FAQs", "/admin/faqs"],
  ["Surfaces", "/admin/surfaces"],
  ["Settings", "/admin/settings"]
];

export function AdminNav() {
  return (
    <aside className="border-b border-stone-200 bg-chalk lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div className="sticky top-16 p-4">
        <p className="font-serif text-2xl font-bold">Admin</p>
        <nav className="mt-6 grid gap-1">
          {links.map(([label, href]) => (
            <Link className="rounded px-3 py-2 font-semibold hover:bg-stone-100 focus-ring" href={href} key={href}>
              {label}
            </Link>
          ))}
        </nav>
        <form action={logoutAction} className="mt-6">
          <button className="rounded border border-stone-300 px-3 py-2 font-bold focus-ring" type="submit">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
