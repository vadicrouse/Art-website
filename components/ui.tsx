import Link from "next/link";
import { clsx } from "clsx";

export function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "inline-flex min-h-12 items-center justify-center rounded px-5 py-3 font-bold transition focus-ring",
        variant === "primary"
          ? "bg-clay text-chalk hover:bg-[#8f342b]"
          : "border border-chalk/60 bg-chalk/10 text-chalk hover:bg-chalk/20"
      )}
    >
      {children}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  copy
}: {
  eyebrow: string;
  title: string;
  copy?: string;
}) {
  return (
    <div className="mb-8 grid gap-4 md:grid-cols-[minmax(0,720px)_minmax(260px,420px)] md:items-end md:justify-between">
      <div>
        <p className="mb-3 text-sm font-extrabold uppercase text-gold">{eyebrow}</p>
        <h2 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
      </div>
      {copy ? <p className="text-stone-600 md:pb-2">{copy}</p> : null}
    </div>
  );
}
