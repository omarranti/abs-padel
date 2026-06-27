import type {
  Booking, ChatMessage, ChatRoom, Coach, CourtSlot, LoyaltyAccount,
  AppNotification, OpenMatch, Player, RankingHistoryRow, Result, Role,
  Session, Tournament, Venue, ID, MatchResult,
} from "@/lib/domain/types";

export interface VenueFilter {
  area?: string;
  indoor?: boolean;
  availableNow?: boolean;
  query?: string;
}

export type Unsubscribe = () => void;

/**
 * The single data contract. The mock adapter (tonight) and a Supabase adapter
 * (later) both implement this. UI code depends ONLY on this interface.
 */
export interface PadelRepository {
  auth: {
    getSession(): Session | null;
    signInAs(role: Role, playerId?: ID): Result<Session>;
    signOut(): void;
  };
  players: {
    get(id: ID): Player | undefined;
    list(): Player[];
  };
  venues: {
    list(filter?: VenueFilter): Venue[];
    get(id: ID): Venue | undefined;
    slots(venueId: ID, dayOffset: number): CourtSlot[];
  };
  bookings: {
    listForUser(userId: ID): Booking[];
    get(id: ID): Booking | undefined;
    create(input: { slot: CourtSlot; userId: ID; splitWith: ID[] }): Promise<Result<Booking>>;
    cancel(id: ID): Promise<Result<Booking>>;
  };
  matches: {
    list(): OpenMatch[];
    get(id: ID): OpenMatch | undefined;
    join(id: ID, userId: ID): Promise<Result<OpenMatch>>;
  };
  tournaments: {
    list(): Tournament[];
    get(id: ID): Tournament | undefined;
    register(id: ID, userId: ID): Promise<Result<Tournament>>;
    joinWaitlist(id: ID, userId: ID): Promise<Result<{ tournament: Tournament; position: number }>>;
    /** Report the result of your live bracket match -> awards points, advances. */
    reportResult(tournamentId: ID, matchId: ID, winner: ID): Promise<Result<{ tournament: Tournament; awarded: number }>>;
  };
  rankings: {
    leaderboard(opts?: { level?: string }): Player[];
    history(playerId: ID): RankingHistoryRow[];
    /** Sum of non-expired points. */
    effectivePoints(playerId: ID): number;
  };
  chat: {
    rooms(userId: ID): ChatRoom[];
    messages(roomId: ID): ChatMessage[];
    send(roomId: ID, senderId: ID, body: string): Promise<Result<ChatMessage>>;
    subscribe(roomId: ID, cb: (m: ChatMessage) => void): Unsubscribe;
  };
  notifications: {
    list(): AppNotification[];
    markAllRead(): void;
  };
  coaching: { list(): Coach[]; get(id: ID): Coach | undefined };
  loyalty: { get(): LoyaltyAccount };
  results: {
    pendingFor(userId: ID): MatchResult[];
    submittedBy(userId: ID): MatchResult[];
    history(userId: ID): MatchResult[];
    confirm(id: ID): Promise<Result<MatchResult>>;
    dispute(id: ID): Promise<Result<MatchResult>>;
    submit(input: { confirmerId: ID; winnerSide: "submitter" | "confirmer"; score: string; context: string }): Promise<Result<MatchResult>>;
  };
}
