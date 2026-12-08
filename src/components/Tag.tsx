"use client";

import { tagLabels } from "@/lib/data";
import { useT } from "@/lib/store";
import type { DishTag } from "@/lib/types";

export function Tag({ tag }: { tag: DishTag }) {
  const t = useT();
  return (
    <span className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ring-1 ring-inset ${tagLabels[tag].className}`}>
      {t(`tag.${tag}`)}
    </span>
  );
}
