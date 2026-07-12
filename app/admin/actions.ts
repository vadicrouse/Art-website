"use server";

import { ArtworkStatus, CommissionStatus, OrderStatus } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { signIn, signOut, auth } from "@/lib/auth";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/slug";
import { artworkSchema } from "@/lib/validators";

async function requireAdmin() {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");
  return session;
}

function visibilityFor(status: ArtworkStatus, price?: number | null, requestedVisible = true) {
  if (status === ArtworkStatus.HIDDEN || status === ArtworkStatus.DRAFT) return false;
  if (status === ArtworkStatus.SOLD && (price ?? 0) < 700) return false;
  return requestedVisible;
}

export async function loginAction(formData: FormData) {
  await signIn("credentials", {
    email: String(formData.get("email")),
    password: String(formData.get("password")),
    redirectTo: "/admin"
  });
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}

export async function saveArtworkAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const parsed = artworkSchema.parse({
    title: formData.get("title"),
    slug: slugify(String(formData.get("slug") || formData.get("title"))),
    description: formData.get("description"),
    story: formData.get("story"),
    priceShekels: formData.get("priceShekels") || undefined,
    dimensions: formData.get("dimensions"),
    categoryId: formData.get("categoryId"),
    surfaceOptionId: formData.get("surfaceOptionId") || "",
    status: formData.get("status"),
    isFeatured: formData.get("isFeatured") === "on",
    visible: formData.get("visible") === "on",
    allowRecreation: formData.get("allowRecreation") === "on",
    seoTitle: formData.get("seoTitle") || undefined,
    seoDescription: formData.get("seoDescription") || undefined
  });

  const status = parsed.status as ArtworkStatus;
  const visible = visibilityFor(status, parsed.priceShekels, parsed.visible);
  const files = formData
    .getAll("images")
    .filter((file): file is File => file instanceof File && file.size > 0)
    .slice(0, 12);
  const uploaded = await Promise.all(files.map((file) => uploadToCloudinary(file, "esthers-art/artworks")));

  const data = {
    title: parsed.title,
    slug: parsed.slug,
    description: parsed.description,
    story: parsed.story,
    priceShekels: parsed.priceShekels || null,
    dimensions: parsed.dimensions,
    categoryId: parsed.categoryId,
    surfaceOptionId: parsed.surfaceOptionId || null,
    status,
    visible,
    isFeatured: parsed.isFeatured,
    allowRecreation: parsed.allowRecreation,
    seoTitle: parsed.seoTitle || null,
    seoDescription: parsed.seoDescription || null,
    publishedAt: status === ArtworkStatus.PUBLISHED || status === ArtworkStatus.SOLD ? new Date() : null
  };

  const artwork = id
    ? await prisma.artwork.update({ where: { id }, data })
    : await prisma.artwork.create({ data });

  if (uploaded.length) {
    await prisma.artworkImage.createMany({
      data: uploaded.map((image, index) => ({
        artworkId: artwork.id,
        url: image.url,
        publicId: image.publicId,
        width: image.width,
        height: image.height,
        alt: parsed.title,
        sortOrder: index
      }))
    });
  }

  revalidatePath("/");
  revalidatePath("/gallery");
  revalidatePath(`/art/${artwork.slug}`);
  redirect("/admin/artworks");
}

export async function deleteArtworkAction(formData: FormData) {
  await requireAdmin();
  await prisma.artwork.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/gallery");
  redirect("/admin/artworks");
}

export async function removeArtworkImageAction(formData: FormData) {
  await requireAdmin();
  await prisma.artworkImage.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/admin/artworks");
}

export async function updateCommissionStatusAction(formData: FormData) {
  await requireAdmin();
  await prisma.commissionRequest.update({
    where: { id: String(formData.get("id")) },
    data: { status: formData.get("status") as CommissionStatus }
  });
  revalidatePath("/admin/commissions");
}

export async function updateOrderStatusAction(formData: FormData) {
  await requireAdmin();
  await prisma.order.update({
    where: { id: String(formData.get("id")) },
    data: { status: formData.get("status") as OrderStatus }
  });
  revalidatePath("/admin/orders");
}

export async function saveFAQAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const data = {
    question: String(formData.get("question")),
    answer: String(formData.get("answer")),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
    published: formData.get("published") === "on"
  };
  if (id) {
    await prisma.fAQ.update({ where: { id }, data });
  } else {
    await prisma.fAQ.create({ data });
  }
  revalidatePath("/contact");
  revalidatePath("/admin/faqs");
}

export async function deleteFAQAction(formData: FormData) {
  await requireAdmin();
  await prisma.fAQ.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/contact");
  revalidatePath("/admin/faqs");
}

export async function saveSurfaceAction(formData: FormData) {
  await requireAdmin();
  const id = String(formData.get("id") ?? "");
  const data = {
    label: String(formData.get("label")),
    sortOrder: Number(formData.get("sortOrder") ?? 0),
    active: formData.get("active") === "on"
  };
  if (id) {
    await prisma.surfaceOption.update({ where: { id }, data });
  } else {
    await prisma.surfaceOption.create({ data });
  }
  revalidatePath("/order-custom-artwork");
  revalidatePath("/admin/surfaces");
}

export async function deleteSurfaceAction(formData: FormData) {
  await requireAdmin();
  await prisma.surfaceOption.delete({ where: { id: String(formData.get("id")) } });
  revalidatePath("/order-custom-artwork");
  revalidatePath("/admin/surfaces");
}

export async function saveSettingsAction(formData: FormData) {
  await requireAdmin();
  await prisma.siteSettings.upsert({
    where: { id: "settings" },
    update: {
      siteName: String(formData.get("siteName")),
      siteDescription: String(formData.get("siteDescription")),
      siteUrl: String(formData.get("siteUrl")),
      artistEmail: String(formData.get("artistEmail")),
      artistPhone: String(formData.get("artistPhone") || ""),
      instagramUrl: String(formData.get("instagramUrl") || ""),
      facebookUrl: String(formData.get("facebookUrl") || ""),
      whatsappUrl: String(formData.get("whatsappUrl") || ""),
      bitPhone: String(formData.get("bitPhone") || ""),
      paypalMerchantEmail: String(formData.get("paypalMerchantEmail") || "")
    },
    create: {
      id: "settings",
      siteName: String(formData.get("siteName")),
      siteDescription: String(formData.get("siteDescription")),
      siteUrl: String(formData.get("siteUrl")),
      artistEmail: String(formData.get("artistEmail")),
      artistPhone: String(formData.get("artistPhone") || ""),
      instagramUrl: String(formData.get("instagramUrl") || ""),
      facebookUrl: String(formData.get("facebookUrl") || ""),
      whatsappUrl: String(formData.get("whatsappUrl") || ""),
      bitPhone: String(formData.get("bitPhone") || ""),
      paypalMerchantEmail: String(formData.get("paypalMerchantEmail") || "")
    }
  });
  revalidatePath("/", "layout");
  revalidatePath("/admin/settings");
}
