import { ArtworkStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export async function getSettings() {
  const settings = await prisma.siteSettings.findUnique({ where: { id: "settings" } });
  if (settings) return settings;

  return prisma.siteSettings.create({
    data: {
      id: "settings",
      siteName: "Esther's Art",
      siteDescription: "Premium original artwork, commissions, and material-led studio pieces by Esther.",
      siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
      artistEmail: process.env.ARTIST_EMAIL ?? "esther@example.com",
      artistPhone: "+972-50-000-0000",
      instagramUrl: "https://instagram.com/esthersart",
      facebookUrl: "https://facebook.com/esthersart",
      whatsappUrl: "https://wa.me/972500000000",
      bitPhone: "+972-50-000-0000",
      paypalMerchantEmail: process.env.PAYPAL_MERCHANT_EMAIL ?? "payments@example.com"
    }
  });
}

export function publicArtworkWhere() {
  return {
    visible: true,
    status: { in: [ArtworkStatus.PUBLISHED, ArtworkStatus.SOLD] }
  };
}

export async function getPublicArtwork(params?: {
  category?: string;
  query?: string;
  featured?: boolean;
  take?: number;
}) {
  return prisma.artwork.findMany({
    where: {
      ...publicArtworkWhere(),
      ...(params?.featured ? { isFeatured: true } : {}),
      ...(params?.category ? { category: { slug: params.category } } : {}),
      ...(params?.query
        ? {
            OR: [
              { title: { contains: params.query, mode: "insensitive" } },
              { description: { contains: params.query, mode: "insensitive" } },
              { story: { contains: params.query, mode: "insensitive" } }
            ]
          }
        : {})
    },
    include: {
      category: true,
      surfaceOption: true,
      images: { orderBy: { sortOrder: "asc" } }
    },
    orderBy: [{ isFeatured: "desc" }, { publishedAt: "desc" }, { createdAt: "desc" }],
    take: params?.take
  });
}

export async function getArtworkBySlug(slug: string) {
  return prisma.artwork.findFirst({
    where: { slug, ...publicArtworkWhere() },
    include: {
      category: true,
      surfaceOption: true,
      images: { orderBy: { sortOrder: "asc" } }
    }
  });
}

export async function getGalleryFilters() {
  const [categories, surfaces] = await Promise.all([
    prisma.category.findMany({ orderBy: [{ sortOrder: "asc" }, { name: "asc" }] }),
    prisma.surfaceOption.findMany({ where: { active: true }, orderBy: [{ sortOrder: "asc" }, { label: "asc" }] })
  ]);

  return { categories, surfaces };
}
