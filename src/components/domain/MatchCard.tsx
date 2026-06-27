"use client";
import Link from "next/link";
import { motion } from "motion/react";
import type { OpenMatch } from "@/lib/domain/types";
import { RANK_LABEL } from "@/lib/domain/types";
import { formatAED, formatGulfDate, formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { CountRing } from "./CountRing";
import { Avatar } from "@/components/ui/Misc";
import { playerById } from "@/lib/data/seed/players";

export function MatchCard({ match, index = 0 }: { match: OpenMatch; index?: number }) {
  const { locale, t } = useT();
  const spotsLeft = match.slotsTotal - match.players.length;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/matches/${match.id}`} className="flex items-center gap-4 rounded-xl card-surface p-4 transition-colors hover:border-teal/30">
        <CountRing filled={match.players.length} total={match.slotsTotal} />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <span className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] font-medium text-muted tabular">
              {RANK_LABEL[match.levelMin]}–{RANK_LABEL[match.levelMax]}
            </span>
            {spotsLeft === 1 && match.status === "open" && (
              <span className="rounded-full bg-warning/15 px-2 py-0.5 text-[11px] font-medium text-warning">1 spot left</span>
            )}
          </div>
          <p className="mt-1 truncate font-medium">{match.venueName}</p>
          <p className="text-xs text-muted tabular">{formatGulfDate(match.start, locale)} · {formatGulfTime(match.start, locale)}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex -space-x-2">
            {match.players.slice(0, 3).map((id) => {
              const p = playerById(id);
              return p ? <Avatar key={id} src={p.avatarUrl} alt={p.name} size={26} /> : null;
            })}
          </div>
          <p className="text-sm font-semibold tabular">{match.entryFee === 0 ? "Free" : formatAED(match.entryFee, locale)}</p>
        </div>
      </Link>
    </motion.div>
  );
}
