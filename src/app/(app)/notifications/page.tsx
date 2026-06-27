"use client";
import { useState } from "react";
import { repo } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { relativeTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { cn } from "@/lib/cn";

const icon: Record<string, string> = { booking: "🎾", match: "🤝", tournament: "🏆", ranking: "📈", loyalty: "🎁" };

export default function NotificationsPage() {
  const { locale } = useT();
  const [items, setItems] = useState(() => repo.notifications.list());
  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader
        eyebrow="ABS Padel" title="Notifications"
        action={<Button variant="ghost" size="sm" onClick={() => { repo.notifications.markAllRead(); setItems(repo.notifications.list()); }}>Mark all read</Button>}
      />
      <div className="space-y-2">
        {items.map((n) => (
          <div key={n.id} className={cn("flex items-start gap-3 rounded-xl p-4", n.read ? "card-surface" : "bg-teal/8 ring-1 ring-teal/30")}>
            <span className="text-xl">{icon[n.kind]}</span>
            <div className="flex-1">
              <p className="font-medium">{n.title}</p>
              <p className="text-sm text-muted">{n.body}</p>
            </div>
            <span className="text-[11px] text-faint">{relativeTime(n.createdAt, locale)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
