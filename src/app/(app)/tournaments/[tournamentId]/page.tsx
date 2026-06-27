"use client";
import { useParams, useRouter } from "next/navigation";
import { useState } from "react";
import { repo } from "@/lib/data";
import type { Tournament } from "@/lib/domain/types";
import { RANK_LABEL } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/RankBadge";
import { Bracket } from "@/components/domain/Bracket";
import { formatAED, formatGulfDate } from "@/lib/format";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { YOU_ID } from "@/lib/data/seed/players";

export default function TournamentPage() {
  const { tournamentId } = useParams<{ tournamentId: string }>();
  const router = useRouter();
  const { locale, t } = useT();
  const push = useToast((s) => s.push);
  const [tr, setTr] = useState<Tournament | undefined>(() => repo.tournaments.get(tournamentId));
  const [loading, setLoading] = useState(false);

  if (!tr) return <p className="text-muted">Tournament not found.</p>;
  const registered = tr.registered.includes(YOU_ID);
  const full = tr.registered.length >= tr.maxPlayers;
  const onWaitlist = tr.waitlist.includes(YOU_ID);

  async function joinWaitlist() {
    setLoading(true);
    const res = await repo.tournaments.joinWaitlist(tr!.id, YOU_ID);
    setLoading(false);
    if (!res.ok) return push(res.error, "error");
    setTr(res.data.tournament);
    push(`You're #${res.data.position} on the waitlist — we'll notify you if a spot opens`, "success");
  }

  // your live, unfinished bracket match
  const yourMatch = tr.bracket?.find((m) => (m.playerA === YOU_ID || m.playerB === YOU_ID) && !m.winner);

  async function register() {
    setLoading(true);
    const res = await repo.tournaments.register(tr!.id, YOU_ID);
    setLoading(false);
    if (!res.ok) return push(res.error, "error");
    setTr(res.data);
    push("Registered. Your ticket is in your bookings.", "success");
  }

  async function reportWin() {
    if (!yourMatch) return;
    setLoading(true);
    const res = await repo.tournaments.reportResult(tr!.id, yourMatch.id, YOU_ID);
    setLoading(false);
    if (!res.ok) return push(res.error, "error");
    setTr(res.data.tournament);
    push(`Win recorded · +${res.data.awarded} ranking points 🔥`, "success");
    setTimeout(() => router.push("/rankings"), 900);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={() => router.back()} className="mb-4 text-sm text-muted hover:text-text">← {t("common.back")}</button>
      <PageHeader
        eyebrow={`${RANK_LABEL[tr.level]} level`}
        title={tr.name}
        subtitle={`${tr.venueName} · ${formatGulfDate(tr.startsAt, locale)}`}
        action={<Badge tone={tr.status === "live" ? "success" : "gold"}>{tr.status === "live" ? "● Live" : tr.status}</Badge>}
      />

      <div className="mb-6 grid grid-cols-3 gap-3">
        {[
          { label: "Prize pool", value: formatAED(tr.prizePool, locale), accent: true },
          { label: "Entry", value: formatAED(tr.entryFee, locale) },
          { label: "Players", value: `${tr.registered.length}/${tr.maxPlayers}` },
        ].map((s) => (
          <div key={s.label} className="rounded-xl card-surface p-4 text-center">
            <p className="text-[11px] text-faint">{s.label}</p>
            <p className={`font-[family-name:var(--font-display)] text-lg font-semibold tabular ${s.accent ? "text-gold" : ""}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {tr.bracket && (
        <div className="mb-6">
          <h2 className="mb-3 font-medium">Live bracket</h2>
          <Bracket matches={tr.bracket} />
        </div>
      )}

      {yourMatch ? (
        <div className="rounded-2xl glass p-5">
          <p className="mb-1 text-sm font-medium">Your next match is live</p>
          <p className="mb-4 text-xs text-muted">Report the result to advance and earn ranking points.</p>
          <Button full size="lg" variant="gold" onClick={reportWin} disabled={loading}>
            {loading ? "Recording…" : "Report a win"}
          </Button>
        </div>
      ) : registered ? (
        <Button full variant="secondary" disabled>You're registered ✓</Button>
      ) : onWaitlist ? (
        <div className="rounded-2xl card-surface p-4 text-center">
          <p className="text-sm font-medium">You're #{tr.waitlist.indexOf(YOU_ID) + 1} on the waitlist</p>
          <p className="mt-1 text-xs text-muted">We'll notify you the moment a spot opens.</p>
        </div>
      ) : full ? (
        <div className="space-y-2">
          <p className="text-center text-sm text-muted">Tournament full · {tr.waitlist.length} on the waitlist</p>
          <Button full size="lg" variant="secondary" onClick={joinWaitlist} disabled={loading}>
            {loading ? "Joining…" : "Join the waitlist"}
          </Button>
        </div>
      ) : (
        <Button full size="lg" onClick={register} disabled={loading}>
          {loading ? "Registering…" : `Register · ${formatAED(tr.entryFee, locale)}`}
        </Button>
      )}
    </div>
  );
}
