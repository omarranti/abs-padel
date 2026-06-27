"use client";
import { QRCodeSVG } from "qrcode.react";
import { motion } from "motion/react";
import type { Booking } from "@/lib/domain/types";
import { formatGulfDate, formatGulfTime } from "@/lib/format";
import { useT } from "@/stores/locale";

export function QRTicket({ booking }: { booking: Booking }) {
  const { locale, t } = useT();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="relative overflow-hidden rounded-2xl glass p-6 text-center"
    >
      {/* floodlight sweep */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        initial={{ x: "-120%" }}
        animate={{ x: "120%" }}
        transition={{ duration: 1.1, ease: "easeInOut", delay: 0.2 }}
        style={{ background: "linear-gradient(105deg, transparent 40%, rgba(22,224,200,0.18) 50%, transparent 60%)" }}
      />
      <p className="text-xs uppercase tracking-[0.2em] text-teal">{t("booking.confirmed")}</p>
      <div className="mx-auto my-5 w-fit rounded-xl bg-white p-3">
        <QRCodeSVG value={`absp://booking/${booking.id}/${booking.qrToken}`} size={148} bgColor="#ffffff" fgColor="#0a0e12" level="M" />
      </div>
      <p className="font-[family-name:var(--font-display)] text-lg font-semibold">{booking.venueName}</p>
      <p className="text-sm text-muted">{booking.courtName}</p>
      <p className="mt-1 text-sm tabular">{formatGulfDate(booking.start, locale)} · {formatGulfTime(booking.start, locale)}–{formatGulfTime(booking.end, locale)}</p>
      <p className="mt-3 font-mono text-xs tracking-widest text-faint">{booking.qrToken}</p>
      <p className="mt-1 text-xs text-muted">{t("booking.qrHint")}</p>
    </motion.div>
  );
}
