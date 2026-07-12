import { hash } from "bcryptjs";
import { ArtworkStatus } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { slugify } from "../lib/slug";

async function main() {
  const adminEmail = process.env.ADMIN_EMAIL ?? "admin@esthers-art.local";
  const adminPassword = process.env.ADMIN_PASSWORD ?? "ChangeMe123!";

  await prisma.user.upsert({
    where: { email: adminEmail },
    update: {},
    create: {
      email: adminEmail,
      name: "Esther Admin",
      passwordHash: await hash(adminPassword, 12)
    }
  });

  const settings = await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: {},
    create: {
      id: "settings",
      siteName: "Esther's Art",
      siteDescription: "Premium original paintings, ceramic objects, textile studies, and custom artwork by Esther.",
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

  const categoryData = ["Paintings", "Ceramic Objects", "Textile Studies"];
  const categories = await Promise.all(
    categoryData.map((name, index) =>
      prisma.category.upsert({
        where: { slug: slugify(name) },
        update: { sortOrder: index },
        create: { name, slug: slugify(name), sortOrder: index }
      })
    )
  );

  const surfaceLabels = ["Canvas", "Paper", "Ceramic", "Linen", "Wood Panel"];
  const surfaces = await Promise.all(
    surfaceLabels.map((label, index) =>
      prisma.surfaceOption.upsert({
        where: { id: slugify(label) },
        update: { label, active: true, sortOrder: index },
        create: { id: slugify(label), label, active: true, sortOrder: index }
      })
    )
  );

  const artworks = [
    {
      title: "Field Notes in Red",
      description: "Layered pigment, graphite, and warm paper texture with saturated red and green passages.",
      story: "A tactile abstract painting built from translucent washes, erased graphite marks, and dense color blocks.",
      priceShekels: 1800,
      dimensions: "76 x 76 cm",
      category: categories[0],
      surface: surfaces[1],
      image: "/assets/work-abstract.png",
      featured: true
    },
    {
      title: "Cobalt Vessel Study",
      description: "A hand-built ceramic vessel with cobalt and charcoal markings.",
      story: "An intimate ceramic object shaped slowly by hand and finished with restrained painted marks.",
      priceShekels: 950,
      dimensions: "36 cm tall",
      category: categories[1],
      surface: surfaces[2],
      image: "/assets/work-ceramic.png",
      featured: true
    },
    {
      title: "Stitched Weather",
      description: "Layered linen, stitched paper, ink stains, and hand-dyed panels.",
      story: "A textile wall piece for quiet rooms, designed around small weather shifts in color and cloth.",
      priceShekels: 2400,
      dimensions: "106 x 132 cm",
      category: categories[2],
      surface: surfaces[3],
      image: "/assets/work-textile.png",
      featured: false
    }
  ];

  for (const artwork of artworks) {
    const slug = slugify(artwork.title);
    await prisma.artwork.upsert({
      where: { slug },
      update: {},
      create: {
        title: artwork.title,
        slug,
        description: artwork.description,
        story: artwork.story,
        priceShekels: artwork.priceShekels,
        dimensions: artwork.dimensions,
        status: ArtworkStatus.PUBLISHED,
        visible: true,
        isFeatured: artwork.featured,
        allowRecreation: true,
        publishedAt: new Date(),
        categoryId: artwork.category.id,
        surfaceOptionId: artwork.surface.id,
        images: {
          create: {
            url: artwork.image,
            alt: artwork.title,
            sortOrder: 0
          }
        }
      }
    });
  }

  const faqs = [
    {
      question: "Do you ship artwork?",
      answer: "Yes. Shipping is arranged after checkout based on artwork size, framing, and destination."
    },
    {
      question: "Can I request a custom piece?",
      answer: "Yes. Use the custom artwork form with your preferred surface, size, budget, and reference images."
    },
    {
      question: "Can a sold artwork be recreated?",
      answer: "Some sold works can inspire a new commission. Exact recreation is offered only when Esther allows it for that piece."
    }
  ];

  await Promise.all(
    faqs.map((faq, index) =>
      prisma.fAQ.upsert({
        where: { id: `seed-faq-${index}` },
        update: faq,
        create: { id: `seed-faq-${index}`, ...faq, sortOrder: index }
      })
    )
  );

  console.log(`Seeded ${settings.siteName} with admin ${adminEmail}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
