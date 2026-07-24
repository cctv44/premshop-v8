# PREMSHOP V2

A premium digital product storefront UI built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS**, **shadcn/ui**, **Framer Motion**, and **Lucide React**.

This is a **UI-only** project with mock JSON data. No backend, API, database, or authentication is included yet. It is ready for **Vercel Free** deployment and structured for future **Supabase** integration.

## Features

- Dark gaming/anime theme (Minecraft × Modern Gaming × Anime)
- Top navigation with search, wallet, notifications, and user avatar
- Left sidebar with categories and counts
- Right sidebar with wallet, latest purchases, promotion, and social links
- Hero banner with animated feature badges
- Responsive product grid with glassmorphism cards
- Animated product detail modal (no shopping cart)
- Fake purchase flow with loading animation and generated account details
- Animated footer statistics counters
- Fully responsive (desktop, tablet, mobile)

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Runtime:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4
- **UI Components:** shadcn/ui
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Font:** Geist (Google Fonts / Next.js)

## Project Structure

```text
artifacts/premshop-v2/
├── app/                  # Next.js App Router
│   ├── globals.css       # Tailwind theme + custom colors
│   ├── layout.tsx        # Root layout (dark theme)
│   └── page.tsx          # Home page
├── components/           # Reusable components
│   ├── Header.tsx
│   ├── Sidebar.tsx
│   ├── RightSidebar.tsx
│   ├── HeroBanner.tsx
│   ├── ProductCard.tsx
│   ├── ProductGrid.tsx
│   ├── ProductModal.tsx
│   └── FooterStats.tsx
├── components/ui/        # shadcn/ui components
├── lib/
│   ├── data.ts           # Mock data
│   ├── types.ts          # TypeScript types
│   └── utils.ts          # cn() helper
├── public/               # Static assets
├── next.config.ts
├── tailwind.config.ts    # Tailwind v4 (via CSS import)
├── tsconfig.json
└── eslint.config.mjs
```

## Getting Started

```bash
cd artifacts/premshop-v2
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Build

```bash
npm run build
```

## Deploy to Vercel

1. Push the project to a Git repository.
2. Go to [vercel.com](https://vercel.com) and import the project.
3. Select the `artifacts/premshop-v2` directory as the root if needed.
4. Deploy.

No environment variables are required for the UI-only version.

## Preparing for Supabase

When you are ready to connect Supabase:

1. Add `@supabase/supabase-js` and `@supabase/ssr` (or `@supabase/auth-helpers-nextjs`) as dependencies.
2. Create a `lib/supabase/client.ts` and `lib/supabase/server.ts` split.
3. Replace the mock data in `lib/data.ts` with real Supabase queries.
4. Add authentication pages under `app/auth/` using Supabase Auth.
5. Move purchase/account generation logic into server actions or API routes.

The component structure is already separated into reusable pieces, so replacing mock data should be straightforward.

## Notes

- All product images are gradient placeholders with initial letters so the project works offline and without external assets.
- The purchase flow uses mock account details and never processes real payments.
- No cart is implemented; the spec explicitly requested a single "Buy" button per product.
