# M V Pest Control — Modern Marketing Site

A fully-featured Next.js 14 (App Router) marketing site for **M V Pest Control**, designed in a modern light theme with emerald + amber accents. Built mobile-first with conversion optimization in mind.

## What's inside

- **Pages:** `/`, `/services`, `/contact`, `/blog`
- **Components:** Hero with embedded lead form, sticky call FAB (mobile), WhatsApp floating button (always visible), navbar with click-to-call, services grid, why-us, process timeline, CTA banners
- **API route:** `POST /api/lead` — accepts the contact form (currently logs; ready to wire to Resend / Zapier / WhatsApp Business)
- **Stack:** Next.js 14, React 18, TypeScript, Tailwind CSS v3, Lucide icons
- **Data:** All copy / services / blog posts in `lib/site.ts` so non-devs can edit easily

## Run locally

```bash
cd mv-pest-control
npm install
npm run dev
```

Open http://localhost:3000

## Deploy

The fastest path is **Vercel** (zero config):

1. Push this folder to GitHub
2. Import the repo on https://vercel.com/new
3. Set custom domain (e.g. `mvpestcontrol.in`) under Project Settings → Domains

Other one-click options: Netlify, Cloudflare Pages, Railway.

## Where to hook up the lead form

`app/api/lead/route.ts` currently logs leads to the server console. To send leads to your phone or inbox, pick one:

- **Email (Resend):** add `RESEND_API_KEY`, send via `resend.emails.send(...)`
- **WhatsApp Business API:** POST to your provider (Gupshup, Wati, Twilio)
- **Google Sheets:** use a Zapier / Make webhook
- **CRM:** HubSpot / Zoho / Salesforce REST API

Quick Zapier route:
```ts
await fetch(process.env.ZAPIER_HOOK!, {
  method: "POST",
  body: JSON.stringify(body),
  headers: { "Content-Type": "application/json" }
});
```

## Customization checklist

| Edit | File |
|------|------|
| Phone, email, address, cities | `lib/site.ts` → `site` |
| Services (add/remove/edit) | `lib/site.ts` → `services` |
| Blog posts | `lib/site.ts` → `blogPosts` |
| Brand colors | `tailwind.config.ts` |
| Fonts | `app/globals.css` (Google Fonts import) |
| Hero headline | `components/Hero.tsx` |
| Map embed | `app/contact/page.tsx` |

## SEO ready

- Metadata + OpenGraph in `app/layout.tsx`
- Per-page `metadata` exports
- Semantic HTML, alt text where needed
- Mobile-first responsive
- Fast: minimal dependencies, no images in critical path

## Next steps to consider

- Add `next-sitemap` for sitemap.xml
- Wire Google Analytics / Meta Pixel
- Add real photos (currently uses Unsplash placeholders for blog)
- Hindi language toggle (next-intl)
- Real testimonials section pulling from Google Reviews API
- Service-area landing pages (e.g., `/pest-control-noida`) for local SEO
