"use client";
import type { BracketMatch } from "@/lib/domain/types";
import { playerById } from "@/lib/data/seed/players";
import { cn } from "@/lib/cn";

function Slot({ id, score, win }: { id: string | null; score?: number; win?: boolean }) {
  const p = id ? playerById(id) : undefined;
  return (
    <div className={cn("flex items-center justify-between gap-2 px-2.5 py-1.5 text-sm", win && "text-teal font-semibold")}>
      <span className="truncate">{p ? `${p.name.split(" ")[0]} ${p.nationality}` : <span className="text-faint">TBD</span>}</span>
      {score !== undefined && <span className="tabular text-xs">{score}</span>}
    </div>
  );
}

export function Bracket({ matches }: { matches: BracketMatch[] }) {
  const rounds = Math.max(...matches.map((m) => m.round)) + 1;
  const titles = ["Quarter-finals", "Semi-finals", "Final"];
  return (
    <div className="flex gap-4 overflow-x-auto pb-2">
      {Array.from({ length: rounds }).map((_, r) => (
        <div key={r} className="flex min-w-[180px] flex-1 flex-col justify-around gap-3">
          <p className="text-xs uppercase tracking-wider text-faint">{titles[r] ?? `Round ${r + 1}`}</p>
          {matches.filter((m) => m.round === r).map((m) => (
            <div key={m.id} className="overflow-hidden rounded-lg card-surface divide-y divide-line/60">
              <Slot id={m.playerA} score={m.scoreA} win={m.winner === m.playerA && !!m.winner} />
              <Slot id={m.playerB} score={m.scoreB} win={m.winner === m.playerB && !!m.winner} />
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
