# Esther's Art

A production-ready premium artist portfolio and ecommerce site built with Next.js, TypeScript, Tailwind, Prisma, Postgres, NextAuth, Cloudinary, PayPal, and Bit payment support.

## Features

- Mobile-first public site with hero, intro, featured art, newest pieces, gallery filters, categories, and search.
- SEO-friendly artwork pages at `/art/[slug]` with image zoom, metadata, sold badges, and sold artwork commission flow.
- Custom artwork request page with editable surface options, budget, preferred contact, terms checkbox, and multiple image uploads.
- Commission submissions save to Postgres, upload references to Cloudinary, email the artist, email the customer, and redirect to a success page.
- Contact page with editable FAQ and social links.
- Secure admin dashboard using NextAuth credentials auth.
- Admin artwork management: add, edit, hide, delete, publish, upload multiple images, title, description, price in shekels, category, dimensions, surface, status, and featured toggle.
- Sold logic: sold artwork priced at ₪700 or higher stays visible with a sold badge and commission CTA; sold artwork below ₪700 auto-hides.
- Admin order statuses, commission statuses, analytics overview, FAQ editor, surface option editor, and basic settings.
- Next Image optimization, Cloudinary upload transformations, sitemap, robots, security headers, rate limiting, honeypot spam protection, and JSON backups.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Copy environment variables:

```bash
cp .env.example .env
```

3. Update `.env` with a Postgres `DATABASE_URL`, `AUTH_SECRET`, artist email, Cloudinary credentials, SMTP credentials, PayPal merchant email, and Bit phone in the admin settings.

4. Run migrations and seed data:

```bash
npm run prisma:deploy
npm run prisma:seed
```

5. Start development:

```bash
npm run dev
```

Open `http://localhost:3000`.

## Admin

Admin login is at `/admin/login`.

Seed credentials come from:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Change them before production.

## Deployment

1. Create a managed Postgres database.
2. Add all variables from `.env.example` to the hosting provider.
3. Set `NEXT_PUBLIC_SITE_URL` and `NEXTAUTH_URL` to the production URL.
4. Deploy with:

```bash
npm run build
npm run prisma:deploy
npm run prisma:seed
npm run start
```

For Vercel, set the build command to `npm run build` and run `npm run prisma:deploy` during deployment or as a post-deploy job.

## Backups

Run:

```bash
npm run backup
```

Backups are written to `backups/` as timestamped JSON exports. Store these outside the server for disaster recovery.

## Payment Notes

- PayPal uses the configured merchant email and creates a checkout URL for artwork orders.
- Bit orders save as pending and show the customer the configured Bit phone and order memo on the success page.
- Mark paid orders in the admin dashboard after payment confirmation.
