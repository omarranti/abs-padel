"use client";
import { useEffect } from "react";
import { useLocaleStore } from "@/stores/locale";

/** Syncs the <html> dir/lang with the locale store so RTL flips app-wide. */
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useLocaleStore((s) => s.locale);
  useEffect(() => {
    const el = document.documentElement;
    el.lang = locale;
    el.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  return <>{children}</>;
}
