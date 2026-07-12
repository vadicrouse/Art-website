import type { Metadata } from "next";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { auth } from "@/lib/auth";
import { getSettings } from "@/lib/data";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSettings();

  return {
    metadataBase: new URL(settings.siteUrl),
    title: {
      default: `${settings.siteName} | Premium Artist Portfolio`,
      template: `%s | ${settings.siteName}`
    },
    description: settings.siteDescription,
    openGraph: {
      title: settings.siteName,
      description: settings.siteDescription,
      url: settings.siteUrl,
      siteName: settings.siteName,
      images: ["/assets/hero-studio.png"],
      type: "website"
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const [session, settings] = await Promise.all([auth(), getSettings()]);

  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <SiteHeader settings={settings} isAdmin={Boolean(session?.user)} />
        <main>{children}</main>
        <SiteFooter settings={settings} />
      </body>
    </html>
  );
}
