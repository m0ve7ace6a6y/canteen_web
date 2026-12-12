import type { Interval, Stall, WeeklyHours } from "./types";

/** Current day, minutes since midnight and date (YYYY-MM-DD) in Malaysia time, whatever the device's time zone. */
export function malaysiaNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    weekday: "short",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return {
    day,
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
    ymd: `${get("year")}-${get("month")}-${get("day")}`,
  };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

/** "21:00" → "9:00 PM", "24:00" → "12:00 AM", "26:00" → "2:00 AM". */
export function formatTime(hhmm: string) {
  const [h0, m] = hhmm.split(":").map(Number);
  const h = h0 % 24;
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export const formatInterval = (i: Interval) => `${formatTime(i.open)} – ${formatTime(i.close)}`;
export const formatDay = (ivs: Interval[]) => ivs.map(formatInterval).join(", ");

const addDays = (ymd: string, n: number) => {
  const t = new Date(ymd + "T00:00:00Z");
  t.setUTCDate(t.getUTCDate() + n);
  return t.toISOString().slice(0, 10);
};

export const inBreakClosure = (stall: Stall, ymd: string) =>
  stall.closures?.some((c) => c.from <= ymd && ymd <= c.to) ?? false;

export type OpenStatus =
  | { open: true; closesAt: string; closingSoon: boolean }
  | {
      open: false;
      comingSoon?: boolean;
      breakClosure?: boolean;
      opensAt?: string;
      opensDay?: "today" | "tomorrow" | "later";
      opensDayIndex?: number;
    };

/** Is this stall open right now, and if not, when does it open next? Handles off days, split hours, past-midnight closing and break closures. */
export function stallStatus(stall: Stall, date: Date): OpenStatus {
  if (stall.comingSoon) return { open: false, comingSoon: true };
  const { day, minutes, ymd } = malaysiaNow(date);
  const yesterday = (day + 6) % 7;

  const candidates: { iv: Interval; start: number; ymd: string }[] = [];
  // Yesterday's intervals that run past midnight.
  for (const iv of stall.hours[yesterday]) candidates.push({ iv, start: -1440, ymd: addDays(ymd, -1) });
  for (const iv of stall.hours[day]) candidates.push({ iv, start: 0, ymd });
  for (const c of candidates) {
    if (inBreakClosure(stall, c.ymd)) continue;
    const open = c.start + toMinutes(c.iv.open);
    const close = c.start + toMinutes(c.iv.close);
    if (minutes >= open && minutes < close) {
      return { open: true, closesAt: formatTime(c.iv.close), closingSoon: close - minutes <= 30 };
    }
  }

  const breakClosure = inBreakClosure(stall, ymd);
  for (let i = 0; i <= 45; i++) {
    const d = (day + i) % 7;
    const dayYmd = addDays(ymd, i);
    if (inBreakClosure(stall, dayYmd)) continue;
    const next = stall.hours[d].find((iv) => i > 0 || toMinutes(iv.open) > minutes);
    if (next) {
      return {
        open: false,
        breakClosure,
        opensAt: formatTime(next.open),
        opensDay: i === 0 ? "today" : i === 1 ? "tomorrow" : "later",
        opensDayIndex: d,
      };
    }
  }
  return { open: false, breakClosure };
}

/** How many of a canteen's stalls are open now (coming-soon lots are not counted). */
export function canteenStatus(list: Stall[], date: Date) {
  const active = list.filter((s) => !s.comingSoon);
  const open = active.filter((s) => stallStatus(s, date).open).length;
  return { open, total: active.length };
}

/** Group days with the same hours: [{ days: [1,2,3,4,5], hours: "9:00 AM – 9:00 PM" }, …], Monday first. */
export function weekSummary(hours: WeeklyHours) {
  const order = [1, 2, 3, 4, 5, 6, 0];
  const groups: { days: number[]; text: string }[] = [];
  for (const d of order) {
    const text = hours[d].length ? formatDay(hours[d]) : "";
    const last = groups.at(-1);
    if (last && last.text === text) last.days.push(d);
    else groups.push({ days: [d], text });
  }
  return groups;
}
