import type { MetadataRoute } from "next";
import { getSettings, publicArtworkWhere } from "@/lib/data";
import { prisma } from "@/lib/prisma";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const settings = await getSettings();
  const artworks = await prisma.artwork.findMany({
    where: publicArtworkWhere(),
    select: { slug: true, updatedAt: true }
  });

  const staticRoutes = ["", "/gallery", "/order-custom-artwork", "/about", "/contact"];
  return [
    ...staticRoutes.map((route) => ({
      url: `${settings.siteUrl}${route}`,
      lastModified: new Date()
    })),
    ...artworks.map((artwork) => ({
      url: `${settings.siteUrl}/art/${artwork.slug}`,
      lastModified: artwork.updatedAt
    }))
  ];
}
