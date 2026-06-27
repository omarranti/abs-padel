# ABS Padel — prototype (production foundation)

The padel super app for Dubai/UAE. This is a high-fidelity, fully clickable prototype — every major screen, premium, navigable — architected as the real production foundation. Only the data **source** is mock; routes, components, stores, domain types, motion and i18n are real.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (green)
```

## Architecture
- **Next.js 16** (App Router, `src/`) · **TypeScript** · **Tailwind v4** (tokens in `globals.css`) · **Motion** · **Zustand** · **qrcode.react**.
- **One data contract:** `src/lib/data/repository.ts` (`PadelRepository`). UI depends only on this interface.
- **Today:** `createMockRepository()` (`src/lib/data/mock/`) — an in-memory `mockDb` seeded from `src/lib/data/seed/`, enforces real business rules (no double-booking via time-overlap check, match-full rejection), simulates latency, clones on read/write.
- **Later (zero UI changes):** implement `createSupabaseRepository()` against the same interface and flip `NEXT_PUBLIC_DATA_MODE=supabase` in `src/lib/data/index.ts`. The production schema lives in `supabase/migrations/0001_init.sql` (Postgres GiST exclusion constraint for no-double-booking; `ranking_history` with 52-week expiry; RLS intent).
- **Design:** "Glass Court / Floodlit" — tokens in `src/app/globals.css`. Verify the system at `/gallery` (light/dark + RTL + reduced-motion). Remove `/gallery` before client ship.
- **i18n/RTL:** lightweight `useT()` + locale store flips `<html dir>` live (toggle in the chrome). Production path is next-intl with a `[locale]` segment; the message-dictionary shape transfers directly.

## What's real vs mocked
Real: full screen tree, the booking→QR loop, open-match join, tournament register + report-result → ranking points, the points 52-week expiry, chat optimistic send + scripted incoming, dual-rating profile, dashboards. Mocked: backend (in-memory), payments (UI only), auth (persona), realtime (timer instead of websocket).

## Canon
Ground-truth docs in `.agents/` (build conventions, brand voice, positioning). Read before extending.
