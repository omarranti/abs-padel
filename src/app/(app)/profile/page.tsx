"use client";
import { useState } from "react";
import Link from "next/link";
import { repo } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Eyebrow } from "@/components/ui/Card";
import { RankBadge } from "@/components/ui/RankBadge";
import { Avatar } from "@/components/ui/Misc";
import { Button } from "@/components/ui/Button";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { useLocaleStore } from "@/stores/locale";
import { YOU_ID } from "@/lib/data/seed/players";
import { formatGulfDate } from "@/lib/format";
import { rankToLevel07, reliabilityFor } from "@/lib/domain/types";
import { cn } from "@/lib/cn";

export default function ProfilePage() {
  const { locale } = useT();
  const push = useToast((s) => s.push);
  const toggleLocale = useLocaleStore((s) => s.toggle);
  const you = repo.players.get(YOU_ID)!;
  const history = repo.rankings.history(YOU_ID);
  const yourPos = repo.rankings.leaderboard().findIndex((p) => p.id === YOU_ID) + 1;
  const [tab, setTab] = useState<"tournaments" | "matches">("tournaments");
  const now = Date.now();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="Profile" title={you.name} />

      <div className="mb-5 flex items-center gap-4 rounded-2xl glass p-5">
        <Avatar src={you.avatarUrl} alt={you.name} size={64} />
        <div className="flex-1">
          <div className="flex items-center gap-2"><RankBadge level={you.level} /><span className="text-sm text-muted">{you.nationality} UAE #{yourPos}</span></div>
          <p className="mt-1 text-sm text-muted">Member since 2024</p>
        </div>
      </div>

      {/* 0–7 skill level (market-standard, self-placement) */}
      <div className="mb-3 rounded-2xl card-surface p-5">
        <div className="flex items-end justify-between">
          <div>
            <Eyebrow>Skill level</Eyebrow>
            <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tabular">
              {rankToLevel07(you.level).toFixed(2)}<span className="text-base text-muted"> / 7.0</span>
            </p>
          </div>
          <p className="text-sm text-muted tabular">{reliabilityFor(you.peerRatingCount)}% reliable</p>
        </div>
        {/* 0–7 meter */}
        <div className="relative mt-3 h-2 rounded-full bg-white/5">
          <div className="absolute inset-y-0 start-0 rounded-full bg-gradient-to-r from-blue to-teal" style={{ width: `${(rankToLevel07(you.level) / 7) * 100}%` }} />
          <div className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-teal ring-2 ring-bg" style={{ insetInlineStart: `${(rankToLevel07(you.level) / 7) * 100}%` }} />
        </div>
        <div className="mt-1.5 flex justify-between text-[10px] text-faint"><span>Beginner</span><span>Intermediate</span><span>Competition</span><span>Pro</span></div>
        <p className="mt-2 text-xs text-muted">Comparable to the 0–7 scale you know from other apps, so you can place yourself instantly. Earned from confirmed match results.</p>
      </div>

      {/* dual rating */}
      <div className="mb-6 grid grid-cols-2 gap-3">
        <div className="rounded-xl card-surface p-4">
          <p className="text-[11px] uppercase tracking-wider text-faint">Tournament ranking</p>
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-teal tabular">{you.rankingPoints.toLocaleString()}</p>
          <p className="text-xs text-muted">points · last 52 weeks</p>
        </div>
        <div className="rounded-xl card-surface p-4">
          <p className="text-[11px] uppercase tracking-wider text-faint">Open match rating</p>
          <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-gold tabular">{you.peerRating.toFixed(1)} ★</p>
          <p className="text-xs text-muted">{you.peerRatingCount} matches rated</p>
        </div>
      </div>

      <Link href="/analytics" className="mb-6 flex items-center gap-4 rounded-2xl glass p-4 transition-colors hover:border-teal/30">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/15 text-xl">🎥</span>
        <div className="flex-1">
          <p className="font-medium">AI Performance <span className="ms-1 rounded-full bg-teal/15 px-2 py-0.5 text-[10px] text-teal align-middle">preview</span></p>
          <p className="text-sm text-muted">Shot analysis, heatmaps and drills from your recorded matches.</p>
        </div>
        <span className="text-teal">→</span>
      </Link>

      <div className="mb-3 inline-flex rounded-full bg-white/5 p-1 text-sm">
        {(["tournaments", "matches"] as const).map((tb) => (
          <button key={tb} onClick={() => setTab(tb)} className={cn("rounded-full px-4 py-1.5 capitalize", tab === tb ? "bg-teal text-[#04201c] font-semibold" : "text-muted")}>{tb}</button>
        ))}
      </div>

      {tab === "tournaments" ? (
        <div className="space-y-2">
          {history.map((h) => {
            const expired = new Date(h.expiresAt).getTime() <= now;
            return (
              <div key={h.id} className={cn("flex items-center justify-between rounded-xl card-surface p-3.5", expired && "opacity-50")}>
                <div>
                  <p className="text-sm font-medium">{h.tournamentName}</p>
                  <p className="text-xs text-muted tabular">Round {h.roundReached} · {formatGulfDate(h.awardedAt, locale)}{expired && " · expired"}</p>
                </div>
                <span className={cn("font-[family-name:var(--font-display)] font-semibold tabular", expired ? "text-faint line-through" : "text-teal")}>+{h.pointsAwarded}</span>
              </div>
            );
          })}
          <p className="px-1 pt-2 text-xs text-faint">Points expire 52 weeks after each tournament. Expired results are excluded from your total.</p>
        </div>
      ) : (
        <div className="space-y-2">
          {["Beat Mateus & partner 6-3, 6-4", "Lost a tight one to Andrés 7-5", "Won with Layla 6-2, 6-2"].map((m, i) => (
            <div key={i} className="flex items-center justify-between rounded-xl card-surface p-3.5">
              <p className="text-sm">{m}</p>
              <span className="text-xs text-gold">★ {(4 + (i % 2) * 0.5).toFixed(1)}</span>
            </div>
          ))}
        </div>
      )}

      <div className="mt-6 flex gap-3">
        <Button variant="secondary" full onClick={() => push("Player card copied — share to WhatsApp or Instagram", "success")}>Share player card</Button>
        <Button variant="ghost" onClick={toggleLocale}>{locale === "en" ? "العربية" : "English"}</Button>
      </div>
    </div>
  );
}
