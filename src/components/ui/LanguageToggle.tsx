"use client";

import { Languages } from "lucide-react";
import { useI18nStore } from "@/lib/i18n/useI18n";

export function LanguageToggle() {
  const locale = useI18nStore((s) => s.locale);
  const setLocale = useI18nStore((s) => s.setLocale);

  return (
    <button
      type="button"
      onClick={() => setLocale(locale === "en" ? "zh" : "en")}
      aria-label="Toggle language"
      className="flex h-7 items-center gap-1 rounded-md px-2 text-xs font-medium text-muted-foreground transition-[background-color,color,transform] duration-200 ease-out motion-reduce:transition-none motion-reduce:transform-none hover:bg-accent hover:text-accent-foreground active:scale-[0.96]"
    >
      <Languages className="h-3.5 w-3.5" />
      {locale === "en" ? "中文" : "EN"}
    </button>
  );
}
