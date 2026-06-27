# ABS Padel — demo script (the flawless happy path)

Open the deployed URL (or `npm run dev`). Walk it in this order:

1. **Landing** (`/`) → "Open ABS Padel". Premium floodlit hero, the three honesty-wedge pillars.
2. **Home** (`/home`) → the hub: greeting, quick actions, next court, your ranking card, open matches near you.
3. **Book a court** (the hero loop):
   - Courts → live map of Dubai venues + list. Tap **ABS Padel — Dubai Sports City**.
   - Pick a day, tap an open time slot. The sheet opens.
   - Add 1–2 partners under **Split payment** — watch "your share" drop in real time.
   - **Confirm booking** → the QR ticket materializes behind glass with a floodlight sweep.
   - Go back to the slot grid — the slot you booked now shows **taken** (state is consistent everywhere).
   - Try to book the **same** slot again → it's blocked with the real error.
4. **Ranking climb** (the second wow):
   - Tournaments → **Sports City Cup** (Live). See the live bracket.
   - Tap **Report a win** → "+points" toast, then it routes to Rankings where **your row glows and climbs**.
   - Profile → see the dual rating, and a tournament result that has **expired** (52-week rule) struck through and excluded from your total.
5. **Open match** → Matches → a match showing **3/4**. Open it, **Join** → the floodlit ring fills to **4/4** and the match auto-closes.
6. **Chat** → open a room. Send a message (appears instantly); ~4s later a scripted reply arrives.
7. **Arabic / RTL** → tap the language toggle (top-right). The whole shell flips to RTL, AED renders in Arabic-Indic numerals, times in Gulf time.
8. **Dashboards** → `/venue` (owner console: revenue, utilisation heatmap) and `/admin` (platform KPIs, moderation queue).

Design system proof: `/gallery` (remove before client ship).
