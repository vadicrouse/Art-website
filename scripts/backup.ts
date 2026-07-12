import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { prisma } from "../lib/prisma";

async function main() {
  const backupDir = join(process.cwd(), "backups");
  await mkdir(backupDir, { recursive: true });
  const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = join(backupDir, `esthers-art-${timestamp}.json`);

  const [settings, categories, surfaces, artworks, orders, commissions, faqs] = await Promise.all([
    prisma.siteSettings.findMany(),
    prisma.category.findMany(),
    prisma.surfaceOption.findMany(),
    prisma.artwork.findMany({ include: { images: true } }),
    prisma.order.findMany(),
    prisma.commissionRequest.findMany({ include: { images: true } }),
    prisma.fAQ.findMany()
  ]);

  await writeFile(
    file,
    JSON.stringify({ exportedAt: new Date().toISOString(), settings, categories, surfaces, artworks, orders, commissions, faqs }, null, 2),
    "utf8"
  );
  console.log(`Backup written to ${file}`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
