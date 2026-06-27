"use client";
import { useMemo, useState } from "react";
import { repo } from "@/lib/data";
import { VenueCard } from "@/components/domain/VenueCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { SegmentedControl } from "@/components/ui/Misc";
import { useT } from "@/stores/locale";
import { Icons } from "@/components/chrome/icons";

export default function CoursesPage() {
  const { t } = useT();
  const all = useMemo(() => repo.venues.list(), []);
  const [filter, setFilter] = useState<"all" | "indoor" | "outdoor">("all");
  const [q, setQ] = useState("");

  const venues = all.filter((v) => {
    if (q && !v.name.toLowerCase().includes(q.toLowerCase()) && !v.area.toLowerCase().includes(q.toLowerCase())) return false;
    if (filter === "indoor") return v.courts.some((c) => c.isIndoor);
    if (filter === "outdoor") return v.courts.some((c) => !c.isIndoor);
    return true;
  });

  return (
    <div>
      <PageHeader eyebrow="ABS Padel" title={t("courts.title")} subtitle={t("courts.subtitle")} />

      <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="relative">
          <Icons.pin className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search venue or area"
            className="h-11 w-full rounded-full bg-white/5 ps-9 pe-4 text-sm outline-none ring-1 ring-line focus:ring-teal/50 sm:w-72"
          />
        </div>
        <SegmentedControl
          value={filter}
          onChange={setFilter}
          options={[
            { value: "all", label: t("courts.filter.all") },
            { value: "indoor", label: t("courts.filter.indoor") },
            { value: "outdoor", label: t("courts.filter.outdoor") },
          ]}
        />
      </div>

      {/* stylized live map */}
      <div className="relative mb-6 hidden h-44 overflow-hidden rounded-xl card-surface md:block">
        <div className="absolute inset-0 opacity-40" style={{ backgroundImage: "linear-gradient(rgba(35,48,66,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(35,48,66,0.6) 1px, transparent 1px)", backgroundSize: "40px 40px" }} />
        <div className="absolute inset-0 bg-gradient-to-t from-blue/5 to-transparent" />
        {venues.map((v) => (
          <div key={v.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${((v.lng - 55.1) / 0.32) * 100}%`, top: `${((25.25 - v.lat) / 0.25) * 100}%` }}>
            <span className="grid h-6 w-6 place-items-center rounded-full bg-teal/20 ring-1 ring-teal/50">
              <span className="h-2 w-2 rounded-full bg-teal animate-[floodlight_2.7s_ease-in-out_infinite]" />
            </span>
          </div>
        ))}
        <span className="absolute bottom-2 end-3 text-[10px] text-faint">Dubai · {venues.length} venues live</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {venues.map((v, i) => <VenueCard key={v.id} venue={v} index={i} />)}
      </div>
    </div>
  );
}
