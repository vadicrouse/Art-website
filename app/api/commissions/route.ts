import { NextResponse } from "next/server";
import { commissionSchema } from "@/lib/validators";
import { prisma } from "@/lib/prisma";
import { requestKey, rateLimit } from "@/lib/rate-limit";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { getSettings } from "@/lib/data";
import { sendCommissionEmails } from "@/lib/mail";

export async function POST(request: Request) {
  const limited = rateLimit(requestKey(request, "commission"), 5, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many requests. Please wait a minute and try again." }, { status: 429 });
  }

  const formData = await request.formData();
  const parsed = commissionSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success || parsed.data.company) {
    return NextResponse.json({ error: "Please check the form and try again." }, { status: 400 });
  }
  if (!parsed.data.acceptedTerms) {
    return NextResponse.json({ error: "Please accept the commission terms." }, { status: 400 });
  }

  const files = formData
    .getAll("images")
    .filter((file): file is File => file instanceof File && file.size > 0)
    .slice(0, 8);

  let uploaded: Awaited<ReturnType<typeof uploadToCloudinary>>[];
  try {
    uploaded = await Promise.all(files.map((file) => uploadToCloudinary(file, "esthers-art/commissions")));
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Image upload failed." },
      { status: 500 }
    );
  }

  const commission = await prisma.commissionRequest.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      phone: parsed.data.phone || null,
      preferredContact: parsed.data.preferredContact,
      surface: parsed.data.surface,
      size: parsed.data.size,
      budgetShekels: parsed.data.budgetShekels,
      description: parsed.data.description,
      acceptedTerms: parsed.data.acceptedTerms,
      artworkId: parsed.data.artworkId || null,
      images: {
        create: uploaded.map((image, index) => ({
          url: image.url,
          publicId: image.publicId,
          originalName: files[index]?.name ?? `reference-${index + 1}`
        }))
      }
    },
    include: { images: true }
  });

  const settings = await getSettings();
  await sendCommissionEmails({ request: commission, images: commission.images, settings });

  return NextResponse.json({ id: commission.id });
}
