"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import type { SiteSettings } from "@prisma/client";

const nav = [
  { href: "/gallery", label: "Gallery" },
  { href: "/order-custom-artwork", label: "Custom Art" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" }
];

export function SiteHeader({ settings, isAdmin }: { settings: SiteSettings; isAdmin: boolean }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-chalk/20 bg-ink/90 text-chalk backdrop-blur-xl">
      <div className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link className="font-serif text-xl font-bold focus-ring" href="/">
          {settings.siteName}
        </Link>
        <button
          className="inline-flex h-11 w-11 items-center justify-center rounded border border-chalk/30 md:hidden"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        <nav className="hidden items-center gap-6 text-sm font-semibold md:flex" aria-label="Main navigation">
          {nav.map((item) => (
            <Link className="opacity-85 transition hover:opacity-100 focus-ring" href={item.href} key={item.href}>
              {item.label}
            </Link>
          ))}
          {isAdmin ? (
            <Link className="rounded bg-chalk px-4 py-2 text-ink focus-ring" href="/admin">
              Admin
            </Link>
          ) : null}
        </nav>
      </div>
      {open ? (
        <nav className="grid gap-1 border-t border-chalk/15 bg-ink px-4 py-4 md:hidden" aria-label="Mobile navigation">
          {nav.map((item) => (
            <Link
              className="rounded px-2 py-3 font-semibold focus-ring"
              href={item.href}
              key={item.href}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {isAdmin ? (
            <Link className="rounded bg-chalk px-3 py-3 font-bold text-ink focus-ring" href="/admin" onClick={() => setOpen(false)}>
              Admin
            </Link>
          ) : null}
        </nav>
      ) : null}
    </header>
  );
}
