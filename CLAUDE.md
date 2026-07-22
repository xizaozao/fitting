# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev         # Start dev server with nodemon (watches .ts/.tsx)
npm run build       # Production build (next build)
npm run start       # Production start (next start)
npm run lint        # ESLint via next lint
npm run db:push     # Push Prisma schema to PostgreSQL
npm run db:generate # Generate Prisma client
npm run db:studio   # Open Prisma Studio GUI
```

## Tech Stack

- **Framework:** Next.js 15 App Router (React 19)
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS 4 with CSS `@theme` tokens (globals.css), no tailwind.config
- **Database:** PostgreSQL + Prisma 6 ORM
- **Auth:** NextAuth.js v5 (Credentials provider, JWT strategy)
- **AI APIs:** Volcengine (doubao-seedream-4-5-251128) for model generation and AI try-on
- **Path alias:** `@/*` maps to project root

## Env Variables (.env)

```
DATABASE_URL       # PostgreSQL connection string
NEXTAUTH_SECRET    # NextAuth JWT secret
NEXTAUTH_URL       # http://localhost:3000
SILICONFLOW_API_KEY # or VOLCANO_API_KEY (used interchangeably)
```

## Architecture Overview

### Route Groups

- `app/(auth)/` — Login/register pages, standalone layout (no header/footer)
- `app/(main)/` — Main app pages wrapped in `MainLayout` (Header + Footer)
- `app/api/` — Next.js API routes (auth, model generation, try-on)

### Key Flows

**Digital Model Creation:** `/onboarding` → choose photo or manual → `/model/preview` (tweak measurements + preview SVG body) → save to `localStorage['myModel']`

**Virtual Try-On:** Shop product detail → pick size/color → `/tryon/[productId]` → POST `/api/tryon` → Volcengine image generation API returns try-on result

### Component Architecture

- `components/ui/` — Design system: Button (3 variants, 3 sizes), Input, Select, Container
- `components/features/` — Business components: Header, Footer, ProductCard, BodyPreview (SVG), SizeSelector, ColorSelector, CategoryFilter
- `components/providers/` — MockSessionProvider (hardcoded demo user; wraps root layout)

### Data Flow

- Currently uses **mock data** (`lib/mock/`) for products and body type calculations
- Model data stored in `localStorage` / `sessionStorage` (no real DB writes yet)
- Auth uses NextAuth with Prisma-backed credentials (DB reads at login)
- AI image calls use the `volcano.ts` client which talks to Volcengine ARK API

### Database Schema (Prisma)

- **User** — id, email, password (bcrypt), hasModel flag
- **DigitalModel** — 1:1 with User, stores body measurements + type/photo
- **Product** — name, category (tops/bottoms/dresses/outerwear), price, sizes, colors, tryOnImages (JSON)
- **TryOnRecord** — links User + DigitalModel + Product + size/color + result image URL

### Notable Decisions

- Uses `MockSessionProvider` (not `SessionProvider` from next-auth) — hardcodes `demo@example.com` as logged-in user. Auth pages exist but the mock provider skips real auth for development.
- Custom `nodemon` script in `npm run dev` watches .ts/.tsx for hot reload (Next.js turbo mode not used)
- Tailwind CSS v4 uses the CSS-first `@theme` directive in `globals.css` (no `tailwind.config.ts`)
- No test framework installed (no Jest, Vitest, Playwright, etc.)
- ESLint uses `eslint-config-next` defaults
