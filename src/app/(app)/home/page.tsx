"use client";
import Link from "next/link";
import { repo } from "@/lib/data";
import { MatchCard } from "@/components/domain/MatchCard";
import { Eyebrow } from "@/components/ui/Card";
import { RankBadge } from "@/components/ui/RankBadge";
import { rankToLevel07 } from "@/lib/domain/types";
import { hijriDate, nextPrayer, prayerName } from "@/lib/prayer";
import { Avatar } from "@/components/ui/Misc";
import { formatGulfDate, formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { useSession } from "@/stores/session";
import { YOU_ID } from "@/lib/data/seed/players";
import { Icons } from "@/components/chrome/icons";
import { PadelCourt } from "@/components/brand/PadelCourt";

export default function HomePage() {
  const { locale, t } = useT();
  const session = useSession((s) => s.session);
  const you = session?.player ?? repo.players.get(YOU_ID)!;
  const nextBooking = repo.bookings.listForUser(YOU_ID).filter((b) => b.status === "confirmed")[0];
  const matches = repo.matches.list().filter((m) => m.status === "open").slice(0, 3);
  const yourPos = repo.rankings.leaderboard().findIndex((p) => p.id === YOU_ID) + 1;
  const pendingResults = repo.results.pendingFor(YOU_ID).length;

  const quick = [
    { href: "/courts", label: "Book a court", icon: Icons.court },
    { href: "/matches", label: "Find a match", icon: Icons.match },
    { href: "/tournaments", label: "Tournaments", icon: Icons.trophy },
    { href: "/rankings", label: "Rankings", icon: Icons.chart },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div className="animate-fade-up relative overflow-hidden rounded-2xl glass p-6 md:p-8">
        <div className="pointer-events-none absolute -end-12 -top-8 hidden w-80 opacity-25 sm:block">
          <PadelCourt glow />
        </div>
        <div className="relative">
          <Eyebrow>{t("home.greeting")}</Eyebrow>
          <h1 className="font-[family-name:var(--font-display)] text-3xl font-semibold tracking-tight md:text-4xl">{you.name} 👋</h1>
          <p className="mt-2 text-sm text-muted tabular">UAE #{yourPos} · {you.rankingPoints.toLocaleString()} pts · ready to play</p>
          <p className="mt-1 text-xs text-faint">{hijriDate(locale)} · 🕌 {prayerName(nextPrayer(), locale)} {nextPrayer().time}</p>
        </div>
      </div>

      {pendingResults > 0 && (
        <Link href="/results" className="animate-fade-up flex items-center gap-3 rounded-xl bg-warning/10 p-4 ring-1 ring-warning/30 transition-colors hover:bg-warning/15">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-warning/15 text-warning">!</span>
          <p className="flex-1 text-sm"><span className="font-medium">{pendingResults} result{pendingResults > 1 ? "s" : ""} to confirm</span><span className="text-muted"> — agree the score so it counts toward your rating.</span></p>
          <span className="text-warning">→</span>
        </Link>
      )}

      {/* quick actions */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {quick.map((q, i) => {
          const Icon = q.icon;
          return (
            <div key={q.href} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
              <Link href={q.href} className="flex flex-col items-start gap-3 rounded-xl card-surface p-4 transition-colors hover:border-teal/30">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-teal/12 text-teal"><Icon className="h-5 w-5" /></span>
                <span className="text-sm font-medium">{q.label}</span>
              </Link>
            </div>
          );
        })}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {/* next booking */}
        <div className="rounded-2xl card-surface p-5">
          <Eyebrow>{t("home.nextBooking")}</Eyebrow>
          {nextBooking ? (
            <Link href="/courts/bookings" className="mt-3 block">
              <p className="font-[family-name:var(--font-display)] text-lg font-semibold">{nextBooking.venueName}</p>
              <p className="text-sm text-muted">{nextBooking.courtName}</p>
              <p className="mt-1 text-sm text-teal tabular">{formatGulfDate(nextBooking.start, locale)} · {formatGulfTime(nextBooking.start, locale)}</p>
            </Link>
          ) : (
            <Link href="/courts" className="mt-3 block text-sm text-teal">Book your first court →</Link>
          )}
        </div>

        {/* ranking card */}
        <Link href="/rankings" className="rounded-2xl glass p-5">
          <Eyebrow>{t("home.rankCard")}</Eyebrow>
          <div className="mt-3 flex items-center gap-4">
            <Avatar src={you.avatarUrl} alt={you.name} size={48} />
            <div className="flex-1">
              <div className="flex items-center gap-2"><RankBadge level={you.level} /><span className="text-xs text-muted tabular">Lvl {rankToLevel07(you.level).toFixed(1)} · UAE #{yourPos}</span></div>
              <p className="font-[family-name:var(--font-display)] text-2xl font-semibold text-teal tabular">{you.rankingPoints.toLocaleString()} <span className="text-sm text-muted">{t("rankings.points")}</span></p>
            </div>
          </div>
        </Link>
      </div>

      {/* nearby matches */}
      <div>
        <div className="mb-3 flex items-center justify-between">
          <Eyebrow>{t("home.nearby")}</Eyebrow>
          <Link href="/matches" className="text-sm text-teal">{t("common.viewAll")}</Link>
        </div>
        <div className="space-y-3">
          {matches.map((m, i) => <MatchCard key={m.id} match={m} index={i} />)}
        </div>
      </div>
    </div>
  );
}
