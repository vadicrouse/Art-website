import nodemailer from "nodemailer";
import type { CommissionRequest, CommissionImage, SiteSettings } from "@prisma/client";

function getTransport() {
  if (!process.env.SMTP_HOST) {
    return null;
  }

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD
    }
  });
}

export async function sendCommissionEmails({
  request,
  images,
  settings
}: {
  request: CommissionRequest;
  images: CommissionImage[];
  settings: SiteSettings;
}) {
  const transport = getTransport();
  if (!transport) {
    console.info("SMTP is not configured; commission emails were skipped.");
    return;
  }

  const from = process.env.EMAIL_FROM ?? settings.artistEmail;
  const imageList = images.map((image) => `- ${image.originalName}: ${image.url}`).join("\n") || "No images uploaded.";

  await transport.sendMail({
    from,
    to: settings.artistEmail,
    subject: `New commission request from ${request.name}`,
    text: [
      `Name: ${request.name}`,
      `Email: ${request.email}`,
      `Phone: ${request.phone ?? "Not provided"}`,
      `Preferred contact: ${request.preferredContact}`,
      `Surface: ${request.surface}`,
      `Size: ${request.size}`,
      `Budget: ₪${request.budgetShekels}`,
      "",
      request.description,
      "",
      "Uploaded references:",
      imageList
    ].join("\n")
  });

  await transport.sendMail({
    from,
    to: request.email,
    subject: `Your commission request was received by ${settings.siteName}`,
    text: [
      `Hi ${request.name},`,
      "",
      `Thank you for contacting ${settings.siteName}. Your commission request was received and Esther will reply using your preferred contact method.`,
      "",
      `Surface: ${request.surface}`,
      `Size: ${request.size}`,
      `Budget: ₪${request.budgetShekels}`,
      "",
      "Your description:",
      request.description
    ].join("\n")
  });
}
