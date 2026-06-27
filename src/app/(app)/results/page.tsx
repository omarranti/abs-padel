"use client";
import { useState } from "react";
import { repo } from "@/lib/data";
import type { MatchResult } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { Badge } from "@/components/ui/RankBadge";
import { Avatar, EmptyState, SegmentedControl } from "@/components/ui/Misc";
import { Eyebrow } from "@/components/ui/Card";
import { relativeTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { players, playerById, YOU_ID } from "@/lib/data/seed/players";

const name = (id: string) => playerById(id)?.name.split(" ")[0] ?? id;

export default function ResultsPage() {
  const { locale } = useT();
  const push = useToast((s) => s.push);
  const [, force] = useState(0);
  const refresh = () => force((n) => n + 1);

  const pending = repo.results.pendingFor(YOU_ID);
  const submitted = repo.results.submittedBy(YOU_ID);
  const history = repo.results.history(YOU_ID);

  const [open, setOpen] = useState(false);
  const [opp, setOpp] = useState("p2");
  const [score, setScore] = useState("6-4 6-3");
  const [won, setWon] = useState<"submitter" | "confirmer">("submitter");

  async function confirm(r: MatchResult) {
    const res = await repo.results.confirm(r.id);
    if (res.ok) { push("Result confirmed — rating updated", "success"); refresh(); }
  }
  async function dispute(r: MatchResult) {
    const res = await repo.results.dispute(r.id);
    if (res.ok) { push("Result disputed — sent to review", "info"); refresh(); }
  }
  async function submit() {
    const res = await repo.results.submit({ confirmerId: opp, winnerSide: won, score, context: "Open match · Dubai" });
    if (res.ok) { push(`Result sent to ${name(opp)} to confirm`, "success"); setOpen(false); refresh(); }
  }

  const youWon = (r: MatchResult) => (r.confirmerId === YOU_ID ? r.winnerSide === "confirmer" : r.winnerSide === "submitter");

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        eyebrow="ABS Padel"
        title="Results"
        subtitle="Confirm match scores. Both sides agree, then it counts."
        action={<Button size="sm" onClick={() => setOpen(true)}>Log a result</Button>}
      />

      {/* awaiting your confirmation */}
      <Eyebrow>Awaiting your confirmation</Eyebrow>
      <div className="mb-6 mt-3 space-y-3">
        {pending.length === 0 && <p className="text-sm text-muted">Nothing to confirm right now.</p>}
        {pending.map((r) => (
          <div key={r.id} className="rounded-xl card-surface p-4">
            <div className="flex items-center gap-3">
              <Avatar src={playerById(r.submittedBy)!.avatarUrl} alt={name(r.submittedBy)} size={38} />
              <div className="flex-1">
                <p className="text-sm"><span className="font-medium">{name(r.submittedBy)}</span> logged a result</p>
                <p className="text-xs text-muted">{r.context} · {relativeTime(r.confirmsAt, locale)} to auto-confirm</p>
              </div>
              <Badge tone={youWon(r) ? "success" : "neutral"}>{youWon(r) ? "You won" : "You lost"}</Badge>
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold tabular">{r.score}</span>
              <div className="flex gap-2">
                <Button size="sm" variant="ghost" onClick={() => dispute(r)}>Dispute</Button>
                <Button size="sm" onClick={() => confirm(r)}>Confirm</Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* submitted by you */}
      {submitted.length > 0 && (
        <>
          <Eyebrow>Waiting on the other player</Eyebrow>
          <div className="mb-6 mt-3 space-y-2">
            {submitted.map((r) => (
              <div key={r.id} className="flex items-center gap-3 rounded-xl card-surface p-3.5">
                <Avatar src={playerById(r.confirmerId)!.avatarUrl} alt={name(r.confirmerId)} size={32} />
                <div className="flex-1">
                  <p className="text-sm">Sent to <span className="font-medium">{name(r.confirmerId)}</span></p>
                  <p className="text-xs text-muted tabular">{r.score} · {r.context}</p>
                </div>
                <Badge>Pending</Badge>
              </div>
            ))}
          </div>
        </>
      )}

      {/* history */}
      <Eyebrow>Confirmed</Eyebrow>
      <div className="mt-3 space-y-2">
        {history.length === 0 ? (
          <EmptyState title="No confirmed results yet" />
        ) : (
          history.map((r) => (
            <div key={r.id} className="flex items-center gap-3 rounded-xl card-surface p-3.5">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-success/12 text-success">✓</span>
              <div className="flex-1">
                <p className="text-sm tabular">{r.score} <span className="text-muted">· {r.context}</span></p>
                <p className="text-xs text-faint">{r.status === "auto" ? "Auto-confirmed after 24h" : "Confirmed by both"}</p>
              </div>
              <Badge tone={youWon(r) ? "success" : "neutral"}>{youWon(r) ? "Won" : "Lost"}</Badge>
            </div>
          ))
        )}
      </div>

      <Sheet open={open} onClose={() => setOpen(false)} title="Log a match result">
        <div className="space-y-4">
          <div>
            <Eyebrow>Opponent to confirm</Eyebrow>
            <div className="mt-2 flex flex-wrap gap-2">
              {players.filter((p) => p.id !== YOU_ID).slice(0, 4).map((p) => (
                <button key={p.id} onClick={() => setOpp(p.id)} className={`flex items-center gap-2 rounded-full px-3 py-1.5 text-sm ${opp === p.id ? "bg-teal/12 ring-1 ring-teal/50" : "card-surface"}`}>
                  <Avatar src={p.avatarUrl} alt={p.name} size={22} /> {name(p.id)}
                </button>
              ))}
            </div>
          </div>
          <div>
            <Eyebrow>Score</Eyebrow>
            <input value={score} onChange={(e) => setScore(e.target.value)} className="mt-2 h-11 w-full rounded-lg bg-white/5 px-3 text-sm tabular outline-none ring-1 ring-line focus:ring-teal/60" placeholder="6-4 6-3" />
          </div>
          <div>
            <Eyebrow>Who won</Eyebrow>
            <div className="mt-2"><SegmentedControl value={won} onChange={(v) => setWon(v as "submitter" | "confirmer")} options={[{ value: "submitter", label: "We won" }, { value: "confirmer", label: "They won" }]} /></div>
          </div>
          <Button full onClick={submit}>Send for confirmation</Button>
          <p className="text-center text-[11px] text-faint">Counts toward both ratings once confirmed, or automatically after 24 hours.</p>
        </div>
      </Sheet>
    </div>
  );
}
