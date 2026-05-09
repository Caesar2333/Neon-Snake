"use client";

import { useCallback, useEffect } from "react";
import { create } from "zustand";
import { translations, type Locale } from "./translations";

type I18nStore = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  hydrateLocale: () => void;
};

export const useI18nStore = create<I18nStore>((set) => ({
  locale: "en",
  setLocale: (locale) => {
    set({ locale });
    try {
      localStorage.setItem("snake-locale", locale);
    } catch {}
  },
  hydrateLocale: () => {
    if (typeof window !== "undefined") {
      try {
        const saved = localStorage.getItem("snake-locale") as Locale | null;
        if (saved && (saved === "en" || saved === "zh")) {
          set({ locale: saved });
        }
      } catch {}
    }
  },
}));

type TranslationParams = Record<string, string | number>;

function resolvePath(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, key) => {
    if (acc && typeof acc === "object" && key in acc) {
      return (acc as Record<string, unknown>)[key];
    }
    return undefined;
  }, obj);
}

function interpolate(template: string, params: TranslationParams): string {
  return template.replace(/\{\{(\w+)\}\}/g, (_, key) =>
    params[key] !== undefined ? String(params[key]) : `{{${key}}}`,
  );
}

export function useTranslation() {
  const locale = useI18nStore((s) => s.locale);

  const t = useCallback(
    (path: string, params?: TranslationParams): string => {
      const value = resolvePath(translations[locale], path);
      if (typeof value !== "string") {
        return path;
      }
      return params ? interpolate(value, params) : value;
    },
    [locale],
  );

  return { t, locale };
}

export function useLocaleHydration() {
  const hydrateLocale = useI18nStore((s) => s.hydrateLocale);
  useEffect(() => {
    hydrateLocale();
  }, [hydrateLocale]);
}
