"use client";
import Link from "next/link";
import { motion } from "motion/react";
import { repo } from "@/lib/data";
import { RANK_LABEL } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/RankBadge";
import { formatAED, formatGulfDate } from "@/lib/format";
import { useT } from "@/stores/locale";

export default function TournamentsPage() {
  const { locale, t } = useT();
  const tournaments = repo.tournaments.list();
  const statusTone = { upcoming: "gold", live: "success", completed: "neutral" } as const;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader eyebrow="ABS Padel" title={t("nav.tournaments")} subtitle="Compete, earn ranking points, win the pot" />
      <div className="grid gap-4 sm:grid-cols-2">
        {tournaments.map((tr, i) => (
          <motion.div key={tr.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, ease: [0.22, 1, 0.36, 1] }}>
            <Link href={`/tournaments/${tr.id}`} className="block overflow-hidden rounded-xl card-surface p-5 transition-colors hover:border-teal/30">
              <div className="mb-3 flex items-center justify-between">
                <Badge tone={statusTone[tr.status]}>{tr.status === "live" ? "● Live" : tr.status}</Badge>
                {tr.featured && <Badge tone="teal">Featured</Badge>}
              </div>
              <h3 className="font-[family-name:var(--font-display)] text-lg font-semibold">{tr.name}</h3>
              <p className="text-sm text-muted">{tr.venueName}</p>
              <p className="mt-1 text-xs text-muted tabular">{formatGulfDate(tr.startsAt, locale)} · {RANK_LABEL[tr.level]} level</p>
              <div className="mt-4 flex items-center justify-between border-t border-line/60 pt-3">
                <div>
                  <p className="text-[11px] text-faint">Prize pool</p>
                  <p className="font-[family-name:var(--font-display)] font-semibold text-gold tabular">{formatAED(tr.prizePool, locale)}</p>
                </div>
                <div className="text-end">
                  <p className="text-[11px] text-faint">Entry</p>
                  <p className="font-semibold tabular">{formatAED(tr.entryFee, locale)}</p>
                </div>
                <div className="text-end">
                  <p className="text-[11px] text-faint">Players</p>
                  <p className="font-semibold tabular">{tr.registered.length}/{tr.maxPlayers}</p>
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
