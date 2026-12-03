# Zekaj Maler & Gipser – Website

Next.js 16 (App Router) + Tailwind CSS 4 + shadcn/ui + framer-motion, exported as a
static site (`output: "export"`), so it runs on any plain web host.

## Develop

```bash
npm install
npm run dev -- -p 3100   # http://localhost:3100
```

## Build and deploy

```bash
npm run build            # writes the finished site to out/
```

Upload the **contents of `out/`** to the web host (LiteSpeed/Apache). The included
`.htaccess` forces `https://zekajmalergipser.de` (no www), sends the old URLs
(`/uberuns`, `/Malerarbeiten`, …) to the new pages with a 301, and sets
compression and caching.

**Vercel:** `vercel.json` sets the build (Next.js preset, output `.next`), so it
works even if the Vercel project still has the old Create React App settings
(output `build`). It repeats the `.htaccess` redirects and caching for Vercel.

## Photos

Original photos live in `assets/originals/Portfolio/<Gewerk>/`. After adding or
removing photos run:

```bash
npm run images   # WebP photos in public/img/**, src/data/photos.json, share images in public/og/
npm run icons    # favicon and app icons (only if the logo changes)
```

## Where things are

- `src/data/contact.ts` – contact details and numbers (years, projects, team)
- `src/data/site.ts` – service texts and photos
- `src/app/**/page.tsx` – the pages (Home, Leistungen, Galerie, Über uns, Kontakt)
- `src/components/ServiceFan.tsx` – the colour-fan service picker on the homepage
- `src/components/Hero.tsx` – homepage hero with the paint-roller reveal
- `src/components/ui/` – shadcn/ui components (Button, Sheet), themed in `src/app/globals.css`
- `src/lib/seo.tsx` – page metadata and structured data (schema.org)
