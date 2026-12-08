"use client";

import type { Key } from "@/lib/i18n";
import { useT } from "@/lib/store";

/** Translated text for use inside Server Components. */
export function T({ k, vars }: { k: Key; vars?: Record<string, string | number> }) {
  return useT()(k, vars);
}
