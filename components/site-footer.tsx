import Link from "next/link";
import { Facebook, Instagram, Mail, MessageCircle } from "lucide-react";
import type { SiteSettings } from "@prisma/client";

export function SiteFooter({ settings }: { settings: SiteSettings }) {
  const links = [
    { href: settings.instagramUrl, label: "Instagram", icon: Instagram },
    { href: settings.facebookUrl, label: "Facebook", icon: Facebook },
    { href: settings.whatsappUrl, label: "WhatsApp", icon: MessageCircle },
    { href: `mailto:${settings.artistEmail}`, label: "Email", icon: Mail }
  ].filter((item) => item.href);

  return (
    <footer className="bg-ink text-chalk">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1fr_auto]">
        <div>
          <Link className="font-serif text-2xl font-bold focus-ring" href="/">
            {settings.siteName}
          </Link>
          <p className="mt-3 max-w-xl text-chalk/70">{settings.siteDescription}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {links.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                className="inline-flex h-11 w-11 items-center justify-center rounded border border-chalk/20 transition hover:bg-chalk/10 focus-ring"
                href={item.href ?? "#"}
                key={item.label}
                aria-label={item.label}
              >
                <Icon size={19} />
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
