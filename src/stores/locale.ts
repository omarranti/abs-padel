"use client";
import { create } from "zustand";
import { translate, type Locale, type MessageKey } from "@/lib/i18n/messages";

interface LocaleState {
  locale: Locale;
  setLocale: (l: Locale) => void;
  toggle: () => void;
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  locale: "en",
  setLocale: (locale) => set({ locale }),
  toggle: () => set({ locale: get().locale === "en" ? "ar" : "en" }),
}));

/** Translation hook bound to the current locale. */
export function useT() {
  const locale = useLocaleStore((s) => s.locale);
  return {
    locale,
    dir: locale === "ar" ? ("rtl" as const) : ("ltr" as const),
    t: (key: MessageKey) => translate(locale, key),
  };
}
