"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { repo } from "@/lib/data";
import type { OpenMatch } from "@/lib/domain/types";
import { RANK_LABEL } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { CountRing } from "@/components/domain/CountRing";
import { Avatar } from "@/components/ui/Misc";
import { Badge } from "@/components/ui/RankBadge";
import { formatAED, formatGulfDate, formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { YOU_ID, playerById } from "@/lib/data/seed/players";

export default function MatchPage() {
  const { matchId } = useParams<{ matchId: string }>();
  const router = useRouter();
  const { locale, t } = useT();
  const push = useToast((s) => s.push);
  const [match, setMatch] = useState<OpenMatch | undefined>(() => repo.matches.get(matchId));
  const [loading, setLoading] = useState(false);

  if (!match) return <p className="text-muted">Match not found.</p>;
  const joined = match.players.includes(YOU_ID);
  const full = match.players.length >= match.slotsTotal;

  async function join() {
    setLoading(true);
    const res = await repo.matches.join(match!.id, YOU_ID);
    setLoading(false);
    if (!res.ok) return push(res.error, "error");
    setMatch(res.data);
    push(res.data.status === "full" ? "Match is full — see you on court 🎾" : "You're in. Group chat opened.", "success");
  }

  return (
    <div className="mx-auto max-w-xl">
      <button onClick={() => router.back()} className="mb-4 text-sm text-muted hover:text-text">← {t("common.back")}</button>
      <PageHeader eyebrow="Open match" title={match.venueName} subtitle={`${formatGulfDate(match.start, locale)} · ${formatGulfTime(match.start, locale)}`} />

      <div className="mb-5 flex items-center gap-5 rounded-2xl glass p-5">
        <CountRing filled={match.players.length} total={match.slotsTotal} size={72} />
        <div className="flex-1">
          <div className="mb-1 flex items-center gap-2">
            <Badge tone="teal">{RANK_LABEL[match.levelMin]}–{RANK_LABEL[match.levelMax]}</Badge>
            {full ? <Badge tone="success">Full</Badge> : <Badge tone="gold">{match.slotsTotal - match.players.length} spot{match.slotsTotal - match.players.length > 1 ? "s" : ""} left</Badge>}
          </div>
          <p className="text-sm text-muted">Entry fee</p>
          <p className="font-[family-name:var(--font-display)] text-xl font-semibold tabular">{match.entryFee === 0 ? "Free" : formatAED(match.entryFee, locale)}</p>
        </div>
      </div>

      <p className="mb-2 text-sm font-medium">Players</p>
      <div className="mb-6 space-y-2">
        {match.players.map((id) => {
          const p = playerById(id);
          if (!p) return null;
          return (
            <div key={id} className="flex items-center gap-3 rounded-xl card-surface p-3">
              <Avatar src={p.avatarUrl} alt={p.name} size={36} />
              <span className="flex-1 text-sm font-medium">{p.name} {p.nationality}</span>
              <span className="text-xs text-muted tabular">{RANK_LABEL[p.level]} · {p.peerRating.toFixed(1)}★</span>
            </div>
          );
        })}
        {Array.from({ length: match.slotsTotal - match.players.length }).map((_, i) => (
          <div key={i} className="flex items-center gap-3 rounded-xl border border-dashed border-line p-3 text-faint">
            <span className="grid h-9 w-9 place-items-center rounded-full bg-white/5">+</span>
            <span className="text-sm">Open spot</span>
          </div>
        ))}
      </div>

      {joined ? (
        <Button full variant="secondary" onClick={() => router.push("/chat/r1")}>Open group chat</Button>
      ) : (
        <Button full size="lg" onClick={join} disabled={loading || full}>
          {full ? t("matches.full") : loading ? "Joining…" : `${t("common.join")} · ${match.entryFee === 0 ? "Free" : formatAED(match.entryFee, locale)}`}
        </Button>
      )}
    </div>
  );
}
