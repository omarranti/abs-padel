# ABS Padel — Build Canon (ground truth, do not re-litigate)

## What this is
A high-fidelity, fully clickable prototype of the ABS Padel super app (padel super app for Dubai/UAE), architected as the real production foundation. Only the data SOURCE is mock; routes, components, stores, domain types, motion and i18n are real.

## Stack
Next.js 16 (App Router, `src/`) · TypeScript · Tailwind v4 (CSS `@theme` tokens in `globals.css`) · Motion (framer-motion `motion/react`) · Zustand · qrcode.react. Deploy: Vercel. Installable PWA.

## Architecture invariants (NEVER break)
- All data access goes through `PadelRepository` (`src/lib/data/repository.ts`). UI never touches `mockDb` directly. A Supabase adapter later implements the same interface; swap via `createRepository()` factory.
- Mutations return `Result<T> = { ok:true; data:T } | { ok:false; error:string }`.
- Mock adapter CLONES on read and write (never hand out references into `mockDb`).
- Business rules enforced in the adapter, not the UI: no double-booking (overlapping slot rejected), open-match join rejected when full.
- Ranking is POINTS-BASED, not Elo. Audit table is `ranking_history` with `expires_at = awardedAt + 52 weeks`. Effective points exclude expired rows.
- Money is integer minor units (`Fils = number`). Format with `formatAED`. Never floats.
- Timestamps are ISO/UTC; display in `Asia/Dubai`.

## Voice / lexicon
Lowercase-leaning, confident, sporty-premium. No em dashes. Locked nouns: court, match, tournament, ranking, partner, booking. Never fake scarcity ("3 spots left!"), never inflate player counts. The honesty wedge vs Playtomic = real availability + transparent split-pay + true ratings.

## Standing gates each phase
build green (`npm run build`), reduced-motion respected, RTL parity on touched screens, no double-booking invariant holds, no secrets committed.

## Design
"Glass Court / Floodlit" — night-court near-black, floodlight teal, court blue, restrained gold for rank/winner moments. Tokens live in `src/app/globals.css`. Three wow moments: ranking climb, booking/QR reveal, live open-match counter.
