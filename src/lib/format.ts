import type { Locale } from "@/lib/i18n/messages";

export type Fils = number; // integer minor units of AED (1 AED = 100 fils)

const TZ = "Asia/Dubai";

/** Format integer fils as AED currency, locale-aware (Arabic-Indic numerals in ar). */
export function formatAED(fils: Fils, locale: Locale = "en"): string {
  const aed = fils / 100;
  return new Intl.NumberFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: aed % 1 === 0 ? 0 : 2,
  }).format(aed);
}

export function formatGulfTime(iso: string, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  }).format(new Date(iso));
}

export function formatGulfDate(iso: string, locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-AE" : "en-AE", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: TZ,
  }).format(new Date(iso));
}

/** Cancellation refund tier by time-to-start (>24h full, 2-24h 50%, <2h none). */
export function refundTier(startISO: string): { label: string; pct: number } {
  const hrs = (new Date(startISO).getTime() - Date.now()) / 3600000;
  if (hrs >= 24) return { label: "Full refund", pct: 100 };
  if (hrs >= 2) return { label: "50% refund", pct: 50 };
  return { label: "No refund", pct: 0 };
}

/** "in 2h", "3d ago" style relative label. */
export function relativeTime(iso: string, locale: Locale = "en"): string {
  const diffMs = new Date(iso).getTime() - Date.now();
  const abs = Math.abs(diffMs);
  const rtf = new Intl.RelativeTimeFormat(locale === "ar" ? "ar" : "en", { numeric: "auto" });
  const mins = Math.round(diffMs / 60000);
  const hours = Math.round(diffMs / 3600000);
  const days = Math.round(diffMs / 86400000);
  if (abs < 3600000) return rtf.format(mins, "minute");
  if (abs < 86400000) return rtf.format(hours, "hour");
  return rtf.format(days, "day");
}
