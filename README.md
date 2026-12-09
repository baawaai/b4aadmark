# b4aadmark

Premium Next.js recreation of [B4A ADMARK](https://b4aadmark.com) — advertisement & marketing, To-Let advertising, and digital billboard campaign categories for Lahore.

## Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS 4
- Lucide icons

## Develop

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Contact form

The form validates input and only returns success when delivery is configured.

Copy `.env.example` to `.env.local` and set one of:

- `RESEND_API_KEY` (+ optional `CONTACT_EMAIL_FROM`, `CONTACT_EMAIL_TO`)
- `CONTACT_WEBHOOK_URL` (POST JSON payload)

Without configuration, submissions return HTTP 503 with a clear message and mail/phone links.

## Pages (matches archived sitemap)

| Route | Purpose |
| --- | --- |
| `/` | Brand landing, hero, services preview |
| `/home` | Billboard campaign categories |
| `/services` | To-Let advertising services |
| `/about` | Company, mission, team |
| `/contact` | Details + contact form |

SEO: per-page metadata, `sitemap.xml`, `robots.txt`, Organization JSON-LD.

## Assets

- `public/logo.avif` — official logo
- `public/banner.avif` — hero banner

Team member photos from the original Hostinger/Zyro site were not recoverable while the live domain was parked; the About page uses initials placeholders until originals are provided.

## Production

```bash
npm run build
npm run start
```