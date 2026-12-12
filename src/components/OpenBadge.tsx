"use client";

import { stallsOf } from "@/lib/data";
import { canteenStatus, stallStatus } from "@/lib/hours";
import { useNow, useT } from "@/lib/store";
import type { Stall } from "@/lib/types";

const Placeholder = () => <span className="inline-block h-5 w-16 rounded-full bg-stone-100" />;

function Pill({ tone, children }: { tone: "open" | "soon" | "closed"; children: React.ReactNode }) {
  const style = {
    open: ["bg-emerald-100 text-emerald-800", "bg-emerald-500"],
    soon: ["bg-amber-100 text-amber-800", "bg-amber-500"],
    closed: ["bg-stone-100 text-stone-600", "bg-stone-400"],
  }[tone];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold ${style[0]}`}>
      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${style[1]}`} />
      {children}
    </span>
  );
}

/** Open / closing soon / closed badge for one stall. */
export function StallBadge({ stall, detailed = false }: { stall: Stall; detailed?: boolean }) {
  const now = useNow();
  const t = useT();
  if (!now) return <Placeholder />;
  const s = stallStatus(stall, now);
  if (s.open) {
    return (
      <Pill tone={s.closingSoon ? "soon" : "open"}>
        {s.closingSoon ? t("open.closingSoon") : t("open.now")}
        {detailed && <span className="font-normal">· {t("open.until", { t: s.closesAt })}</span>}
      </Pill>
    );
  }
  if (s.comingSoon) return <Pill tone="soon">{t("open.comingSoon")}</Pill>;
  return (
    <Pill tone="closed">
      {s.breakClosure ? t("open.breakClosed") : t("open.closed")}
      {detailed && s.opensAt && (
        <span className="font-normal">
          ·{" "}
          {s.opensDay === "today"
            ? t("open.opensToday", { t: s.opensAt })
            : s.opensDay === "tomorrow"
              ? t("open.opensTomorrow", { t: s.opensAt })
              : t("open.opensDay", { day: t(`day.${s.opensDayIndex}` as "day.0"), t: s.opensAt })}
        </span>
      )}
    </Pill>
  );
}

/** "3 of 5 stalls open" badge for a canteen. */
export function CanteenBadge({ canteenId }: { canteenId: string }) {
  const now = useNow();
  const t = useT();
  if (!now) return <Placeholder />;
  const { open, total } = canteenStatus(stallsOf(canteenId), now);
  if (open === 0) return <Pill tone="closed">{t("open.closed")}</Pill>;
  return <Pill tone="open">{total === 1 ? t("open.now") : t("open.stallsOpen", { n: open, m: total })}</Pill>;
}
