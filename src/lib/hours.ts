import type { Canteen, DayHours } from "./types";

export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

/** Current day and minutes-since-midnight in Malaysia time, whatever the device's time zone. */
export function malaysiaNow(date: Date) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kuala_Lumpur",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  return { day, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export function formatTime(hhmm: string) {
  const [h, m] = hhmm.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export function formatHours(h: DayHours) {
  return h ? `${formatTime(h.open)} – ${formatTime(h.close)}` : "Closed";
}

export type OpenStatus =
  | { open: true; closesAt: string; closingSoon: boolean }
  | { open: false; opensAt?: string; opensDay?: "today" | "tomorrow" | "later"; opensDayIndex?: number };

export function openStatus(canteen: Canteen, date: Date): OpenStatus {
  const { day, minutes } = malaysiaNow(date);
  const today = canteen.hours[day];
  if (today && minutes >= toMinutes(today.open) && minutes < toMinutes(today.close)) {
    return {
      open: true,
      closesAt: formatTime(today.close),
      closingSoon: toMinutes(today.close) - minutes <= 30,
    };
  }
  if (today && minutes < toMinutes(today.open)) {
    return { open: false, opensAt: formatTime(today.open), opensDay: "today", opensDayIndex: day };
  }
  for (let i = 1; i <= 7; i++) {
    const d = (day + i) % 7;
    const h = canteen.hours[d];
    if (h) return { open: false, opensAt: formatTime(h.open), opensDay: i === 1 ? "tomorrow" : "later", opensDayIndex: d };
  }
  return { open: false };
}
