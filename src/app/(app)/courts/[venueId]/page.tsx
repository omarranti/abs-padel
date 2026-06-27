"use client";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "motion/react";
import { repo } from "@/lib/data";
import type { Booking, CourtSlot, Venue } from "@/lib/domain/types";
import { SlotGrid } from "@/components/domain/SlotGrid";
import { Sheet } from "@/components/ui/Sheet";
import { Button } from "@/components/ui/Button";
import { QRTicket } from "@/components/domain/QRTicket";
import { Avatar } from "@/components/ui/Misc";
import { formatAED, formatGulfDate, formatGulfTime } from "@/lib/format";
import { nextPrayer, prayerName } from "@/lib/prayer";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { YOU_ID, players } from "@/lib/data/seed/players";
import { Icons } from "@/components/chrome/icons";

const dayLabels = (locale: string) =>
  [0, 1, 2, 3, 4].map((d) => ({
    offset: d,
    label: d === 0 ? "Today" : d === 1 ? "Tomorrow" : new Date(Date.now() + d * 86400000).toLocaleDateString(locale === "ar" ? "ar-AE" : "en-AE", { weekday: "short", timeZone: "Asia/Dubai" }),
  }));

export default function VenuePage() {
  const { venueId } = useParams<{ venueId: string }>();
  const router = useRouter();
  const { locale, t } = useT();
  const push = useToast((s) => s.push);

  const venue = useMemo<Venue | undefined>(() => repo.venues.get(venueId), [venueId]);
  const [day, setDay] = useState(0);
  const [slots, setSlots] = useState<CourtSlot[]>([]);
  const [selected, setSelected] = useState<CourtSlot | null>(null);
  const [splitWith, setSplitWith] = useState<string[]>([]);
  const [booking, setBooking] = useState<Booking | null>(null);
  const [loading, setLoading] = useState(false);
  const [pay, setPay] = useState<"applepay" | "card" | "tabby" | "tamara">("applepay");
  const [avoidPrayer, setAvoidPrayer] = useState(false);

  const refresh = () => setSlots(repo.venues.slots(venueId, day));
  useEffect(() => { refresh(); /* eslint-disable-next-line */ }, [venueId, day]);

  if (!venue) return <p className="text-muted">Venue not found.</p>;

  const partners = players.filter((p) => p.id !== YOU_ID).slice(0, 3);
  const shareCount = 1 + splitWith.length;
  const yourShare = selected ? Math.round(selected.price / shareCount) : 0;

  async function confirm() {
    if (!selected) return;
    setLoading(true);
    const res = await repo.bookings.create({ slot: selected, userId: YOU_ID, splitWith: [YOU_ID, ...splitWith] });
    setLoading(false);
    if (!res.ok) { push(res.error, "error"); setSelected(null); refresh(); return; }
    setBooking(res.data);
    refresh(); // slot now shows taken everywhere
  }

  function closeSheet() {
    setSelected(null); setBooking(null); setSplitWith([]);
  }

  return (
    <div className="mx-auto max-w-3xl">
      <button onClick={() => router.back()} className="mb-4 flex items-center gap-1 text-sm text-muted hover:text-text">
        <Icons.pin className="hidden" /> ← {t("common.back")}
      </button>

      <motion.div layoutId={`venue-${venue.id}`} className="relative mb-5 h-52 overflow-hidden rounded-2xl">
        <Image src={venue.coverUrl} alt={venue.name} fill unoptimized className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/40 to-transparent" />
        <div className="absolute bottom-4 start-4">
          <h1 className="font-[family-name:var(--font-display)] text-2xl font-semibold">{venue.name}</h1>
          <p className="text-sm text-muted">{venue.area} · <span className="text-gold">★ {venue.rating.toFixed(1)}</span> ({venue.ratingCount})</p>
        </div>
      </motion.div>

      <div className="mb-5 flex flex-wrap gap-2">
        {venue.amenities.map((a) => <span key={a} className="rounded-full bg-white/5 px-3 py-1 text-xs text-muted">{a}</span>)}
      </div>

      <div className="mb-5 flex gap-2 overflow-x-auto">
        {dayLabels(locale).map((d) => (
          <button
            key={d.offset}
            onClick={() => setDay(d.offset)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm transition-colors ${day === d.offset ? "bg-teal text-[#04201c] font-semibold" : "card-surface text-muted hover:text-text"}`}
          >
            {d.label}
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/5 px-3 py-1.5 text-xs text-muted">
          🕌 Next: {prayerName(nextPrayer(), locale)} {nextPrayer().time}
        </span>
        <button
          onClick={() => setAvoidPrayer((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium transition-all ${avoidPrayer ? "bg-teal/12 text-teal ring-1 ring-teal/50" : "card-surface text-muted"}`}
        >
          <span className={`h-3.5 w-3.5 rounded-full border ${avoidPrayer ? "border-teal bg-teal" : "border-faint"}`} />
          Avoid prayer times
        </button>
      </div>

      <SlotGrid venue={venue} slots={slots} onSelect={setSelected} avoidPrayer={avoidPrayer} />

      <Sheet open={!!selected} onClose={closeSheet} title={booking ? undefined : "Confirm your court"}>
        {booking ? (
          <div className="space-y-4">
            <QRTicket booking={booking} />
            <Button full onClick={() => router.push("/courts/bookings")}>View my bookings</Button>
          </div>
        ) : selected ? (
          <div className="space-y-5">
            <div className="rounded-xl card-surface p-4">
              <p className="font-medium">{venue.name}</p>
              <p className="text-sm text-muted tabular">{formatGulfDate(selected.start, locale)} · {formatGulfTime(selected.start, locale)}–{formatGulfTime(selected.end, locale)}</p>
              <p className="mt-2 text-sm tabular"><span className="text-faint">Court price </span><span className="font-semibold">{formatAED(selected.price, locale)}</span></p>
            </div>

            <div>
              <p className="mb-2 text-sm font-medium">{t("booking.split")}</p>
              <p className="mb-3 text-xs text-muted">Split the court with up to 3 partners. Everyone sees their exact share.</p>
              <div className="flex gap-2">
                {partners.map((p) => {
                  const on = splitWith.includes(p.id);
                  return (
                    <button
                      key={p.id}
                      onClick={() => setSplitWith((s) => (on ? s.filter((x) => x !== p.id) : [...s, p.id]))}
                      className={`flex flex-col items-center gap-1 rounded-xl px-3 py-2 transition-all ${on ? "bg-teal/12 ring-1 ring-teal/50" : "card-surface"}`}
                    >
                      <Avatar src={p.avatarUrl} alt={p.name} size={36} />
                      <span className="max-w-[60px] truncate text-[11px]">{p.name.split(" ")[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-teal/8 px-4 py-3">
              <span className="text-sm text-muted">{t("booking.yourShare")} ({shareCount} {shareCount > 1 ? "players" : "player"})</span>
              <span className="font-[family-name:var(--font-display)] text-lg font-semibold text-teal tabular">{formatAED(yourShare, locale)}</span>
            </div>

            <div>
              <p className="mb-2 text-xs font-medium text-muted">Pay with</p>
              <div className="grid grid-cols-4 gap-2">
                {([
                  { k: "applepay", label: " Pay" },
                  { k: "card", label: "Card" },
                  { k: "tabby", label: "tabby" },
                  { k: "tamara", label: "tamara" },
                ] as const).map((m) => (
                  <button
                    key={m.k}
                    onClick={() => setPay(m.k)}
                    className={`rounded-lg py-2 text-xs font-medium transition-all ${pay === m.k ? "bg-teal/12 text-teal ring-1 ring-teal/50" : "card-surface text-muted"}`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
              {(pay === "tabby" || pay === "tamara") && (
                <p className="mt-2 text-center text-[11px] text-teal">4 interest-free payments of {formatAED(Math.round(yourShare / 4), locale)}</p>
              )}
            </div>
            <Button full size="lg" onClick={confirm} disabled={loading}>
              {loading ? "Securing court…" : `${t("common.confirm")} · ${formatAED(yourShare, locale)}`}
            </Button>
            <p className="text-center text-[11px] text-faint">Apple Pay · Google Pay · Card · Tabby · Tamara — secured by Stripe</p>
          </div>
        ) : null}
      </Sheet>
    </div>
  );
}
