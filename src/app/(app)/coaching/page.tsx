"use client";
import { repo } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Avatar } from "@/components/ui/Misc";
import { RankBadge } from "@/components/ui/RankBadge";
import { useToast } from "@/stores/toast";
import { formatAED } from "@/lib/format";
import { useT } from "@/stores/locale";

export default function CoachingPage() {
  const { locale } = useT();
  const push = useToast((s) => s.push);
  const coaches = repo.coaching.list();

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="ABS Padel" title="Coaching" subtitle="Train with certified pros" />
      <div className="space-y-3">
        {coaches.map((c) => (
          <div key={c.id} className="flex items-center gap-4 rounded-xl card-surface p-4">
            <Avatar src={c.avatarUrl} alt={c.name} size={56} />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2"><p className="font-medium">{c.name}</p><RankBadge level={c.level} /></div>
              <p className="line-clamp-1 text-sm text-muted">{c.bio}</p>
              <p className="text-xs text-muted">{c.venueName} · <span className="text-gold">★ {c.rating.toFixed(1)}</span> ({c.ratingCount})</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <p className="text-sm font-semibold tabular">{formatAED(c.hourlyRate, locale)}<span className="text-faint">/hr</span></p>
              <Button size="sm" onClick={() => push(`Session requested with ${c.name.split(" ")[0]}`, "success")}>Book</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
