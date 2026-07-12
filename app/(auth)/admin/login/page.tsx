import { redirect } from "next/navigation";
import { loginAction } from "@/app/admin/actions";
import { auth } from "@/lib/auth";

export default async function AdminLoginPage() {
  const session = await auth();
  if (session?.user) redirect("/admin");

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-16">
      <p className="text-sm font-extrabold uppercase text-gold">Secure admin</p>
      <h1 className="mt-3 font-serif text-5xl">Sign in</h1>
      <form action={loginAction} className="mt-8 grid gap-4 rounded-lg border border-stone-200 bg-chalk p-5 shadow-soft">
        <label className="grid gap-2 font-bold">
          Email
          <input className="rounded border border-stone-300 px-3 py-3" type="email" name="email" required />
        </label>
        <label className="grid gap-2 font-bold">
          Password
          <input className="rounded border border-stone-300 px-3 py-3" type="password" name="password" required />
        </label>
        <button className="rounded bg-ink px-5 py-3 font-extrabold text-chalk focus-ring" type="submit">
          Sign in
        </button>
      </form>
    </section>
  );
}
