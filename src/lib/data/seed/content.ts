import type {
  Booking, OpenMatch, Tournament, BracketMatch, RankingHistoryRow,
  ChatRoom, ChatMessage, AppNotification, Coach, LoyaltyAccount, MatchResult,
} from "@/lib/domain/types";
import { dubaiISO, weeksAgoISO, plus52Weeks } from "./time";
import { YOU_ID } from "./players";

const AED = (n: number) => n * 100;

/** Pre-existing bookings so slot grids show real scarcity. */
export const seedBookings: Booking[] = [
  {
    id: "b1", venueId: "v1", venueName: "ABS Padel — Dubai Sports City", courtId: "v1c1",
    courtName: "Centre Court", bookedBy: YOU_ID, start: dubaiISO(1, 19), end: dubaiISO(1, 20),
    status: "confirmed", total: AED(220), splitWith: ["p1", "p4", "p7", "p10"], qrToken: "ABSP-7F3K9Q",
  },
  // Occupied slots across venues (booked by others) — drive the "taken" state.
  ...occupied("v1c1", [9, 10, 18, 20]),
  ...occupied("v1c2", [8, 17, 18, 19]),
  ...occupied("v4c1", [18, 19, 20, 21]),
  ...occupied("v4c2", [17, 19, 20]),
  ...occupied("v2c1", [7, 8, 19, 20]),
];

function occupied(courtId: string, hours: number[]): Booking[] {
  const venueId = courtId.slice(0, 2);
  return hours.map((h, i) => ({
    id: `occ-${courtId}-${h}`, venueId, venueName: "", courtId, courtName: "",
    bookedBy: "p" + ((i % 8) + 2), start: dubaiISO(0, h), end: dubaiISO(0, h + 1),
    status: "confirmed" as const, total: AED(180), splitWith: [], qrToken: "",
  }));
}

export const seedMatches: OpenMatch[] = [
  { id: "m1", venueId: "v4", venueName: "ABS Padel — Business Bay", area: "Business Bay", hostId: "p4", start: dubaiISO(0, 20), levelMin: "c_minus", levelMax: "c_plus", slotsTotal: 4, players: ["p4", "p7", "p10"], entryFee: AED(60), status: "open" },
  { id: "m2", venueId: "v1", venueName: "ABS Padel — Dubai Sports City", area: "Dubai Sports City", hostId: "p13", start: dubaiISO(0, 21), levelMin: "b_minus", levelMax: "b_plus", slotsTotal: 4, players: ["p13", "p9"], entryFee: AED(75), status: "open" },
  { id: "m3", venueId: "v5", venueName: "ABS Padel — Dubai Marina", area: "Dubai Marina", hostId: "p6", start: dubaiISO(1, 18), levelMin: "c", levelMax: "b", slotsTotal: 4, players: ["p6", "p8", "p12"], entryFee: AED(65), status: "open" },
  { id: "m4", venueId: "v2", venueName: "ABS Padel — JLT", area: "JLT", hostId: "p2", start: dubaiISO(1, 19), levelMin: "a_minus", levelMax: "a_plus", slotsTotal: 4, players: ["p2", "p3", "p5", "p13"], entryFee: AED(90), status: "full" },
  { id: "m5", venueId: "v3", venueName: "ABS Padel — Al Quoz", area: "Al Quoz", hostId: "p15", start: dubaiISO(2, 17), levelMin: "open", levelMax: "d_plus", slotsTotal: 4, players: ["p15", "p16"], entryFee: AED(50), status: "open" },
  { id: "m6", venueId: "v6", venueName: "ABS Padel — Mirdif", area: "Mirdif", hostId: "p10", start: dubaiISO(2, 20), levelMin: "c_minus", levelMax: "c_plus", slotsTotal: 4, players: ["p10", "p11", "p14"], entryFee: AED(55), status: "open" },
];

// Live tournament with a partial 8-player bracket (you = p1 in it).
const liveBracket: BracketMatch[] = [
  { id: "t2-r0-0", round: 0, position: 0, playerA: "p1", playerB: "p11", scoreA: 6, scoreB: 3, winner: "p1" },
  { id: "t2-r0-1", round: 0, position: 1, playerA: "p9", playerB: "p7", scoreA: 6, scoreB: 4, winner: "p9" },
  { id: "t2-r0-2", round: 0, position: 2, playerA: "p4", playerB: "p14", scoreA: 7, scoreB: 5, winner: "p4" },
  { id: "t2-r0-3", round: 0, position: 3, playerA: "p13", playerB: "p8", scoreA: 6, scoreB: 2, winner: "p13" },
  { id: "t2-r1-0", round: 1, position: 0, playerA: "p1", playerB: "p9", winner: null },
  { id: "t2-r1-1", round: 1, position: 1, playerA: "p4", playerB: "p13", winner: null },
  { id: "t2-r2-0", round: 2, position: 0, playerA: null, playerB: null, winner: null },
];

export const seedTournaments: Tournament[] = [
  { id: "t1", name: "ABS Winter Open", venueId: "v4", venueName: "ABS Padel — Business Bay", level: "b", status: "upcoming", startsAt: dubaiISO(6, 9), registrationClosesAt: dubaiISO(4, 23), entryFee: AED(150), prizePool: AED(8000), maxPlayers: 6, registered: ["p2", "p3", "p4", "p6", "p9", "p13"], waitlist: ["p7", "p8"], featured: true },
  { id: "t2", name: "Sports City Cup", venueId: "v1", venueName: "ABS Padel — Dubai Sports City", level: "c", status: "live", startsAt: dubaiISO(0, 10), registrationClosesAt: weeksAgoISO(0.2), entryFee: AED(120), prizePool: AED(5000), maxPlayers: 8, registered: ["p1", "p11", "p9", "p7", "p4", "p14", "p13", "p8"], waitlist: [], bracket: liveBracket },
  { id: "t3", name: "Marina Masters A", venueId: "v5", venueName: "ABS Padel — Dubai Marina", level: "a", status: "upcoming", startsAt: dubaiISO(13, 9), registrationClosesAt: dubaiISO(11, 23), entryFee: AED(250), prizePool: AED(20000), maxPlayers: 16, registered: ["p2", "p3", "p5"], waitlist: [] },
];

// Ranking history for "you" — includes a near-expired and an already-expired row.
export const seedRankingHistory: RankingHistoryRow[] = [
  row("rh1", "t-old-1", "Autumn Series C", 4, 320, weeksAgoISO(8)),
  row("rh2", "t-old-2", "Marina Open C", 3, 220, weeksAgoISO(20)),
  row("rh3", "t-old-3", "JLT Cup C", 5, 480, weeksAgoISO(35)),
  row("rh4", "t-old-4", "Founders Cup C", 2, 140, weeksAgoISO(50)), // near expiry
  row("rh5", "t-old-5", "Last Season C", 4, 300, weeksAgoISO(54)), // EXPIRED, excluded
];

function row(id: string, tid: string, name: string, round: number, pts: number, awardedAt: string): RankingHistoryRow {
  return { id, playerId: YOU_ID, tournamentId: tid, tournamentName: name, roundReached: round, pointsAwarded: pts, awardedAt, expiresAt: plus52Weeks(awardedAt) };
}

export const seedRooms: ChatRoom[] = [
  { id: "r1", type: "match", name: "Business Bay — Tonight 8pm", refId: "m1", memberIds: ["p1", "p4", "p7", "p10"], lastMessageAt: dubaiISO(0, 14), unread: 2 },
  { id: "r2", type: "tournament", name: "Sports City Cup", refId: "t2", memberIds: ["p1", "p11", "p9", "p7"], lastMessageAt: dubaiISO(0, 11), unread: 0 },
  { id: "r3", type: "direct", name: "Khalid Al Mansoori", refId: "p2", memberIds: ["p1", "p2"], lastMessageAt: weeksAgoISO(0.1), unread: 1 },
];

export const seedMessages: Record<string, ChatMessage[]> = {
  r1: [
    msg("r1m1", "r1", "p4", "court's booked, centre court 8pm 👊", dubaiISO(0, 13)),
    msg("r1m2", "r1", "p7", "bringing an extra set of balls", dubaiISO(0, 13, 20)),
    msg("r1m3", "r1", "p10", "see you all there", dubaiISO(0, 14)),
  ],
  r2: [msg("r2m1", "r2", "p11", "gg earlier, you were on fire 🔥", dubaiISO(0, 11))],
  r3: [msg("r3m1", "r3", "p2", "rematch this weekend?", weeksAgoISO(0.1))],
};

function msg(id: string, roomId: string, senderId: string, body: string, createdAt: string): ChatMessage {
  return { id, roomId, senderId, body, createdAt };
}

export const seedNotifications: AppNotification[] = [
  { id: "n1", kind: "booking", title: "Court confirmed", body: "Centre Court tomorrow 7pm. Tap for your QR.", createdAt: dubaiISO(0, 12), read: false },
  { id: "n2", kind: "ranking", title: "You climbed 2 spots", body: "You're now #6 in the C-level leaderboard.", createdAt: dubaiISO(0, 10), read: false },
  { id: "n3", kind: "match", title: "1 spot left", body: "Business Bay match tonight needs one more.", createdAt: weeksAgoISO(0.05), read: true },
  { id: "n4", kind: "tournament", title: "Bracket published", body: "Sports City Cup bracket is live.", createdAt: weeksAgoISO(0.1), read: true },
  { id: "n5", kind: "loyalty", title: "+150 points", body: "Tournament registration reward added.", createdAt: weeksAgoISO(0.2), read: true },
];

export const seedCoaches: Coach[] = [
  { id: "c1", name: "Diego Fernández", avatarUrl: "https://i.pravatar.cc/160?img=15", level: "a_plus", bio: "Ex-WPT qualifier. Specializes in positioning and the bandeja.", hourlyRate: AED(300), rating: 5.0, ratingCount: 64, venueName: "Business Bay" },
  { id: "c2", name: "Sara Haddad", avatarUrl: "https://i.pravatar.cc/160?img=45", level: "b_plus", bio: "Patient coach for intermediate players leveling up their net game.", hourlyRate: AED(220), rating: 4.8, ratingCount: 41, venueName: "Dubai Marina" },
  { id: "c3", name: "Khalid Al Mansoori", avatarUrl: "https://i.pravatar.cc/160?img=13", level: "a_minus", bio: "Junior development and competitive prep.", hourlyRate: AED(260), rating: 4.9, ratingCount: 52, venueName: "Dubai Sports City" },
];

export const seedLoyalty: LoyaltyAccount = {
  balance: 1450,
  tier: "Silver",
  history: [
    { id: "l1", label: "Tournament registration", points: 150, at: weeksAgoISO(0.2) },
    { id: "l2", label: "Court booking", points: 50, at: weeksAgoISO(0.5) },
    { id: "l3", label: "Won a match", points: 100, at: weeksAgoISO(1) },
    { id: "l4", label: "5-day streak", points: 300, at: weeksAgoISO(1.5) },
    { id: "l5", label: "Referred a friend", points: 200, at: weeksAgoISO(3) },
  ],
};

// Two-sided result confirmations. Two await YOU; one you submitted (awaiting other); plus history.
export const seedResults: MatchResult[] = [
  { id: "res1", context: "Open match · Business Bay", submittedBy: "p4", confirmerId: YOU_ID, partnerId: "p10", opponentIds: ["p4", "p7"], winnerSide: "confirmer", score: "6-4 6-3", status: "pending", submittedAt: hoursAgo(2), confirmsAt: hoursFromNow(22) },
  { id: "res2", context: "Open match · Dubai Marina", submittedBy: "p6", confirmerId: YOU_ID, partnerId: "p12", opponentIds: ["p6", "p8"], winnerSide: "submitter", score: "7-5 6-4", status: "pending", submittedAt: hoursAgo(5), confirmsAt: hoursFromNow(19) },
  { id: "res3", context: "Open match · JLT", submittedBy: YOU_ID, confirmerId: "p2", partnerId: "p13", opponentIds: ["p2", "p3"], winnerSide: "submitter", score: "6-2 6-4", status: "pending", submittedAt: hoursAgo(1), confirmsAt: hoursFromNow(23) },
  { id: "res4", context: "Open match · Sports City", submittedBy: "p9", confirmerId: YOU_ID, opponentIds: ["p9"], winnerSide: "confirmer", score: "6-3 6-2", status: "confirmed", submittedAt: weeksAgoISO(0.3), confirmsAt: weeksAgoISO(0.2) },
  { id: "res5", context: "Open match · Al Quoz", submittedBy: "p11", confirmerId: YOU_ID, opponentIds: ["p11"], winnerSide: "submitter", score: "7-6 7-5", status: "auto", submittedAt: weeksAgoISO(0.6), confirmsAt: weeksAgoISO(0.5) },
];

function hoursAgo(h: number) { return new Date(Date.now() - h * 3600000).toISOString(); }
function hoursFromNow(h: number) { return new Date(Date.now() + h * 3600000).toISOString(); }
