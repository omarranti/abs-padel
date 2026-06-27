"use client";
import { PageHeader } from "@/components/ui/PageHeader";
import { Eyebrow } from "@/components/ui/Card";
import { repo } from "@/lib/data";
import { formatAED, formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";

const util = [40, 55, 35, 60, 75, 90, 100, 85, 70, 95, 88, 60];

export default function VenueDashboard() {
  const { locale } = useT();
  const venue = repo.venues.list()[3]; // Business Bay
  const bookings = repo.venues.slots(venue.id, 0).filter((s) => s.taken).slice(0, 6);

  const kpis = [
    { label: "Today", value: formatAED(4820_00, locale) },
    { label: "This week", value: formatAED(31240_00, locale) },
    { label: "This month", value: formatAED(128900_00, locale) },
    { label: "Utilisation", value: "78%" },
  ];

  return (
    <div className="mx-auto max-w-4xl">
      <PageHeader eyebrow="Venue console" title={venue.name} subtitle="Owner dashboard" />

      <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {kpis.map((k) => (
          <div key={k.label} className="rounded-xl card-surface p-4">
            <p className="text-[11px] text-faint">{k.label}</p>
            <p className="font-[family-name:var(--font-display)] text-lg font-semibold tabular">{k.value}</p>
          </div>
        ))}
      </div>

      <div className="mb-6 rounded-2xl card-surface p-5">
        <Eyebrow>Court utilisation · today</Eyebrow>
        <div className="mt-4 flex h-32 items-end gap-1.5">
          {util.map((v, i) => (
            <div key={i} className="flex-1 rounded-t-sm bg-gradient-to-t from-teal/30 to-teal" style={{ height: `${v}%` }} title={`${v}%`} />
          ))}
        </div>
        <div className="mt-2 flex justify-between text-[10px] text-faint"><span>10am</span><span>4pm</span><span>10pm</span></div>
      </div>

      <Eyebrow>Upcoming bookings</Eyebrow>
      <div className="mt-3 space-y-2">
        {bookings.map((b) => (
          <div key={b.id} className="flex items-center justify-between rounded-xl card-surface p-3.5">
            <p className="text-sm font-medium tabular">{formatGulfTime(b.start, locale)}–{formatGulfTime(b.end, locale)}</p>
            <p className="text-sm text-muted">{venue.courts.find((c) => c.id === b.courtId)?.name}</p>
            <p className="text-sm font-semibold tabular">{formatAED(b.price, locale)}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
