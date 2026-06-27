/**
 * ABS Padel — domain types. Hand-written mirror of the production Supabase
 * schema (supabase/migrations/0001_init.sql). The mock adapter and the future
 * Supabase adapter both speak these types.
 */
import type { Fils } from "@/lib/format";

export type ID = string;
export type ISODate = string; // ISO 8601, UTC

export type Role = "player" | "venue_owner" | "coach" | "admin";

/** Tournament ranking levels, each with a points multiplier (Open -> A+). */
export type RankLevel =
  | "open" | "d_minus" | "d" | "d_plus"
  | "c_minus" | "c" | "c_plus"
  | "b_minus" | "b" | "b_plus"
  | "a_minus" | "a" | "a_plus";

export const RANK_MULTIPLIER: Record<RankLevel, number> = {
  open: 1, d_minus: 1.1, d: 1.2, d_plus: 1.3,
  c_minus: 1.5, c: 1.7, c_plus: 1.9,
  b_minus: 2.2, b: 2.5, b_plus: 2.8,
  a_minus: 3.2, a: 3.6, a_plus: 4,
};

export const RANK_LABEL: Record<RankLevel, string> = {
  open: "Open", d_minus: "D-", d: "D", d_plus: "D+",
  c_minus: "C-", c: "C", c_plus: "C+",
  b_minus: "B-", b: "B", b_plus: "B+",
  a_minus: "A-", a: "A", a_plus: "A+",
};

/** Coarse band for accent coloring (maps to --color-rank-*). */
export function rankBand(level: RankLevel): "open" | "d" | "c" | "b" | "a" {
  if (level === "open") return "open";
  return level[0] as "d" | "c" | "b" | "a";
}

/**
 * Playtomic-comparable 0.0–7.0 level. We keep the A+→Open ladder for tournament
 * ranking, but expose a 0–7 so players can self-place against the market standard.
 */
export const RANK_TO_LEVEL07: Record<RankLevel, number> = {
  open: 1.0, d_minus: 1.5, d: 2.0, d_plus: 2.5,
  c_minus: 3.0, c: 3.5, c_plus: 4.0,
  b_minus: 4.5, b: 5.0, b_plus: 5.5,
  a_minus: 6.0, a: 6.5, a_plus: 7.0,
};
export const rankToLevel07 = (level: RankLevel) => RANK_TO_LEVEL07[level];

/** Confidence the rating is accurate — grows with rated matches (caps at 95%). */
export const reliabilityFor = (ratedMatches: number) => Math.min(95, 45 + ratedMatches * 2);

export type Surface = "glass" | "panoramic" | "hardcourt";
export type BookingStatus = "confirmed" | "cancelled" | "completed" | "no_show";
export type MatchStatus = "open" | "full" | "completed" | "cancelled";
export type TournamentStatus = "upcoming" | "live" | "completed";
export type RoomType = "match" | "tournament" | "venue_support" | "coaching" | "direct" | "group";

export interface Player {
  id: ID;
  name: string;
  nameAr?: string;
  avatarUrl: string;
  nationality: string; // emoji flag
  level: RankLevel;
  rankingPoints: number; // denormalized cache of non-expired points
  peerRating: number; // 0..5 open-match rating
  peerRatingCount: number;
  weeklyDelta: number; // +/- positions this week
  isYou?: boolean;
}

export interface Court {
  id: ID;
  name: string;
  surface: Surface;
  isIndoor: boolean;
  pricePerHour: Fils;
}

export interface Venue {
  id: ID;
  name: string;
  area: string;
  lat: number;
  lng: number;
  coverUrl: string;
  rating: number; // true rating, 0..5
  ratingCount: number;
  amenities: string[];
  distanceKm: number;
  courts: Court[];
}

/** A bookable slot computed for a court on a day. */
export interface CourtSlot {
  id: ID;
  courtId: ID;
  venueId: ID;
  start: ISODate;
  end: ISODate;
  price: Fils;
  taken: boolean;
  peak: boolean;
}

export interface Booking {
  id: ID;
  venueId: ID;
  venueName: string;
  courtId: ID;
  courtName: string;
  bookedBy: ID;
  start: ISODate;
  end: ISODate;
  status: BookingStatus;
  total: Fils;
  splitWith: ID[]; // player ids sharing the cost
  qrToken: string;
}

export interface OpenMatch {
  id: ID;
  venueId: ID;
  venueName: string;
  area: string;
  hostId: ID;
  start: ISODate;
  levelMin: RankLevel;
  levelMax: RankLevel;
  slotsTotal: number;
  players: ID[];
  entryFee: Fils;
  status: MatchStatus;
}

export interface BracketMatch {
  id: ID;
  round: number; // 0 = first round
  position: number;
  playerA: ID | null;
  playerB: ID | null;
  scoreA?: number;
  scoreB?: number;
  winner?: ID | null;
}

export interface Tournament {
  id: ID;
  name: string;
  venueId: ID;
  venueName: string;
  level: RankLevel;
  status: TournamentStatus;
  startsAt: ISODate;
  registrationClosesAt: ISODate;
  entryFee: Fils;
  prizePool: Fils;
  maxPlayers: number;
  registered: ID[];
  waitlist: ID[];
  featured?: boolean;
  bracket?: BracketMatch[];
}

/** Points-based ranking audit row (NOT Elo). */
export interface RankingHistoryRow {
  id: ID;
  playerId: ID;
  tournamentId: ID;
  tournamentName: string;
  roundReached: number;
  pointsAwarded: number;
  awardedAt: ISODate;
  expiresAt: ISODate; // awardedAt + 52 weeks
}

export interface ChatRoom {
  id: ID;
  type: RoomType;
  name: string;
  refId?: ID;
  memberIds: ID[];
  lastMessageAt: ISODate;
  unread: number;
}

export interface ChatMessage {
  id: ID;
  roomId: ID;
  senderId: ID;
  body: string;
  createdAt: ISODate;
}

export interface AppNotification {
  id: ID;
  kind: "booking" | "match" | "tournament" | "ranking" | "loyalty";
  title: string;
  body: string;
  createdAt: ISODate;
  read: boolean;
}

export interface Coach {
  id: ID;
  name: string;
  avatarUrl: string;
  level: RankLevel;
  bio: string;
  hourlyRate: Fils;
  rating: number;
  ratingCount: number;
  venueName: string;
}

export interface LoyaltyAccount {
  balance: number;
  tier: "Bronze" | "Silver" | "Gold" | "Platinum";
  history: { id: ID; label: string; points: number; at: ISODate }[];
}

export type ResultStatus = "pending" | "confirmed" | "disputed" | "auto";

/** A match result awaiting two-sided confirmation (anti-sandbag integrity layer). */
export interface MatchResult {
  id: ID;
  context: string; // e.g. "Open match · Business Bay"
  submittedBy: ID;
  confirmerId: ID; // the player who must confirm
  partnerId?: ID;
  opponentIds: ID[];
  winnerSide: "submitter" | "confirmer";
  score: string; // e.g. "6-4 6-3"
  status: ResultStatus;
  submittedAt: ISODate;
  confirmsAt: ISODate; // auto-confirms at this time if not actioned
}

export interface Session {
  player: Player;
  role: Role;
}

/** Universal mutation result. */
export type Result<T> = { ok: true; data: T } | { ok: false; error: string };
export const ok = <T>(data: T): Result<T> => ({ ok: true, data });
export const err = (error: string): Result<never> => ({ ok: false, error });
