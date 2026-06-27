"use client";
import { useState } from "react";
import { repo } from "@/lib/data";
import type { Booking } from "@/lib/domain/types";
import { PageHeader } from "@/components/ui/PageHeader";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { QRTicket } from "@/components/domain/QRTicket";
import { EmptyState } from "@/components/ui/Misc";
import { formatAED, formatGulfDate, formatGulfTime, refundTier } from "@/lib/format";
import { useT } from "@/stores/locale";
import { useToast } from "@/stores/toast";
import { YOU_ID } from "@/lib/data/seed/players";

export default function BookingsPage() {
  const { locale } = useT();
  const push = useToast((s) => s.push);
  const [bookings, setBookings] = useState<Booking[]>(() => repo.bookings.listForUser(YOU_ID));
  const [qr, setQr] = useState<Booking | null>(null);
  const [cancelTarget, setCancelTarget] = useState<Booking | null>(null);

  const refresh = () => setBookings(repo.bookings.listForUser(YOU_ID));
  const upcoming = bookings.filter((b) => b.status === "confirmed");

  async function doCancel() {
    if (!cancelTarget) return;
    const tier = refundTier(cancelTarget.start);
    const res = await repo.bookings.cancel(cancelTarget.id);
    setCancelTarget(null);
    if (res.ok) { push(`Booking cancelled · ${tier.label.toLowerCase()}`, "success"); refresh(); }
    else push(res.error, "error");
  }

  return (
    <div className="mx-auto max-w-2xl">
      <PageHeader eyebrow="ABS Padel" title="My bookings" subtitle="Your upcoming courts and tickets" />
      {upcoming.length === 0 ? (
        <EmptyState title="No upcoming courts" hint="Find a court and your QR ticket will appear here." />
      ) : (
        <div className="space-y-3">
          {upcoming.map((b) => (
            <div key={b.id} className="flex items-center gap-4 rounded-xl card-surface p-4">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-teal/12 text-teal">
                <span className="text-xl">🎾</span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{b.venueName}</p>
                <p className="text-sm text-muted">{b.courtName}</p>
                <p className="text-xs text-muted tabular">{formatGulfDate(b.start, locale)} · {formatGulfTime(b.start, locale)}–{formatGulfTime(b.end, locale)}</p>
              </div>
              <div className="flex flex-col items-end gap-2">
                <Button size="sm" onClick={() => setQr(b)}>Show QR</Button>
                <button onClick={() => setCancelTarget(b)} className="text-xs text-faint hover:text-danger">Cancel</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Sheet open={!!qr} onClose={() => setQr(null)}>
        {qr && <QRTicket booking={qr} />}
      </Sheet>

      <Sheet open={!!cancelTarget} onClose={() => setCancelTarget(null)} title="Cancel booking?">
        {cancelTarget && (() => {
          const tier = refundTier(cancelTarget.start);
          const refund = Math.round((cancelTarget.total * tier.pct) / 100);
          return (
            <div className="space-y-4">
              <div className="rounded-xl card-surface p-4">
                <p className="font-medium">{cancelTarget.venueName}</p>
                <p className="text-sm text-muted">{cancelTarget.courtName} · {formatGulfDate(cancelTarget.start, locale)} {formatGulfTime(cancelTarget.start, locale)}</p>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-white/[0.03] px-4 py-3">
                <span className="text-sm text-muted">{tier.label}</span>
                <span className="font-[family-name:var(--font-display)] font-semibold tabular text-teal">{formatAED(refund, locale)}</span>
              </div>
              <p className="text-xs text-faint">Full refund over 24h before · 50% within 2–24h · no refund under 2h.</p>
              <div className="flex gap-3">
                <Button variant="secondary" full onClick={() => setCancelTarget(null)}>Keep booking</Button>
                <Button variant="danger" full onClick={doCancel}>Cancel · {formatAED(refund, locale)} back</Button>
              </div>
            </div>
          );
        })()}
      </Sheet>
    </div>
  );
}
