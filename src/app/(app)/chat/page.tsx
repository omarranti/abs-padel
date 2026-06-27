"use client";
import Link from "next/link";
import { repo } from "@/lib/data";
import { PageHeader } from "@/components/ui/PageHeader";
import { Badge } from "@/components/ui/RankBadge";
import { relativeTime } from "@/lib/format";
import { useT } from "@/stores/locale";
import { YOU_ID } from "@/lib/data/seed/players";

const typeLabel: Record<string, string> = {
  match: "Match", tournament: "Tournament", direct: "Direct", coaching: "Coaching", venue_support: "Venue", group: "Group",
};

export default function ChatListPage() {
  const { locale, t } = useT();
  const rooms = repo.chat.rooms(YOU_ID);

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="ABS Padel" title={t("nav.chat")} subtitle="Every booking and match has a room" />
      <div className="space-y-2">
        {rooms.map((r) => {
          const last = repo.chat.messages(r.id).at(-1);
          return (
            <Link key={r.id} href={`/chat/${r.id}`} className="flex items-center gap-3 rounded-xl card-surface p-4 transition-colors hover:border-teal/30">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-teal/12 text-teal text-lg">
                {r.type === "tournament" ? "🏆" : r.type === "direct" ? "💬" : "🎾"}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2">
                  <p className="truncate font-medium">{r.name}</p>
                  <Badge>{typeLabel[r.type]}</Badge>
                </div>
                {last && <p className="truncate text-sm text-muted">{last.body}</p>}
              </div>
              <div className="flex flex-col items-end gap-1">
                <span className="text-[11px] text-faint">{relativeTime(r.lastMessageAt, locale)}</span>
                {r.unread > 0 && <span className="grid h-5 min-w-5 place-items-center rounded-full bg-teal px-1.5 text-[11px] font-semibold text-[#04201c]">{r.unread}</span>}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
