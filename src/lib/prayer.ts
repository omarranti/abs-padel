import type { Locale } from "@/lib/i18n/messages";

/**
 * Prayer-time + Hijri awareness — a UAE-native scheduling touch no competitor has.
 * Times are representative Dubai times (static for the prototype; production would
 * pull a daily prayer-time API per the venue's coordinates).
 */
export interface Prayer {
  key: string;
  name: string;
  nameAr: string;
  time: string; // "HH:MM" Dubai local
}

export const prayers: Prayer[] = [
  { key: "fajr", name: "Fajr", nameAr: "الفجر", time: "04:38" },
  { key: "dhuhr", name: "Dhuhr", nameAr: "الظهر", time: "12:22" },
  { key: "asr", name: "Asr", nameAr: "العصر", time: "15:42" },
  { key: "maghrib", name: "Maghrib", nameAr: "المغرب", time: "19:04" },
  { key: "isha", name: "Isha", nameAr: "العشاء", time: "20:34" },
];

const prayerHour = (p: Prayer) => parseInt(p.time.split(":")[0], 10);

/** Hour (0-23) of an ISO timestamp in Asia/Dubai. */
export function dubaiHour(iso: string): number {
  const s = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", hour12: false, timeZone: "Asia/Dubai" }).format(new Date(iso));
  return parseInt(s, 10) % 24;
}

/** The prayer (if any) that falls within the hour starting at `hour`. */
export function prayerInHour(hour: number): Prayer | undefined {
  return prayers.find((p) => prayerHour(p) === hour);
}

/** Next upcoming prayer in Dubai today (falls back to Fajr). */
export function nextPrayer(): Prayer {
  const now = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Dubai" }).format(new Date());
  const [h, m] = now.split(":").map(Number);
  const mins = h * 60 + m;
  return prayers.find((p) => { const [ph, pm] = p.time.split(":").map(Number); return ph * 60 + pm > mins; }) ?? prayers[0];
}

/** Hijri (Islamic) date string. */
export function hijriDate(locale: Locale = "en"): string {
  return new Intl.DateTimeFormat(locale === "ar" ? "ar-SA-u-ca-islamic-umalqura" : "en-US-u-ca-islamic-umalqura", {
    day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Dubai",
  }).format(new Date());
}

export function prayerName(p: Prayer, locale: Locale) {
  return locale === "ar" ? p.nameAr : p.name;
}
