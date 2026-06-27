import type {
  Booking, ChatMessage, ChatRoom, OpenMatch, Player, RankingHistoryRow,
  Tournament, AppNotification, Session,
} from "@/lib/domain/types";
import { players } from "@/lib/data/seed/players";
import { seedBookings, seedMatches, seedTournaments, seedRankingHistory, seedRooms, seedMessages, seedNotifications } from "@/lib/data/seed/content";

export interface MockDb {
  session: Session | null;
  players: Player[];
  bookings: Booking[];
  matches: OpenMatch[];
  tournaments: Tournament[];
  rankingHistory: RankingHistoryRow[];
  rooms: ChatRoom[];
  messages: Record<string, ChatMessage[]>;
  notifications: AppNotification[];
}

/**
 * Module-scoped singleton. Persists across navigations within a session,
 * resets on hard refresh (nice for demos). This is the ONLY mutable state;
 * the repository hands out structuredClone copies so callers can't alias it.
 */
function build(): MockDb {
  return {
    session: null,
    players: structuredClone(players),
    bookings: structuredClone(seedBookings),
    matches: structuredClone(seedMatches),
    tournaments: structuredClone(seedTournaments),
    rankingHistory: structuredClone(seedRankingHistory),
    rooms: structuredClone(seedRooms),
    messages: structuredClone(seedMessages),
    notifications: structuredClone(seedNotifications),
  };
}

const globalKey = "__ABS_MOCK_DB__";
type G = typeof globalThis & { [globalKey]?: MockDb };
const g = globalThis as G;

export const mockDb: MockDb = g[globalKey] ?? (g[globalKey] = build());
