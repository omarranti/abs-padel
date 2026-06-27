"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import type { Venue } from "@/lib/domain/types";
import { formatAED } from "@/lib/format";
import { useT } from "@/stores/locale";
import { Icons } from "@/components/chrome/icons";

export function VenueCard({ venue, index = 0 }: { venue: Venue; index?: number }) {
  const { locale } = useT();
  const from = Math.min(...venue.courts.map((c) => c.pricePerHour));
  const available = venue.courts.length * 4; // illustrative open slots
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/courts/${venue.id}`} className="group block overflow-hidden rounded-xl card-surface">
        <div className="relative h-40 overflow-hidden">
          <Image src={venue.coverUrl} alt={venue.name} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/30 to-transparent" />
          <div className="absolute bottom-3 inline-flex items-center gap-1 rounded-full glass px-2.5 py-1 text-xs font-medium tabular start-3">
            <span className="text-gold">★</span> {venue.rating.toFixed(1)}
            <span className="text-faint">({venue.ratingCount})</span>
          </div>
          <span className="absolute top-3 inline-flex items-center gap-1 rounded-full bg-teal/15 px-2.5 py-1 text-xs font-medium text-teal end-3 tabular">
            <span className="h-1.5 w-1.5 rounded-full bg-teal animate-[floodlight_2.7s_ease-in-out_infinite]" /> {available} {useT().t("common.available")}
          </span>
        </div>
        <div className="space-y-2 p-4">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-[family-name:var(--font-display)] font-semibold leading-tight">{venue.name}</h3>
              <p className="flex items-center gap-1 text-xs text-muted"><Icons.pin className="h-3.5 w-3.5" /> {venue.area} · {venue.distanceKm} km</p>
            </div>
          </div>
          <div className="flex items-center justify-between pt-1">
            <div className="flex gap-1.5">
              {venue.courts.slice(0, 3).map((c) => (
                <span key={c.id} className="rounded-md bg-white/5 px-2 py-0.5 text-[11px] text-muted">{c.isIndoor ? "Indoor" : "Outdoor"}</span>
              ))}
            </div>
            <p className="text-sm tabular"><span className="text-faint">from </span><span className="font-semibold text-text">{formatAED(from, locale)}</span><span className="text-faint">/hr</span></p>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
