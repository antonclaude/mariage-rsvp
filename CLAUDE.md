# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build (also runs TypeScript check)
npm run lint     # ESLint
npm run start    # Serve production build
```

There are no tests. Use `npm run build` to catch TypeScript errors before committing.

## Architecture

**Stack:** Next.js 16 App Router · Tailwind CSS · TypeScript · Supabase · Framer Motion

### Data flow

- All page content lives in `lib/translations.ts` as a plain object with `fr` and `en` keys — **no string is hardcoded in components**.
- Language state is held in `context/LanguageContext.tsx` (React context, default `'fr'`). Every component calls `const { t } = useLanguage()` to access translated strings.
- The RSVP form (`components/sections/RSVPSection.tsx`) POSTs to `/app/api/rsvp/route.ts`, which inserts into the Supabase `rsvp_responses` table using the service role key (server-side only).

### Key conventions

- **`'use client'`** is required on every component that uses hooks (`useLanguage`, `useState`, `useEffect`). Server components are only `app/layout.tsx` and `app/api/`.
- **Fonts:** `app/layout.tsx` loads a single Google Font — **Lora** (weights 400/500/600/700, normal+italic) via `var(--font-lora)`. All Tailwind font families (`font-playfair`, `font-mono`, `font-caveat`, `font-script`) map to `var(--font-lora)` in `tailwind.config.ts`. The only exception is `font-lavonia`, which uses the local file `public/fonts/EDLavonia-Regular.ttf` via `var(--font-lavonia)`.
- **Responsive polaroids with placeholder:** use `<PolaroidFrame maxWidth={N} aspectRatio={H/W} rotate={deg} />` — fluid, never fixed pixels.
- **Polaroids with real photos:** use `<div className="polaroid"><Image src="/file.jpg" width={N} height={N} className="block w-full object-cover" /></div>` — place images in `public/`.
- **Scroll animations:** wrap any block in `<FadeIn delay={ms}>` (`components/ui/FadeIn.tsx`), which uses IntersectionObserver + a CSS class toggle (`.fade-observe` → `.visible` in `globals.css`).
- **Section layout:** all sections use `className="section-wrapper"` from `globals.css` (centred, max-width 680px, responsive padding 56px mobile / 80px sm+).

### Adding/editing content

- **Text changes:** edit `lib/translations.ts` only — both `fr` and `en` keys.
- **New section:** create `components/sections/MySection.tsx`, add `'use client'`, use `useLanguage()` + `FadeIn` + `section-wrapper`, then import in `app/page.tsx`.
- **Add a form field:** (1) add label/options to `lib/translations.ts` fr+en, (2) add field to `FormState` + `INITIAL_STATE` in `RSVPSection.tsx`, (3) add JSX block in the form, (4) include in the `fetch` body, (5) `ALTER TABLE rsvp_responses ADD COLUMN ... TEXT DEFAULT ''` in Supabase SQL Editor.

### Photos status

Real photos placed in `public/` and wired up:
- `public/demandeThailande.jpeg` → **HeroSection** (polaroid, max-width 560px, rotate -4°)
- `public/domaine.jpg` → **VenueSection** (polaroid, max-width 400px, rotate +3°)
- `public/dresscode.jpeg` → **DressCodeSection** (polaroid, max-width 260px, rotate -3°)
- `public/antonpetit.jpeg` → **MemoriesSection** (polaroid, 42vw max 200px, rotate -6°)
- `public/mayapetit.jpeg` → **MemoriesSection** (polaroid, 42vw max 200px, rotate +5°)

Still using placeholder `<PolaroidFrame>` (no real photo yet):
- **ClosingSection** — needs a photo (Anton & Maya ensemble)

### Supabase

- `lib/supabase.ts` exports a client using `NEXT_PUBLIC_` env vars (safe for browser use).
- The API route uses `SUPABASE_SERVICE_ROLE_KEY` (server-only) for writes, falling back to the anon key if absent.
- Schema and RLS policies are in `supabase_schema.sql` — already executed, table `rsvp_responses` is live.
- The `phone TEXT DEFAULT ''` column has been added manually via Supabase SQL Editor.
- Required env vars (already set in `.env.local`): `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`.
