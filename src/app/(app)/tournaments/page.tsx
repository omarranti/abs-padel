"use client";
import Link from "next/link";
import { repo } from "@/lib/data";
import { RANK_LABEL } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/RankBadge";
import { formatAED, formatGulfDate } from "@/lib/format";
import { useT } from "@/stores/locale";

export default function TournamentsPage() {
  const { locale, t } = useT();
  const tournaments = repo.tournaments.list();
  const statusTone = { upcoming: "gold", live: "success", completed: "neutral" } as const;

  return (
    <div className="mx-auto max-w-3xl">
      <PageHeader
        eyebrow="ABS Padel"
        title={t("nav.tournaments")}
        subtitle="Compete, earn ranking points, win the pot"
        action={<Link href="/tournaments/play"><Button size="sm" variant="secondary">Run an Americano</Button></Link>}
      />

      <Link href="/tournaments/play" className="mb-5 flex items-center gap-4 overflow-hidden rounded-2xl glass p-5 transition-colors hover:border-teal/30">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-teal/15 text-2xl">🎯</span>
        <div className="flex-1">
          <p className="font-[family-name:var(--font-display)] font-semibold">Social play · Americano & Mexicano</p>
          <p className="text-sm text-muted">Rotate partners, bank points, follow the live board. 4 or 8 players.</p>
        </div>
        <span className="text-teal">→</span>
      </Link>

      <div className="grid gap-4 sm:grid-cols-2">
        {tournaments.map((tr, i) => (
          <div key={tr.id} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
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
          </div>
        ))}
      </div>
    </div>
  );
}
