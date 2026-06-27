"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Eyebrow } from "@/components/ui/Card";
import { Badge } from "@/components/ui/RankBadge";

export default function AdminPage() {
  const kpis = [
    { label: "DAU", value: "3,420" },
    { label: "MAU", value: "28,140" },
    { label: "Bookings / day", value: "612" },
    { label: "GMV / month", value: "AED 1.4M" },
  ];
  const queue = [
    { t: "Reported message", who: "match room · Business Bay", tone: "danger" as const },
    { t: "Venue approval", who: "Padel Pro — Sharjah", tone: "gold" as const },
    { t: "Manual refund", who: "booking #b1 · weather", tone: "neutral" as const },
  ];
  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader eyebrow="ABS Padel · internal" title="Admin" subtitle="Platform overview" />
      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl card-surface p-4">
            <p className="text-[11px] text-faint">{k.label}</p>
            <p className="font-[family-name:var(--font-display)] text-xl font-semibold tabular">{k.value}</p>
          </div>
        ))}
      </div>
      <Eyebrow>Moderation queue</Eyebrow>
      <div className="mt-3 space-y-2">
        {queue.map((q, i) => (
          <div key={i} className="flex items-center justify-between rounded-xl card-surface p-4">
            <div><p className="text-sm font-medium">{q.t}</p><p className="text-xs text-muted">{q.who}</p></div>
            <Badge tone={q.tone}>Review</Badge>
          </div>
        ))}
      </div>
    </div>
  );
}
