import { cn } from "@/lib/cn";
import { RANK_LABEL, rankBand, type RankLevel } from "@/lib/domain/types";

const bandColor: Record<string, string> = {
  open: "text-rank-open border-rank-open/40 bg-rank-open/10",
  d: "text-rank-d border-rank-d/40 bg-rank-d/10",
  c: "text-rank-c border-rank-c/40 bg-rank-c/10",
  b: "text-rank-b border-rank-b/40 bg-rank-b/10",
  a: "text-rank-a border-rank-a/40 bg-rank-a/10",
};

export function RankBadge({ level, className }: { level: RankLevel; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center rounded-md border px-2 py-0.5 text-xs font-semibold tabular",
        bandColor[rankBand(level)],
        className,
      )}
    >
      {RANK_LABEL[level]}
    </span>
  );
}

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: "neutral" | "teal" | "gold" | "success" | "danger";
  className?: string;
}) {
  const tones: Record<string, string> = {
    neutral: "bg-white/8 text-muted",
    teal: "bg-teal/15 text-teal",
    gold: "bg-gold/15 text-gold",
    success: "bg-success/15 text-success",
    danger: "bg-danger/15 text-danger",
  };
  return (
    <span className={cn("inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}
