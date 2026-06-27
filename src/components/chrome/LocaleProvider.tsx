"use client";
import { useEffect } from "react";
import { MotionConfig } from "motion/react";
import { useLocaleStore } from "@/stores/locale";

/** Syncs <html> dir/lang with the locale store, and makes motion respect
 * reduced-motion (animate for everyone else, snap to visible for reduce users). */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocaleStore((s) => s.locale);
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
