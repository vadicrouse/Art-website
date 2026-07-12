import { NextResponse } from "next/server";
import { ArtworkStatus } from "@prisma/client";
import { getSettings } from "@/lib/data";
import { createPayPalCheckoutUrl } from "@/lib/payments";
import { prisma } from "@/lib/prisma";
import { rateLimit, requestKey } from "@/lib/rate-limit";
import { orderSchema } from "@/lib/validators";

export async function POST(request: Request) {
  const limited = rateLimit(requestKey(request, "order"), 8, 60_000);
  if (!limited.ok) {
    return NextResponse.json({ error: "Too many order attempts. Please wait a minute and try again." }, { status: 429 });
  }

  const formData = await request.formData();
  const parsed = orderSchema.safeParse(Object.fromEntries(formData.entries()));
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the order form." }, { status: 400 });
  }

  const artwork = await prisma.artwork.findUnique({ where: { id: parsed.data.artworkId } });
  if (!artwork || !artwork.visible || artwork.status !== ArtworkStatus.PUBLISHED || !artwork.priceShekels) {
    return NextResponse.json({ error: "This artwork is not available for purchase." }, { status: 400 });
  }

  const order = await prisma.order.create({
    data: {
      artworkId: artwork.id,
      customerName: parsed.data.customerName,
      customerEmail: parsed.data.customerEmail,
      customerPhone: parsed.data.customerPhone || null,
      paymentMethod: parsed.data.paymentMethod,
      amountShekels: artwork.priceShekels,
      notes: parsed.data.notes || null
    }
  });

  await getSettings();

  if (parsed.data.paymentMethod === "PAYPAL") {
    const redirectUrl = await createPayPalCheckoutUrl(order.id);
    if (redirectUrl) {
      return NextResponse.json({ orderId: order.id, redirectUrl });
    }
  }

  return NextResponse.json({ orderId: order.id, redirectUrl: `/order-success?order=${order.id}` });
}
