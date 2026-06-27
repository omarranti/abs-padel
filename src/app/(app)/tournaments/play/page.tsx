"use client";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { buildAmericano, mexicanoRound, standings, isRoundComplete, type PlayFormat, type PlayRound } from "@/lib/play/formats";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { SegmentedControl, Avatar } from "@/components/ui/Misc";
import { Eyebrow } from "@/components/ui/Card";
import { players, playerById, YOU_ID } from "@/lib/data/seed/players";
import { useToast } from "@/stores/toast";
import { cn } from "@/lib/cn";

const name = (id: string) => playerById(id)?.name.split(" ")[0] ?? id;

export default function PlayPage() {
  const router = useRouter();
  const push = useToast((s) => s.push);
  const [format, setFormat] = useState<PlayFormat>("americano");
  const [count, setCount] = useState<4 | 8>(4);
  const [target, setTarget] = useState(24);
  const [rounds, setRounds] = useState<PlayRound[] | null>(null);

  // roster: you first, then top seeds
  const roster = useMemo(() => [YOU_ID, ...players.filter((p) => p.id !== YOU_ID).map((p) => p.id)].slice(0, count), [count]);
  const table = useMemo(() => (rounds ? standings(rounds, roster) : []), [rounds, roster]);

  function start() {
    if (format === "americano") setRounds(buildAmericano(roster, target, count === 4 ? 3 : 5));
    else setRounds([mexicanoRound(roster, target, 1)]);
  }

  function setScore(ri: number, mi: number, side: 1 | 2, val: number) {
    setRounds((prev) => {
      if (!prev) return prev;
      const next = structuredClone(prev);
      next[ri].matches[mi][side === 1 ? "score1" : "score2"] = isNaN(val) ? null : val;
      return next;
    });
  }

  function nextMexicano() {
    if (!rounds) return;
    if (!isRoundComplete(rounds[rounds.length - 1])) return push("Finish the current round first", "error");
    const order = standings(rounds, roster).map((s) => s.playerId);
    setRounds([...rounds, mexicanoRound(order, target, rounds.length + 1)]);
    push("Next round paired by standings", "success");
  }

  return (
    <div className="mx-auto max-w-4xl">
      <button onClick={() => router.back()} className="mb-4 text-sm text-muted hover:text-text">← Back</button>
      <PageHeader eyebrow="Social play" title="Americano & Mexicano" subtitle="Rotate partners, bank points, climb the live board" />

      {!rounds ? (
        <div className="mx-auto max-w-md space-y-5 rounded-2xl glass p-6">
          <div>
            <Eyebrow>Format</Eyebrow>
            <div className="mt-2"><SegmentedControl value={format} onChange={(v) => setFormat(v as PlayFormat)} options={[{ value: "americano", label: "Americano" }, { value: "mexicano", label: "Mexicano" }]} /></div>
            <p className="mt-2 text-xs text-muted">{format === "americano" ? "Partners rotate every round. Everyone plays with everyone." : "Pairings recompute from the live standings each round."}</p>
          </div>
          <div>
            <Eyebrow>Players</Eyebrow>
            <div className="mt-2"><SegmentedControl value={String(count)} onChange={(v) => setCount(Number(v) as 4 | 8)} options={[{ value: "4", label: "4 · 1 court" }, { value: "8", label: "8 · 2 courts" }]} /></div>
          </div>
          <div>
            <Eyebrow>Points per round</Eyebrow>
            <div className="mt-2"><SegmentedControl value={String(target)} onChange={(v) => setTarget(Number(v))} options={[{ value: "16", label: "16" }, { value: "24", label: "24" }, { value: "32", label: "32" }]} /></div>
          </div>
          <Button full size="lg" onClick={start}>Start session</Button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-[1fr_280px]">
          {/* rounds */}
          <div className="space-y-5">
            {rounds.map((round, ri) => (
              <div key={round.n} className="rounded-2xl card-surface p-4">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="font-[family-name:var(--font-display)] font-semibold">Round {round.n}</h3>
                  <span className="text-xs text-muted">to {round.target} pts</span>
                </div>
                <div className="space-y-3">
                  {round.matches.map((m, mi) => (
                    <div key={mi} className="rounded-xl bg-white/[0.02] p-3">
                      <p className="mb-2 text-[11px] uppercase tracking-wider text-faint">Court {m.court}</p>
                      <div className="flex items-center gap-3">
                        <TeamCell ids={m.team1} />
                        <ScoreBox value={m.score1} onChange={(v) => setScore(ri, mi, 1, v)} />
                        <span className="text-faint">:</span>
                        <ScoreBox value={m.score2} onChange={(v) => setScore(ri, mi, 2, v)} />
                        <TeamCell ids={m.team2} align="end" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            {format === "mexicano" && (
              <Button full variant="secondary" onClick={nextMexicano} disabled={!isRoundComplete(rounds[rounds.length - 1])}>
                Generate next round
              </Button>
            )}
            <button onClick={() => setRounds(null)} className="block w-full text-center text-xs text-faint hover:text-text">Reset session</button>
          </div>

          {/* live standings */}
          <div className="md:sticky md:top-8 h-fit rounded-2xl glass p-4">
            <Eyebrow>Live standings</Eyebrow>
            <div className="mt-3 space-y-1.5">
              {table.map((s, i) => (
                <div key={s.playerId} className={cn("flex items-center gap-2 rounded-lg px-2 py-1.5", s.playerId === YOU_ID ? "bg-teal/10" : "")}>
                  <span className={cn("w-5 text-center text-xs tabular", i < 3 ? "text-gold" : "text-faint")}>{i + 1}</span>
                  <Avatar src={playerById(s.playerId)!.avatarUrl} alt={name(s.playerId)} size={24} />
                  <span className="flex-1 truncate text-sm">{name(s.playerId)}</span>
                  <span className="font-[family-name:var(--font-display)] text-sm font-semibold tabular">{s.points}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function TeamCell({ ids, align = "start" }: { ids: [string, string]; align?: "start" | "end" }) {
  return (
    <div className={cn("flex min-w-0 flex-1 items-center gap-1.5", align === "end" && "flex-row-reverse")}>
      <div className="flex -space-x-2">
        {ids.map((id) => <Avatar key={id} src={playerById(id)!.avatarUrl} alt={name(id)} size={26} />)}
      </div>
      <span className="truncate text-xs text-muted">{name(ids[0])} & {name(ids[1])}</span>
    </div>
  );
}

function ScoreBox({ value, onChange }: { value: number | null; onChange: (v: number) => void }) {
  return (
    <input
      type="number"
      inputMode="numeric"
      value={value ?? ""}
      onChange={(e) => onChange(parseInt(e.target.value, 10))}
      className="h-10 w-12 rounded-lg bg-white/5 text-center text-sm font-semibold tabular outline-none ring-1 ring-line focus:ring-teal/60"
      placeholder="–"
    />
  );
}
