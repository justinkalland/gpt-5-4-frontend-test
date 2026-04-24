# AURELIA PRIVATE JOURNEYS

Luxury travel landing page built with Next.js 15, the App Router, TypeScript, and Tailwind CSS v4.

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Production checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Project structure

```text
app/
  api/inquiry/route.ts
  globals.css
  icon.svg
  layout.tsx
  opengraph-image.tsx
  page.tsx
  privacy/page.tsx
  robots.ts
  sitemap.ts
  terms/page.tsx
  twitter-image.tsx
components/
  scene-art.tsx
  site-footer.tsx
  site-header.tsx
  sections/
  ui/
data/
  content.ts
lib/
  cn.ts
```

## Notes

- All imagery is self-generated in-project through the reusable SVG scene system in `components/scene-art.tsx`.
- The inquiry form posts to `app/api/inquiry/route.ts`, which validates submissions and returns a success response suitable for demo deployment.
- The project is configured for deployment on Vercel with standard `next build` output.
