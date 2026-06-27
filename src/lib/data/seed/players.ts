import type { Player, RankLevel } from "@/lib/domain/types";

const av = (n: number) => `https://i.pravatar.cc/160?img=${n}`;

/** Deterministic player roster. "you" (p1) is seeded mid-leaderboard so the climb shows. */
export const players: Player[] = [
  { id: "p1", name: "You", nameAr: "أنت", avatarUrl: av(12), nationality: "🇦🇪", level: "c", rankingPoints: 1840, peerRating: 4.4, peerRatingCount: 27, weeklyDelta: 0, isYou: true },
  { id: "p2", name: "Khalid Al Mansoori", nameAr: "خالد المنصوري", avatarUrl: av(13), nationality: "🇦🇪", level: "a_minus", rankingPoints: 4920, peerRating: 4.9, peerRatingCount: 61, weeklyDelta: 1 },
  { id: "p3", name: "Lucas Moreau", avatarUrl: av(14), nationality: "🇫🇷", level: "a", rankingPoints: 5380, peerRating: 4.8, peerRatingCount: 73, weeklyDelta: -1 },
  { id: "p4", name: "Sara Haddad", nameAr: "سارة حداد", avatarUrl: av(45), nationality: "🇱🇧", level: "b_plus", rankingPoints: 3610, peerRating: 4.7, peerRatingCount: 40, weeklyDelta: 2 },
  { id: "p5", name: "Diego Fernández", avatarUrl: av(15), nationality: "🇪🇸", level: "a_plus", rankingPoints: 6120, peerRating: 5.0, peerRatingCount: 88, weeklyDelta: 0 },
  { id: "p6", name: "Aisha Rahman", nameAr: "عائشة رحمن", avatarUrl: av(47), nationality: "🇵🇰", level: "b", rankingPoints: 3120, peerRating: 4.5, peerRatingCount: 33, weeklyDelta: 1 },
  { id: "p7", name: "Omar Farouk", nameAr: "عمر فاروق", avatarUrl: av(33), nationality: "🇪🇬", level: "b_minus", rankingPoints: 2740, peerRating: 4.3, peerRatingCount: 29, weeklyDelta: -2 },
  { id: "p8", name: "Yuki Tanaka", avatarUrl: av(52), nationality: "🇯🇵", level: "c_plus", rankingPoints: 2180, peerRating: 4.6, peerRatingCount: 22, weeklyDelta: 3 },
  { id: "p9", name: "Mateus Costa", avatarUrl: av(53), nationality: "🇧🇷", level: "b", rankingPoints: 3040, peerRating: 4.4, peerRatingCount: 31, weeklyDelta: 0 },
  { id: "p10", name: "Layla Nasser", nameAr: "ليلى ناصر", avatarUrl: av(44), nationality: "🇯🇴", level: "c", rankingPoints: 1910, peerRating: 4.2, peerRatingCount: 18, weeklyDelta: 1 },
  { id: "p11", name: "James Whitfield", avatarUrl: av(60), nationality: "🇬🇧", level: "c_minus", rankingPoints: 1520, peerRating: 4.1, peerRatingCount: 15, weeklyDelta: -1 },
  { id: "p12", name: "Noor Al Suwaidi", nameAr: "نور السويدي", avatarUrl: av(48), nationality: "🇦🇪", level: "c", rankingPoints: 1780, peerRating: 4.3, peerRatingCount: 20, weeklyDelta: 2 },
  { id: "p13", name: "Andrés Gómez", avatarUrl: av(11), nationality: "🇦🇷", level: "b_plus", rankingPoints: 3480, peerRating: 4.7, peerRatingCount: 44, weeklyDelta: 0 },
  { id: "p14", name: "Fatima Zahra", nameAr: "فاطمة الزهراء", avatarUrl: av(49), nationality: "🇲🇦", level: "c_plus", rankingPoints: 2090, peerRating: 4.5, peerRatingCount: 24, weeklyDelta: 4 },
  { id: "p15", name: "Tom Bauer", avatarUrl: av(8), nationality: "🇩🇪", level: "d_plus", rankingPoints: 980, peerRating: 3.9, peerRatingCount: 11, weeklyDelta: 1 },
  { id: "p16", name: "Priya Menon", avatarUrl: av(41), nationality: "🇮🇳", level: "d", rankingPoints: 720, peerRating: 4.0, peerRatingCount: 9, weeklyDelta: 0 },
];

export const playerById = (id: string) => players.find((p) => p.id === id);
export const YOU_ID = "p1";

export function levelRank(level: RankLevel): number {
  const order: RankLevel[] = ["open","d_minus","d","d_plus","c_minus","c","c_plus","b_minus","b","b_plus","a_minus","a","a_plus"];
  return order.indexOf(level);
}
