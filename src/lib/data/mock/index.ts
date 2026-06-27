import type { PadelRepository, VenueFilter, Unsubscribe } from "@/lib/data/repository";
import {
  ok, err, type Booking, type CourtSlot, type ID, type Player, type Result,
  type Role, type Session, type Tournament, type ChatMessage,
} from "@/lib/domain/types";
import { mockDb } from "./db";
import { venues, venueById } from "@/lib/data/seed/venues";
import { playerById, YOU_ID } from "@/lib/data/seed/players";
import { seedCoaches, seedLoyalty } from "@/lib/data/seed/content";

const clone = <T>(v: T): T => structuredClone(v);
const sleep = (ms = 240) => new Promise((r) => setTimeout(r, ms));
const overlaps = (aS: string, aE: string, bS: string, bE: string) =>
  new Date(aS) < new Date(bE) && new Date(bS) < new Date(aE);

function effectivePoints(playerId: ID): number {
  const rows = mockDb.rankingHistory.filter((r) => r.playerId === playerId);
  if (rows.length === 0) return playerById(playerId)?.rankingPoints ?? 0;
  const now = Date.now();
  return rows.filter((r) => new Date(r.expiresAt).getTime() > now).reduce((s, r) => s + r.pointsAwarded, 0);
}

// Sync "you" cached points with non-expired history on first load.
(() => {
  const you = mockDb.players.find((p) => p.id === YOU_ID);
  if (you) you.rankingPoints = effectivePoints(YOU_ID);
})();

export function createMockRepository(): PadelRepository {
  return {
    auth: {
      getSession: () => clone(mockDb.session),
      signInAs(role: Role, playerId = YOU_ID): Result<Session> {
        const player = mockDb.players.find((p) => p.id === playerId);
        if (!player) return err("Player not found");
        mockDb.session = { player: clone(player), role };
        return ok(clone(mockDb.session));
      },
      signOut() { mockDb.session = null; },
    },

    players: {
      get: (id) => clone(mockDb.players.find((p) => p.id === id)),
      list: () => clone(mockDb.players),
    },

    venues: {
      list(filter?: VenueFilter) {
        let out = venues.slice();
        if (filter?.area) out = out.filter((v) => v.area === filter.area);
        if (filter?.indoor !== undefined) out = out.filter((v) => v.courts.some((c) => c.isIndoor === filter.indoor));
        if (filter?.query) {
          const q = filter.query.toLowerCase();
          out = out.filter((v) => v.name.toLowerCase().includes(q) || v.area.toLowerCase().includes(q));
        }
        return clone(out);
      },
      get: (id) => clone(venueById(id)),
      slots(venueId: ID, dayOffset: number): CourtSlot[] {
        const venue = venueById(venueId);
        if (!venue) return [];
        const day = new Date(Date.now() + dayOffset * 86400000);
        const fmt = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" });
        const [y, m, d] = fmt.format(day).split("-").map(Number);
        const slots: CourtSlot[] = [];
        for (const court of venue.courts) {
          for (let h = 7; h <= 22; h++) {
            const start = new Date(Date.UTC(y, m - 1, d, h - 4, 0)).toISOString();
            const end = new Date(Date.UTC(y, m - 1, d, h - 3, 0)).toISOString();
            const peak = h >= 18 && h <= 21;
            const taken = mockDb.bookings.some(
              (b) => b.courtId === court.id && b.status !== "cancelled" && overlaps(start, end, b.start, b.end),
            );
            slots.push({
              id: `${court.id}-${dayOffset}-${h}`, courtId: court.id, venueId,
              start, end, price: peak ? Math.round(court.pricePerHour * 1.25) : court.pricePerHour,
              taken, peak,
            });
          }
        }
        return slots;
      },
    },

    bookings: {
      listForUser: (userId) => clone(mockDb.bookings.filter((b) => b.bookedBy === userId && b.id.startsWith("b"))),
      get: (id) => clone(mockDb.bookings.find((b) => b.id === id)),
      async create({ slot, userId, splitWith }) {
        await sleep();
        const conflict = mockDb.bookings.some(
          (b) => b.courtId === slot.courtId && b.status !== "cancelled" && overlaps(slot.start, slot.end, b.start, b.end),
        );
        if (conflict) return err("That slot was just taken. Pick another time.");
        const venue = venueById(slot.venueId);
        const court = venue?.courts.find((c) => c.id === slot.courtId);
        const booking: Booking = {
          id: "b" + Math.floor(performance.now()).toString(36),
          venueId: slot.venueId, venueName: venue?.name ?? "", courtId: slot.courtId,
          courtName: court?.name ?? "", bookedBy: userId, start: slot.start, end: slot.end,
          status: "confirmed", total: slot.price, splitWith: splitWith.length ? splitWith : [userId],
          qrToken: "ABSP-" + Math.random().toString(36).slice(2, 8).toUpperCase(),
        };
        mockDb.bookings.push(booking);
        return ok(clone(booking));
      },
      async cancel(id) {
        await sleep(150);
        const b = mockDb.bookings.find((x) => x.id === id);
        if (!b) return err("Booking not found");
        b.status = "cancelled";
        return ok(clone(b));
      },
    },

    matches: {
      list: () => clone(mockDb.matches),
      get: (id) => clone(mockDb.matches.find((m) => m.id === id)),
      async join(id, userId) {
        await sleep();
        const m = mockDb.matches.find((x) => x.id === id);
        if (!m) return err("Match not found");
        if (m.players.includes(userId)) return err("You're already in this match");
        if (m.players.length >= m.slotsTotal) return err("This match is full");
        m.players.push(userId);
        if (m.players.length >= m.slotsTotal) m.status = "full";
        return ok(clone(m));
      },
    },

    tournaments: {
      list: () => clone(mockDb.tournaments),
      get: (id) => clone(mockDb.tournaments.find((t) => t.id === id)),
      async register(id, userId) {
        await sleep();
        const t = mockDb.tournaments.find((x) => x.id === id);
        if (!t) return err("Tournament not found");
        if (t.registered.includes(userId)) return err("You're already registered");
        if (t.registered.length >= t.maxPlayers) return err("Tournament is full");
        t.registered.push(userId);
        return ok(clone(t));
      },
      async joinWaitlist(id, userId) {
        await sleep();
        const t = mockDb.tournaments.find((x) => x.id === id);
        if (!t) return err("Tournament not found");
        if (t.registered.includes(userId)) return err("You're already registered");
        if (t.waitlist.includes(userId)) return ok({ tournament: clone(t), position: t.waitlist.indexOf(userId) + 1 });
        t.waitlist.push(userId);
        return ok({ tournament: clone(t), position: t.waitlist.length });
      },
      async reportResult(tournamentId, matchId, winner) {
        await sleep();
        const t = mockDb.tournaments.find((x) => x.id === tournamentId);
        const bm = t?.bracket?.find((b) => b.id === matchId);
        if (!t || !bm) return err("Match not found");
        bm.winner = winner;
        // advance winner into the next round slot
        const next = t.bracket?.find((b) => b.round === bm.round + 1 && b.position === Math.floor(bm.position / 2));
        if (next) {
          if (bm.position % 2 === 0) next.playerA = winner;
          else next.playerB = winner;
        }
        // award points if YOU won (round-based x level multiplier)
        let awarded = 0;
        if (winner === YOU_ID) {
          const base = 120 + bm.round * 120;
          awarded = Math.round(base * rankMult(t.level));
          const awardedAt = new Date().toISOString();
          mockDb.rankingHistory.push({
            id: "rh" + Math.floor(performance.now()).toString(36), playerId: YOU_ID,
            tournamentId, tournamentName: t.name, roundReached: bm.round + 1,
            pointsAwarded: awarded, awardedAt,
            expiresAt: new Date(Date.now() + 52 * 7 * 86400000).toISOString(),
          });
          const you = mockDb.players.find((p) => p.id === YOU_ID);
          if (you) { you.rankingPoints = effectivePoints(YOU_ID); you.weeklyDelta += 1; }
        }
        return ok({ tournament: clone(t), awarded });
      },
    },

    rankings: {
      leaderboard() {
        return clone([...mockDb.players].sort((a, b) => b.rankingPoints - a.rankingPoints));
      },
      history: (playerId) =>
        clone(mockDb.rankingHistory.filter((r) => r.playerId === playerId).sort((a, b) => +new Date(b.awardedAt) - +new Date(a.awardedAt))),
      effectivePoints,
    },

    chat: {
      rooms: (userId) => clone(mockDb.rooms.filter((r) => r.memberIds.includes(userId)).sort((a, b) => +new Date(b.lastMessageAt) - +new Date(a.lastMessageAt))),
      messages: (roomId) => clone(mockDb.messages[roomId] ?? []),
      async send(roomId, senderId, body) {
        await sleep(120);
        const m: ChatMessage = { id: "msg" + Math.floor(performance.now()).toString(36), roomId, senderId, body, createdAt: new Date().toISOString() };
        (mockDb.messages[roomId] ??= []).push(m);
        const room = mockDb.rooms.find((r) => r.id === roomId);
        if (room) room.lastMessageAt = m.createdAt;
        return ok(clone(m));
      },
      subscribe(roomId, cb): Unsubscribe {
        // Scripted "incoming" message ~4s after opening a room (from another member).
        const room = mockDb.rooms.find((r) => r.id === roomId);
        const other = room?.memberIds.find((id) => id !== YOU_ID) ?? "p2";
        const replies = ["on my way 🎾", "great game today", "let's run it back next week", "booked, see you there"];
        const t = setTimeout(() => {
          const m: ChatMessage = { id: "in" + Math.floor(performance.now()).toString(36), roomId, senderId: other, body: replies[Math.floor(performance.now()) % replies.length], createdAt: new Date().toISOString() };
          (mockDb.messages[roomId] ??= []).push(m);
          cb(clone(m));
        }, 4000);
        return () => clearTimeout(t);
      },
    },

    notifications: {
      list: () => clone(mockDb.notifications),
      markAllRead() { mockDb.notifications.forEach((n) => (n.read = true)); },
    },

    coaching: {
      list: () => clone(seedCoaches),
      get: (id) => clone(seedCoaches.find((c) => c.id === id)),
    },

    loyalty: { get: () => clone(seedLoyalty) },

    results: {
      pendingFor: (userId) => {
        autoResolveDue();
        return clone(mockDb.results.filter((r) => r.confirmerId === userId && r.status === "pending"));
      },
      submittedBy: (userId) => clone(mockDb.results.filter((r) => r.submittedBy === userId && r.status === "pending")),
      history: (userId) => {
        autoResolveDue();
        return clone(
          mockDb.results
            .filter((r) => (r.confirmerId === userId || r.submittedBy === userId) && r.status !== "pending")
            .sort((a, b) => +new Date(b.submittedAt) - +new Date(a.submittedAt)),
        );
      },
      async confirm(id) {
        await sleep(150);
        const r = mockDb.results.find((x) => x.id === id);
        if (!r) return err("Result not found");
        r.status = "confirmed";
        applyResultToRatings(r);
        return ok(clone(r));
      },
      async dispute(id) {
        await sleep(150);
        const r = mockDb.results.find((x) => x.id === id);
        if (!r) return err("Result not found");
        r.status = "disputed";
        return ok(clone(r));
      },
      async submit({ confirmerId, winnerSide, score, context }) {
        await sleep();
        const me = mockDb.session?.player.id ?? YOU_ID;
        const result = {
          id: "res" + Math.floor(performance.now()).toString(36),
          context, submittedBy: me, confirmerId, opponentIds: [confirmerId],
          winnerSide, score, status: "pending" as const,
          submittedAt: new Date().toISOString(),
          confirmsAt: new Date(Date.now() + 24 * 3600000).toISOString(),
        };
        mockDb.results.push(result);
        return ok(clone(result));
      },
    },
  };
}

function autoResolveDue() {
  const now = Date.now();
  for (const r of mockDb.results) {
    if (r.status === "pending" && new Date(r.confirmsAt).getTime() <= now) {
      r.status = "auto";
      applyResultToRatings(r);
    }
  }
}

/** Confirmed results raise reliability (more rated matches) and nudge peer rating. */
function applyResultToRatings(r: { confirmerId: string; submittedBy: string; winnerSide: string }) {
  for (const id of [r.confirmerId, r.submittedBy]) {
    const p = mockDb.players.find((x) => x.id === id);
    if (p) p.peerRatingCount += 1;
  }
  const winnerId = r.winnerSide === "confirmer" ? r.confirmerId : r.submittedBy;
  const w = mockDb.players.find((x) => x.id === winnerId);
  if (w) w.peerRating = Math.min(5, Math.round((w.peerRating + 0.02) * 100) / 100);
}

function rankMult(level: string): number {
  const map: Record<string, number> = { open: 1, d_minus: 1.1, d: 1.2, d_plus: 1.3, c_minus: 1.5, c: 1.7, c_plus: 1.9, b_minus: 2.2, b: 2.5, b_plus: 2.8, a_minus: 3.2, a: 3.6, a_plus: 4 };
  return map[level] ?? 1;
}

// re-export for convenience
export type { Player, Tournament };
