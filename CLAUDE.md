# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

No test runner is configured.

## Architecture

This is a **Next.js 15+ App Router** project — a complete rebuild of `majlisalfatih.weebly.com`, a French-language Islamic institute website. Stack: TypeScript, Tailwind CSS v4, Poppins + Open Sans via `next/font/google`.

### Route structure

```
/                                → Homepage (hero avec logo, actualités carousel, about, featured courses, services)
/majlis-al-fatih                 → About the institute
/cours                           → All courses by category
/cours/[slug]                    → Individual course detail (static params from courses.ts)
/ustadh-abdullah-gallant         → Founder profile with full curriculum
/autres-enseignants              → Other teachers
/nous-contacter                  → Contact page with client-side form
/services/demander-une-fatwa     → Fatwa request service (IFI)
/services/qr-malikiyyah         → Community Q&A Telegram group
/services/zakat-fidyah-kaffarah  → Zakat/fidyah payment links
/instituts-francophones          → Recommended Francophone Islamic institutes
```

### Data layer

All content is static TypeScript — no database or CMS:
- `lib/data/courses.ts` — 21 courses with slug, category, level, price, professor, description, actions
- `lib/data/teachers.ts` — 6 teacher profiles with bios and curriculum
- `lib/data/news.ts` — news items with `image`, `alt`, `date`, `caption?`, `href?` fields

**To add/edit a course:** update `lib/data/courses.ts`. The `/cours/[slug]` page uses `generateStaticParams()` from this file.
**To add/edit actualités:** update `lib/data/news.ts`. Add `caption` for description text and `href` for a clickable link.

### Components

```
components/layout/Header.tsx      → Client component (mobile menu state), sticky nav with dropdowns, bg-brand (#c89361), white text
components/layout/Footer.tsx      → Server component, uses logo-removebg.png
components/ui/SectionTitle.tsx    → Heading + accent underline
components/ui/CourseCard.tsx      → Card linking to /cours/[slug]
components/ui/Badge.tsx           → Category/price/level badges
components/ui/Button.tsx          → Primary/secondary/outline variants, wraps Link or button
components/ui/ContactForm.tsx     → Client component with validation
components/ui/NewsCarousel.tsx    → Client component, infinite auto-scrolling marquee carousel (pauses on hover)
```

### Styling

Colors defined in `app/globals.css` via Tailwind `@theme`:
- `text-accent` / `bg-accent` → `#569abd` (blue-grey — links, hover, interactive elements)
- `text-accent-dark` → `#4585a8`
- `text-brand` / `bg-brand` → `#c89361` (golden brown — hero bg, header bg, card fallbacks, discipline banners)
- `text-brand-dark` → `#b07d4f`
- `font-heading` → Poppins
- `font-body` → Open Sans (default body font)

Inline hardcoded values in use: `#3f3f3f` (dark text), `#4f4f4e` (body text), `#e5e5e5` (borders), `#f8f8f8` (light bg), `#E4C8AE` (page background for /cours).

Arabic text: use `className="arabic"` for RTL passages (defined in globals.css).

**Global heading color:** `app/globals.css` sets `h1–h6 { color: #c89361 }`. Override with `!text-white` or explicit color utilities when needed (e.g. discipline banners in /cours use `!text-white`).

### /cours page layout

- Page background: `#E4C8AE`
- Disciplines defined in a static `layout` array in `app/cours/page.tsx`. Each discipline has:
  - `levels` — array of `{ label, slugs }` matching slugs in `courses.ts`
  - `inline?: true` — renders all levels side-by-side in one row
- Discipline banners: `bg-brand` (`#c89361`) with `!text-white` on h2
- Cards use the `AfficheCard` component (square image + "En savoir +" button with `bg-white`)
- All grids use `grid-cols-2 sm:grid-cols-3 lg:grid-cols-4`

### /cours/[slug] page

- No breadcrumb nav
- Image: `max-w-[260px]`, `aspect-square object-cover`, `border-2 border-white`, fallback `bg-brand`
- `py-4` on the main container
- JSON-LD Course schema + BreadcrumbList injected in the page

### Homepage hero

- Background: `bg-brand` (`#c89361`)
- Logo `logo-majlis-al-fatih.png` replaces the h1 text (h-64)
- Subtitle text + CTA buttons below the logo

### Header

- Background: `bg-brand` (`#c89361`)
- Nav text: white (`text-white`)
- Dropdowns: white background

### Footer

- Background: `#3f3f3f`
- Logo: `logo-removebg.png` (transparent background, no filter needed)

### Images

All images are in `public/images/`. Key files:
- `logo-png_2.png` — original logo (white background)
- `logo-majlis-al-fatih.png` — logo with transparent bg on brand color (used in hero)
- `logo-removebg.png` — logo with transparent bg, light version (used in footer)
- `founders-182a2.webp` — founders photo
- `affiche-*.png/jpg/webp` — course poster images (used in /cours listing page)
- `photo-*.jpg` — event photos (used in Actualités carousel)

### SEO

Fully implemented:
- `app/robots.ts` — allows all crawlers, points to sitemap
- `app/sitemap.ts` — dynamic sitemap with all static routes + 21 course pages
- `app/layout.tsx` — `metadataBase`, Organization JSON-LD, OpenGraph defaults, Twitter cards, robots directives
- All pages have `title`, `description`, `openGraph`, `alternates.canonical`
- `app/cours/[slug]/page.tsx` — Course JSON-LD + BreadcrumbList JSON-LD per page
- `metadataBase` set to `https://majlisalfatih.com`

### TODO before production

- Add actual Telegram group links to each course (`telegramLink` field in `courses.ts`)
- Add registration/PDF links for courses that need them
- Add external links for IFI fatwa service, institutes, and Zakat pages
- Connect contact form to email service (Resend recommended — add `RESEND_API_KEY` to `.env.local`)
- Update `sameAs` array in Organization JSON-LD (`app/layout.tsx`) with real social media URLs
- Replace `https://majlisalfatih.com` with the real production domain everywhere if different
- Add real captions to remaining news items in `lib/data/news.ts`
