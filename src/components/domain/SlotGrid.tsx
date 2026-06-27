"use client";
import { useMemo } from "react";
import type { CourtSlot, Venue } from "@/lib/domain/types";
import { formatGulfTime } from "@/lib/format";
import { prayerInHour, dubaiHour, prayerName } from "@/lib/prayer";
import { useT } from "@/stores/locale";
import { cn } from "@/lib/cn";

export function SlotGrid({ venue, slots, onSelect, avoidPrayer = false }: { venue: Venue; slots: CourtSlot[]; onSelect: (s: CourtSlot) => void; avoidPrayer?: boolean }) {
  const { locale } = useT();
  const byCourt = useMemo(() => {
    return venue.courts.map((court) => ({ court, slots: slots.filter((s) => s.courtId === court.id) }));
  }, [venue, slots]);

  return (
    <div className="space-y-6">
      {byCourt.map(({ court, slots }) => (
        <div key={court.id}>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-medium">{court.name}</h3>
            <span className="text-xs text-muted">{court.isIndoor ? "Indoor" : "Outdoor"} · {court.surface}</span>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
            {slots.map((s) => {
              const prayer = prayerInHour(dubaiHour(s.start));
              const dim = avoidPrayer && prayer && !s.taken;
              return (
                <button
                  key={s.id}
                  disabled={s.taken}
                  onClick={() => onSelect(s)}
                  className={cn(
                    "relative rounded-lg px-2 py-2.5 text-sm tabular transition-all",
                    s.taken
                      ? "cursor-not-allowed bg-white/[0.03] text-faint line-through"
                      : "card-surface hover:border-teal/50 hover:bg-teal/5 active:scale-95",
                    s.peak && !s.taken && "ring-1 ring-gold/30",
                    prayer && !s.taken && "ring-1 ring-warning/30",
                    dim && "opacity-40",
                  )}
                  title={prayer ? `${prayerName(prayer, locale)} ${prayer.time}` : undefined}
                >
                  {formatGulfTime(s.start, locale)}
                  {s.peak && !s.taken && !prayer && <span className="absolute end-1 top-1 text-[8px] text-gold">peak</span>}
                  {prayer && !s.taken && <span className="absolute end-1 top-1 text-[9px]">🕌</span>}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
