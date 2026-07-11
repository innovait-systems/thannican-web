# ThanniCan — marketing website

Public marketing + legal site for the **ThanniCan** water-can delivery app
(`com.innovait.thannican`), built with **Next.js 16 (App Router)** + **Tailwind CSS v4**,
designed to deploy on **Vercel**.

## Pages
- `/` — landing (hero, features, for vendors, for customers, how it works, FAQ)
- `/privacy` — Privacy Policy (**use this URL in the Google Play listing**)
- `/terms` — Terms of Service
- `/delete-account` — account & data deletion instructions (Play Data-safety)
- `/support` — contact / tester-access requests
- `robots.txt` + `sitemap.xml` are generated automatically

## Configure (one file)
Edit [`site.config.ts`](./site.config.ts) — the whole site reads from it:

| Field | What to set |
|-------|-------------|
| `url` | your live domain, e.g. `https://thannican.com` (used in metadata, sitemap, OG) |
| `supportEmail` | the public support address shown in the footer + legal pages |
| `playStoreUrl` | the Play listing URL — when set, the "Get the app" button links to it |

## Develop
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (what Vercel runs)
```

## Deploy to Vercel
1. Push this repo to GitHub (public).
2. In Vercel → **New Project** → import the repo. Framework auto-detects as **Next.js**; no env vars needed.
3. Add your custom domain in **Vercel → Settings → Domains**, then update `url` in `site.config.ts`.

## Brand assets
- App icon lives at `public/logo.png` and `app/icon.png` / `app/apple-icon.png`.
- To add real app screenshots later, drop them in `public/` and swap the `PhoneMock`
  component in `app/page.tsx` for `next/image` screenshots.
