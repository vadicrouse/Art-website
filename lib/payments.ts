import { prisma } from "@/lib/prisma";

export function formatShekels(amount?: number | null) {
  if (amount == null) return "Price on request";
  return new Intl.NumberFormat("he-IL", {
    style: "currency",
    currency: "ILS",
    maximumFractionDigits: 0
  }).format(amount);
}

export async function createBitInstructions(orderId: string) {
  const [order, settings] = await Promise.all([
    prisma.order.findUnique({ where: { id: orderId }, include: { artwork: true } }),
    prisma.siteSettings.findUnique({ where: { id: "settings" } })
  ]);

  if (!order || !settings?.bitPhone) {
    return null;
  }

  return {
    amountShekels: order.amountShekels,
    phone: settings.bitPhone,
    memo: `Order ${order.id.slice(0, 8)} - ${order.artwork.title}`
  };
}

export async function createPayPalCheckoutUrl(orderId: string) {
  const [order, settings] = await Promise.all([
    prisma.order.findUnique({ where: { id: orderId }, include: { artwork: true } }),
    prisma.siteSettings.findUnique({ where: { id: "settings" } })
  ]);

  if (!order || !settings?.paypalMerchantEmail) return null;

  const params = new URLSearchParams({
    business: settings.paypalMerchantEmail,
    cmd: "_xclick",
    item_name: order.artwork.title,
    amount: String(order.amountShekels),
    currency_code: "ILS",
    custom: order.id,
    return: `${settings.siteUrl}/order-success?order=${order.id}`,
    cancel_return: `${settings.siteUrl}/art/${order.artwork.slug}`
  });

  return `https://www.paypal.com/cgi-bin/webscr?${params.toString()}`;
}
