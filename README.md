# Pradeep Shukla — Automotive Manufacturing & Operations Portfolio

A minimalist, responsive personal portfolio built with **Next.js (App Router)**, **React**, **TypeScript**, and **Tailwind CSS**, inspired by the editorial dark-navy layout of [Brittany Chiang](https://brittanychiang.com) and tailored to **Pradeep Shukla**'s 25+ years of experience across Body-in-White (BIW), Weld Shop operations, EV manufacturing, and automotive plant leadership.

## Key Features

- **Editorial Two-Column Desktop Layout**: Sticky left identity & section navigation sidebar paired with a naturally scrolling content column (`#0F172A` dark navy, `#94A3B8` slate body copy, `#E2E8F0` headings, `#5EEAD4` teal accents).
- **Cursor-Following Spotlight**: Subtle radial glow tracked efficiently with `requestAnimationFrame` and CSS custom properties (disabled on touch pointers and `prefers-reduced-motion`).
- **Scroll-Aware Navigation**: `IntersectionObserver`-driven active indicator that expands from `32px` to `64px` as sections enter view, supports direct URL hashes, and handles bottom contact sections cleanly.
- **Custom Manufacturing Visualizations**: Compact SVG before/after charts, normalized productivity index bars, separated manpower balancing comparisons, and a greenfield EV launch schematic that animate once on scroll entry and respect reduced-motion preferences.
- **Centralized Content Data**: All copy, employment records, project metrics, expertise badges, awards, training items, and contact toggles live in [src/data/portfolio.ts](src/data/portfolio.ts).
- **SEO & Accessibility**: `Inter` font via `next/font`, semantic landmarks, skip-to-content link, keyboard focus rings, dynamic `PS` icons, Open Graph/Twitter share card, `sitemap.xml`, `robots.txt`, and `Person` JSON-LD structured data.

## Project Structure

```text
src/
├── app/
│   ├── apple-icon.tsx         # 180x180 PS Apple touch icon
│   ├── globals.css            # Design tokens, Tailwind v4, motion/hover helpers
│   ├── icon.svg               # Minimal PS initials favicon
│   ├── layout.tsx             # Root layout, Inter font, SEO & Open Graph metadata
│   ├── opengraph-image.tsx    # Dynamic 1200x630 social preview image
│   ├── page.tsx               # Main portfolio page and JSON-LD schema
│   ├── robots.ts              # Robots rules
│   ├── sitemap.ts             # Sitemap generation
│   └── twitter-image.tsx      # Twitter card image
├── components/
│   ├── contact-section.tsx
│   ├── experience-card.tsx
│   ├── expertise-section.tsx
│   ├── footer.tsx
│   ├── metric-visualization.tsx
│   ├── project-card.tsx
│   ├── recognition-section.tsx
│   ├── section-heading.tsx
│   ├── section-navigation.tsx
│   ├── sidebar.tsx
│   ├── skill-badge.tsx
│   └── spotlight.tsx
├── data/
│   └── portfolio.ts           # Edit all portfolio content & privacy toggles here
├── lib/
│   └── site.ts                # Production URL / metadataBase resolver
└── types/
    └── portfolio.ts           # TypeScript interfaces for portfolio data
```

## Running Locally

1. Install dependencies (if not already installed):

   ```bash
   npm install
   ```

2. Start the development server:

   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verification Commands

Run TypeScript type checking, ESLint, and the production build:

```bash
npx tsc --noEmit
npm run lint
npm run build
```

To preview the production build locally:

```bash
npm run start
```

## Updating Content & Privacy Settings

Open [src/data/portfolio.ts](src/data/portfolio.ts) to edit text or toggle sensitive items before public deployment:

- **Email & Location**: Set `profile.email` or `profile.location` to `undefined` if you prefer not to publish them publicly.
- **Public Résumé PDF**:
  1. Prepare a public-safe PDF with private phone numbers and street/postal addresses removed.
  2. Save it as `public/resume.pdf`.
  3. Update `resumeUrl: "/resume.pdf"` inside `src/data/portfolio.ts`.

> Keep private source files (such as raw CVs or design screenshots) inside `reference/` (ignored by Git via `.gitignore`) and never place unredacted personal documents in `public/`.

## Deploying to GitHub and Vercel

1. **Confirm Git ignores private files**: Verify `git status` does not show `reference/` or any unredacted CV PDFs.
2. **Push to GitHub**:

   ```bash
   git add .
   git commit -m "Build Pradeep Shukla portfolio website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```

3. **Deploy on Vercel**:
   - Sign in at [vercel.com](https://vercel.com) and click **Add New → Project**.
   - Import your GitHub repository (Next.js is detected automatically).
   - Once your production domain is confirmed, add the environment variable:
     - `NEXT_PUBLIC_SITE_URL=https://your-confirmed-domain.com`
   - Click **Deploy**. Vercel automatically builds and serves your portfolio, canonical URL, `sitemap.xml`, `robots.txt`, and Open Graph image.
