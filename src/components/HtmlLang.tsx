"use client";

import { useEffect } from "react";
import { useLang } from "@/lib/store";

const HTML_LANG = { en: "en", zh: "zh-Hans", ms: "ms", ru: "ru" } as const;

/** Keeps <html lang> in step with the chosen language (screen readers, fonts). */
export function HtmlLang() {
  const lang = useLang();
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[lang];
  }, [lang]);
  return null;
}
