# Chop Runz waitlist

One-page "coming soon" site. Next.js, Tailwind CSS, GSAP and Supabase.

## Set up

1. **Install:** `npm install`
2. **Database:** in Supabase, open SQL Editor, paste in `supabase/migrations/20261222000000_create_waitlist.sql` and run it once.
3. **Keys:** run `cp .env.example .env.local`, then fill in the three values. The service role key is a server secret. Never give it a `NEXT_PUBLIC_` name.
4. **Run:** `npm run dev`, then open http://localhost:3000.

## Deploy on Vercel

Import the repository, add the same three environment variables, and deploy. Set `NEXT_PUBLIC_SITE_URL` to the real
domain, because WhatsApp and Instagram previews use it. Redeploy after changing it.

## Where things are

| What | Where |
| --- | --- |
| Social links, contact email, business name | `lib/site.ts` (a `null` shows a visible placeholder) |
| Brand colours and type | top of `app/globals.css`, from Brand Guidelines 1.0 |
| Supplied logo and artwork | `assets/brand/`, shown through `components/logo.tsx` and `components/illustrations.tsx` |
| Browser icons and share image | `app/icon.svg`, `app/apple-icon.png`, `app/favicon.ico`, `app/opengraph-image.png` |
| Route animation | `components/the-run.tsx` |
| Form rules | `lib/waitlist-schema.ts` |
| Saving and rate limit | `app/api/waitlist/route.ts` |
| Privacy page (draft) | `app/privacy/page.tsx` |

## Tracking links

Add `?utm_source=instagram` (or any name) to a link and it is saved in the `source` column. The built-in share buttons
use `whatsapp_share` and `copied_link`.

## See sign-ups

Supabase > Table Editor > `waitlist`. Row Level Security is on with no policies, so the list cannot be read or changed
from a browser. That is intended.
