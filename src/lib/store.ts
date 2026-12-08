"use client";

// Browser-only store for the no-backend phase. Everything a visitor does
// (login, reviews, favourites, votes, reports) is saved in localStorage.
// When Supabase is added later, swap these actions for API calls.

import { useCallback, useMemo, useSyncExternalStore } from "react";
import { promotions } from "@/data/promotions";
import { seedReviews } from "@/data/seedReviews";
import { ratingStats, type RatingStats } from "./data";
import { DATE_LOCALES, translate, type Key, type Lang } from "./i18n";
import type { I18nText, Promotion, Review, User } from "./types";

type State = {
  user: User | null;
  reviews: Review[]; // reviews written on this device
  favorites: string[]; // dish ids
  helpful: string[]; // review ids this user marked helpful
  reported: string[]; // review ids this user reported (hidden for them)
  lang: Lang;
};

const KEY = "makan-xmum:v2";
const EMPTY: State = { user: null, reviews: [], favorites: [], helpful: [], reported: [], lang: "en" };

let state: State | null = null;
const listeners = new Set<() => void>();

function load(): State {
  if (state) return state;
  try {
    const raw = window.localStorage.getItem(KEY);
    if (raw) {
      state = { ...EMPTY, ...(JSON.parse(raw) as Partial<State>) };
    } else {
      // First visit: follow the browser language when we support it.
      const nav = (navigator.language || "en").slice(0, 2).toLowerCase();
      const lang = (["zh", "ms", "ru"].includes(nav) ? nav : "en") as Lang;
      state = { ...EMPTY, lang };
    }
  } catch {
    state = EMPTY;
  }
  return state;
}

function set(updater: (s: State) => State) {
  state = updater(load());
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage full or blocked: keep in memory */
  }
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      state = null;
      listener();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useStore(): State {
  return useSyncExternalStore(subscribe, load, () => EMPTY);
}

// ---------- language ----------

export function useLang(): Lang {
  return useStore().lang;
}

/** Translate a UI string: t("nav.home"), t("browse.count", { n: 3 }). */
export function useT() {
  const lang = useLang();
  return useCallback((key: Key, vars?: Record<string, string | number>) => translate(lang, key, vars), [lang]);
}

/** Pick a translated name from the data, falling back to the default text. */
export function localized(lang: Lang, fallback: string, i18n?: I18nText) {
  return i18n?.[lang] ?? fallback;
}

export function formatDateIn(lang: Lang, iso: string) {
  return new Date(iso).toLocaleDateString(DATE_LOCALES[lang], {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Kuala_Lumpur",
  });
}

// ---------- validation ----------

// XMUM email login is planned for the final version (needs IT office approval).
export const ALLOWED_DOMAIN = "xmu.edu.my";

const BLOCKED_WORDS = ["fuck", "shit", "bitch", "bodoh", "babi", "sial", "puki", "cibai"];

export function findBlockedWord(text: string) {
  const lower = text.toLowerCase();
  return BLOCKED_WORDS.find((w) => new RegExp(`\\b${w}`, "i").test(lower));
}

export const MIN_COMMENT = 10;
export const MAX_COMMENT = 500;

// ---------- actions ----------

export const actions = {
  setLang(lang: Lang) {
    set((s) => ({ ...s, lang }));
  },
  login(name: string, role: User["role"]) {
    const id = `user-${name.trim().toLowerCase().replace(/[^\p{L}\p{N}]+/gu, "-")}`;
    set((s) => ({ ...s, user: { id, name: name.trim(), role } }));
  },
  logout() {
    set((s) => ({ ...s, user: null }));
  },
  saveReview(dishId: string, rating: number, comment: string) {
    set((s) => {
      if (!s.user) return s;
      const now = new Date().toISOString();
      const existing = s.reviews.find((r) => r.dishId === dishId && r.authorId === s.user!.id);
      if (existing) {
        return {
          ...s,
          reviews: s.reviews.map((r) =>
            r.id === existing.id ? { ...r, rating, comment: comment.trim(), updatedAt: now } : r,
          ),
        };
      }
      const review: Review = {
        id: `local-${Date.now().toString(36)}`,
        dishId,
        authorId: s.user.id,
        authorName: s.user.name,
        role: s.user.role,
        rating,
        comment: comment.trim(),
        createdAt: now,
        helpful: 0,
      };
      return { ...s, reviews: [review, ...s.reviews] };
    });
  },
  deleteReview(id: string) {
    set((s) => ({ ...s, reviews: s.reviews.filter((r) => r.id !== id) }));
  },
  toggleFavorite(dishId: string) {
    set((s) => ({
      ...s,
      favorites: s.favorites.includes(dishId)
        ? s.favorites.filter((id) => id !== dishId)
        : [...s.favorites, dishId],
    }));
  },
  toggleHelpful(reviewId: string) {
    set((s) => ({
      ...s,
      helpful: s.helpful.includes(reviewId)
        ? s.helpful.filter((id) => id !== reviewId)
        : [...s.helpful, reviewId],
    }));
  },
  report(reviewId: string) {
    set((s) => (s.reported.includes(reviewId) ? s : { ...s, reported: [...s.reported, reviewId] }));
  },
};

// ---------- derived data ----------

/** Seed reviews + this device's reviews, without the ones the user reported. */
export function useAllReviews(): Review[] {
  const s = useStore();
  return useMemo(() => {
    const hidden = new Set(s.reported);
    const helpful = new Set(s.helpful);
    return [...s.reviews, ...seedReviews]
      .filter((r) => !hidden.has(r.id))
      .map((r) => (helpful.has(r.id) ? { ...r, helpful: r.helpful + 1 } : r));
  }, [s.reviews, s.reported, s.helpful]);
}

export function useRatings(): Map<string, RatingStats> {
  const reviews = useAllReviews();
  return useMemo(() => {
    const byDish = new Map<string, Review[]>();
    for (const r of reviews) {
      const list = byDish.get(r.dishId) ?? [];
      list.push(r);
      byDish.set(r.dishId, list);
    }
    const out = new Map<string, RatingStats>();
    for (const [id, list] of byDish) out.set(id, ratingStats(list));
    return out;
  }, [reviews]);
}

export const NO_RATING: RatingStats = ratingStats([]);

// ---------- clock ----------

function subscribeClock(cb: () => void) {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
}
const minuteNow = () => Math.floor(Date.now() / 60_000);

/** Current time rounded to the minute, or null during server render. */
export function useNow(): Date | null {
  const m = useSyncExternalStore(subscribeClock, minuteNow, () => null);
  return useMemo(() => (m === null ? null : new Date(m * 60_000)), [m]);
}

// ---------- offers ----------

const ymd = (d: Date) =>
  new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kuala_Lumpur" }).format(d); // YYYY-MM-DD

/** Offers valid today (Malaysia time). Empty during server render. */
export function useActivePromotions(): Promotion[] {
  const now = useNow();
  return useMemo(() => {
    if (!now) return [];
    const today = ymd(now);
    const day = new Date(today + "T00:00:00Z").getUTCDay();
    return promotions.filter(
      (p) => p.validFrom <= today && today <= p.validTo && (!p.days || p.days.includes(day)),
    );
  }, [now]);
}
