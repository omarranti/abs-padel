"use client";
import { useState } from "react";
import { repo } from "@/lib/data";
import { MatchCard } from "@/components/domain/MatchCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SegmentedControl } from "@/components/ui/Misc";
import { useT } from "@/stores/locale";

export default function MatchesPage() {
  const { t } = useT();
  const [filter, setFilter] = useState<"all" | "open">("all");
  const matches = repo.matches.list().filter((m) => (filter === "open" ? m.status === "open" : true));

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        eyebrow="ABS Padel"
        title={t("matches.title")}
        subtitle={t("matches.subtitle")}
        action={<SegmentedControl value={filter} onChange={setFilter} options={[{ value: "all", label: "All" }, { value: "open", label: "Open" }]} />}
      />
      <div className="space-y-3">
        {matches.map((m, i) => <MatchCard key={m.id} match={m} index={i} />)}
      </div>
    </div>
  );
}
