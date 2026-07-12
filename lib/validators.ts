import { z } from "zod";

export const commissionSchema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email(),
  phone: z.string().max(40).optional().or(z.literal("")),
  preferredContact: z.enum(["Email", "Phone", "WhatsApp"]),
  surface: z.string().min(2).max(120),
  size: z.string().min(2).max(120),
  budgetShekels: z.coerce.number().int().min(100).max(500000),
  description: z.string().min(20).max(5000),
  acceptedTerms: z.coerce.boolean(),
  artworkId: z.string().optional().or(z.literal("")),
  company: z.string().max(0).optional()
});

export const artworkSchema = z.object({
  title: z.string().min(2).max(160),
  slug: z.string().min(2).max(180),
  description: z.string().min(10).max(1000),
  story: z.string().min(10).max(5000),
  priceShekels: z.coerce.number().int().min(0).optional(),
  dimensions: z.string().min(2).max(120),
  categoryId: z.string().min(1),
  surfaceOptionId: z.string().optional().or(z.literal("")),
  status: z.enum(["DRAFT", "PUBLISHED", "SOLD", "HIDDEN"]),
  isFeatured: z.coerce.boolean().default(false),
  visible: z.coerce.boolean().default(true),
  allowRecreation: z.coerce.boolean().default(false),
  seoTitle: z.string().max(160).optional(),
  seoDescription: z.string().max(260).optional()
});

export const orderSchema = z.object({
  artworkId: z.string().min(1),
  customerName: z.string().min(2).max(120),
  customerEmail: z.string().email(),
  customerPhone: z.string().max(40).optional().or(z.literal("")),
  paymentMethod: z.enum(["PAYPAL", "BIT"]),
  notes: z.string().max(1000).optional().or(z.literal(""))
});
