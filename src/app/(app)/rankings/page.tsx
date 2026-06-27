"use client";
import { useMemo, useState } from "react";
import { repo } from "@/lib/data";
import { Leaderboard } from "@/components/domain/Leaderboard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SegmentedControl } from "@/components/ui/Misc";
import { useT } from "@/stores/locale";
import { YOU_ID } from "@/lib/data/seed/players";

export default function RankingsPage() {
  const { t } = useT();
  const [scope, setScope] = useState<"uae" | "dubai" | "women">("uae");
  const players = useMemo(() => repo.rankings.leaderboard(), []);
  const you = players.find((p) => p.id === YOU_ID);
  const yourPos = players.findIndex((p) => p.id === YOU_ID) + 1;

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="ABS Padel" title={t("rankings.title")} subtitle={t("rankings.subtitle")} />

      {you && (
        <div className="mb-5 flex items-center justify-between rounded-2xl glass p-5">
          <div>
            <p className="text-xs uppercase tracking-wider text-teal">Your position</p>
            <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tabular">#{yourPos}</p>
            <p className="text-xs text-muted">in the UAE C-level board</p>
          </div>
          <div className="text-end">
            <p className="font-[family-name:var(--font-display)] text-3xl font-semibold tabular text-teal">{you.rankingPoints.toLocaleString()}</p>
            <p className="text-xs text-muted">ranking points · last 52 weeks</p>
          </div>
        </div>
      )}

      <div className="mb-4">
        <SegmentedControl
          value={scope}
          onChange={setScope}
          options={[{ value: "uae", label: "UAE" }, { value: "dubai", label: "Dubai" }, { value: "women", label: "Women" }]}
        />
      </div>

      <Leaderboard players={players} />
    </div>
  );
}
