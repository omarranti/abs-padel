"use client";
import { motion } from "motion/react";
import type { Player } from "@/lib/domain/types";
import { RankBadge } from "@/components/ui/RankBadge";
import { Avatar } from "@/components/ui/Misc";
import { cn } from "@/lib/cn";

export function Leaderboard({ players }: { players: Player[] }) {
  return (
    <div className="flex flex-col gap-2">
      {players.map((p, i) => (
        <motion.div
          key={p.id}
          layout
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
          className={cn(
            "flex items-center gap-3 rounded-xl px-3 py-2.5",
            p.isYou ? "bg-teal/10 ring-1 ring-teal/40 animate-[rank-glow_1.2s_ease-out]" : "card-surface",
          )}
        >
          <span className={cn("w-7 text-center font-[family-name:var(--font-display)] font-semibold tabular", i < 3 ? "text-gold" : "text-faint")}>
            {i + 1}
          </span>
          <Avatar src={p.avatarUrl} alt={p.name} size={36} />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{p.name} <span className="text-faint">{p.nationality}</span></p>
            <div className="flex items-center gap-2">
              <RankBadge level={p.level} />
              <span className="text-xs text-muted tabular">{p.peerRating.toFixed(1)} ★</span>
            </div>
          </div>
          <div className="text-end">
            <p className="font-[family-name:var(--font-display)] font-semibold tabular">{p.rankingPoints.toLocaleString()}</p>
            <p className={cn("text-[11px] tabular", p.weeklyDelta > 0 ? "text-success" : p.weeklyDelta < 0 ? "text-danger" : "text-faint")}>
              {p.weeklyDelta > 0 ? "▲" : p.weeklyDelta < 0 ? "▼" : "—"} {p.weeklyDelta !== 0 ? Math.abs(p.weeklyDelta) : ""}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
