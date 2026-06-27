/**
 * Americano + Mexicano engines (the social-night formats every serious padel app has).
 * Pure functions so they're unit-verifiable.
 *
 * Americano  — rotating partners, individual points. Everyone partners everyone
 *              (circle method). Each round played to a fixed point target.
 * Mexicano   — same scoring, but pairings recompute from live standings each round
 *              (sort desc, blocks of 4, 1st+4th vs 2nd+3rd).
 */
export type PlayFormat = "americano" | "mexicano";

export interface PlayMatch {
  court: number;
  team1: [string, string];
  team2: [string, string];
  score1: number | null;
  score2: number | null;
}
export interface PlayRound {
  n: number;
  target: number;
  matches: PlayMatch[];
}
export interface Standing {
  playerId: string;
  points: number;
  played: number;
  diff: number;
}

/** Circle method: over N-1 rounds every player partners every other exactly once. */
function partnerRotation(players: string[]): string[][][] {
  const arr = players.slice();
  if (arr.length % 2 !== 0) arr.push("BYE");
  const m = arr.length;
  const fixed = arr[0];
  let rest = arr.slice(1);
  const rounds: string[][][] = [];
  for (let r = 0; r < m - 1; r++) {
    const row = [fixed, ...rest];
    const pairs: string[][] = [];
    for (let i = 0; i < m / 2; i++) {
      const a = row[i];
      const b = row[m - 1 - i];
      if (a !== "BYE" && b !== "BYE") pairs.push([a, b]);
    }
    rounds.push(pairs);
    rest = [rest[rest.length - 1], ...rest.slice(0, rest.length - 1)];
  }
  return rounds;
}

/** Build a full Americano schedule (partner pairs grouped two-per-court). */
export function buildAmericano(players: string[], target: number, maxRounds?: number): PlayRound[] {
  const rotation = partnerRotation(players);
  const limit = maxRounds ? Math.min(maxRounds, rotation.length) : rotation.length;
  const rounds: PlayRound[] = [];
  for (let r = 0; r < limit; r++) {
    const pairs = rotation[r];
    const matches: PlayMatch[] = [];
    for (let k = 0; k + 1 < pairs.length; k += 2) {
      matches.push({
        court: k / 2 + 1,
        team1: pairs[k] as [string, string],
        team2: pairs[k + 1] as [string, string],
        score1: null,
        score2: null,
      });
    }
    if (matches.length) rounds.push({ n: r + 1, target, matches });
  }
  return rounds;
}

/** One Mexicano round from an ordered player list (best -> worst). */
export function mexicanoRound(ordered: string[], target: number, n: number): PlayRound {
  const matches: PlayMatch[] = [];
  let court = 1;
  for (let i = 0; i + 3 < ordered.length; i += 4) {
    const [p1, p2, p3, p4] = ordered.slice(i, i + 4);
    matches.push({ court: court++, team1: [p1, p4], team2: [p2, p3], score1: null, score2: null });
  }
  return { n, target, matches };
}

/** Standings from all completed matches. */
export function standings(rounds: PlayRound[], players: string[]): Standing[] {
  const map = new Map<string, Standing>(players.map((p) => [p, { playerId: p, points: 0, played: 0, diff: 0 }]));
  for (const round of rounds) {
    for (const m of round.matches) {
      if (m.score1 == null || m.score2 == null) continue;
      for (const p of m.team1) {
        const s = map.get(p)!;
        s.points += m.score1; s.played += 1; s.diff += m.score1 - m.score2;
      }
      for (const p of m.team2) {
        const s = map.get(p)!;
        s.points += m.score2; s.played += 1; s.diff += m.score2 - m.score1;
      }
    }
  }
  return [...map.values()].sort((a, b) => b.points - a.points || b.diff - a.diff);
}

export const isRoundComplete = (r: PlayRound) => r.matches.every((m) => m.score1 != null && m.score2 != null);
