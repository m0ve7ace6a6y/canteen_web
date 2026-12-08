"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { ratingStats } from "@/lib/data";
import {
  MAX_COMMENT,
  MIN_COMMENT,
  actions,
  findBlockedWord,
  formatDateIn,
  useAllReviews,
  useLang,
  useStore,
  useT,
} from "@/lib/store";
import type { Review } from "@/lib/types";
import { StarInput, Stars } from "./Stars";

type Sort = "helpful" | "newest" | "highest" | "lowest";

export function RatingSummary({ dishId }: { dishId: string }) {
  const t = useT();
  const reviews = useAllReviews();
  const stats = useMemo(() => ratingStats(reviews.filter((r) => r.dishId === dishId)), [reviews, dishId]);
  return (
    <div className="flex items-center gap-6 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-stone-200/70">
      <div className="text-center">
        <p className="text-5xl font-extrabold tracking-tight">{stats.count ? stats.average.toFixed(1) : "–"}</p>
        <Stars value={stats.average} />
        <p className="mt-1 text-xs text-stone-500">
          {t("review.count", { n: stats.count })}
        </p>
      </div>
      <div className="flex-1 space-y-1">
        {[5, 4, 3, 2, 1].map((n) => {
          const c = stats.distribution[n - 1];
          const pct = stats.count ? (c / stats.count) * 100 : 0;
          return (
            <div key={n} className="flex items-center gap-2 text-xs text-stone-600">
              <span className="w-3 text-right">{n}</span>
              <span className="text-amber-400">★</span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-100">
                <div className="h-full rounded-full bg-amber-400" style={{ width: `${pct}%` }} />
              </div>
              <span className="w-5 text-right">{c}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ReviewForm({ dishId, existing, onDone }: { dishId: string; existing?: Review; onDone: () => void }) {
  const [rating, setRating] = useState(existing?.rating ?? 0);
  const [comment, setComment] = useState(existing?.comment ?? "");
  const [ate, setAte] = useState(!!existing);
  const [error, setError] = useState("");
  const t = useT();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return setError(t("review.errRating"));
    if (comment.trim().length < MIN_COMMENT) return setError(t("review.errShort", { n: MIN_COMMENT }));
    const bad = findBlockedWord(comment);
    if (bad) return setError(t("review.errBlocked"));
    if (!ate) return setError(t("review.errAte"));
    actions.saveReview(dishId, rating, comment);
    onDone();
  };

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl bg-white p-5 shadow-sm ring-2 ring-orange-200">
      <h3 className="font-semibold">{existing ? t("review.editTitle") : t("review.rateTitle")}</h3>
      <StarInput value={rating} onChange={(v) => { setRating(v); setError(""); }} />
      <div>
        <textarea
          value={comment}
          onChange={(e) => { setComment(e.target.value.slice(0, MAX_COMMENT)); setError(""); }}
          rows={4}
          placeholder={t("review.placeholder")}
          className="w-full resize-y rounded-xl bg-stone-50 p-3 text-[15px] ring-1 ring-stone-200 outline-none focus:bg-white focus:ring-2 focus:ring-orange-400"
        />
        <p className="text-right text-xs text-stone-400">
          {comment.length}/{MAX_COMMENT}
        </p>
      </div>
      <label className="flex items-start gap-2 text-sm text-stone-700">
        <input type="checkbox" checked={ate} onChange={(e) => setAte(e.target.checked)} className="mt-0.5 accent-orange-500" />
        {t("review.ateCheck")}
      </label>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button className="rounded-full bg-orange-500 px-5 py-2 font-semibold text-white hover:bg-orange-600">
          {existing ? t("review.saveChanges") : t("review.post")}
        </button>
        <button type="button" onClick={onDone} className="rounded-full px-4 py-2 text-stone-600 hover:bg-stone-100">
          {t("review.cancel")}
        </button>
      </div>
    </form>
  );
}

function ReviewCard({ review, mine }: { review: Review; mine: boolean }) {
  const { helpful, reported } = useStore();
  const t = useT();
  const lang = useLang();
  const voted = helpful.includes(review.id);
  const [confirmReport, setConfirmReport] = useState(false);
  return (
    <article className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-stone-200/70">
      <header className="flex items-start gap-3">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-orange-100 text-sm font-bold text-orange-700">
          {review.authorName.charAt(0).toUpperCase()}
        </span>
        <div className="min-w-0 flex-1">
          <p className="flex flex-wrap items-center gap-x-2 text-sm font-semibold">
            {review.authorName}
            {mine && <span className="rounded bg-orange-100 px-1.5 text-[10px] font-bold uppercase text-orange-700">{t("review.you")}</span>}
            <span className="inline-flex items-center gap-1 rounded bg-stone-100 px-1.5 text-[10px] font-semibold text-stone-600">
              {t(review.role === "staff" ? "role.staff" : "role.student")}
            </span>
          </p>
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <Stars value={review.rating} size="xs" />
            <span>
              {formatDateIn(lang, review.createdAt)}
              {review.updatedAt && ` · ${t("review.edited")}`}
            </span>
          </div>
        </div>
      </header>
      <p className="mt-3 whitespace-pre-line text-[15px] text-stone-700">{review.comment}</p>
      <footer className="mt-3 flex items-center gap-4 text-xs text-stone-500">
        {!mine && (
          <button
            onClick={() => actions.toggleHelpful(review.id)}
            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 ring-1 ${voted ? "bg-orange-50 text-orange-700 ring-orange-200" : "ring-stone-200 hover:bg-stone-50"}`}
          >
            👍 {t("review.helpful")}
            {review.helpful > 0 && ` · ${review.helpful}`}
          </button>
        )}
        {mine && review.helpful > 0 && <span>👍 {t("review.helpfulCount", { n: review.helpful })}</span>}
        {mine ? (
          <button onClick={() => actions.deleteReview(review.id)} className="ml-auto text-red-600 hover:underline">
            {t("review.delete")}
          </button>
        ) : reported.includes(review.id) ? null : confirmReport ? (
          <span className="ml-auto flex items-center gap-2">
            {t("review.reportQ")}
            <button onClick={() => actions.report(review.id)} className="font-semibold text-red-600 hover:underline">
              {t("review.reportYes")}
            </button>
            <button onClick={() => setConfirmReport(false)} className="hover:underline">
              {t("review.no")}
            </button>
          </span>
        ) : (
          <button onClick={() => setConfirmReport(true)} className="ml-auto hover:text-stone-800 hover:underline">
            {t("review.report")}
          </button>
        )}
      </footer>
    </article>
  );
}

export function ReviewSection({ dishId }: { dishId: string }) {
  const { user } = useStore();
  const t = useT();
  const all = useAllReviews();
  const [sort, setSort] = useState<Sort>("helpful");
  const [starFilter, setStarFilter] = useState(0);
  const [editing, setEditing] = useState(false);

  const reviews = all.filter((r) => r.dishId === dishId);
  const mine = user ? reviews.find((r) => r.authorId === user.id && r.id.startsWith("local-")) : undefined;
  const others = reviews
    .filter((r) => r !== mine)
    .filter((r) => !starFilter || r.rating === starFilter)
    .sort((a, b) => {
      switch (sort) {
        case "newest":
          return b.createdAt.localeCompare(a.createdAt);
        case "highest":
          return b.rating - a.rating || b.createdAt.localeCompare(a.createdAt);
        case "lowest":
          return a.rating - b.rating || b.createdAt.localeCompare(a.createdAt);
        default:
          return b.helpful - a.helpful || b.createdAt.localeCompare(a.createdAt);
      }
    });

  return (
    <section id="reviews" className="scroll-mt-24 space-y-4">
      <RatingSummary dishId={dishId} />

      {!user ? (
        <div className="flex flex-col items-start gap-3 rounded-2xl border-2 border-dashed border-orange-200 bg-orange-50/50 p-5 sm:flex-row sm:items-center">
          <p className="flex-1 text-sm text-stone-700">
            <b>{t("review.ateThis")}</b> {t("review.loginText")}
          </p>
          <Link href={`/login?next=/dishes/${dishId}%23reviews`} className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-700">
            {t("review.loginBtn")}
          </Link>
        </div>
      ) : editing ? (
        <ReviewForm dishId={dishId} existing={mine} onDone={() => setEditing(false)} />
      ) : mine ? (
        <div>
          <div className="mb-2 flex items-center justify-between">
            <h3 className="font-semibold">{t("review.your")}</h3>
            <button onClick={() => setEditing(true)} className="text-sm font-medium text-orange-600 hover:underline">
              {t("review.edit")}
            </button>
          </div>
          <ReviewCard review={mine} mine />
        </div>
      ) : (
        <button
          onClick={() => setEditing(true)}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-3 font-semibold text-white shadow-sm hover:bg-orange-600"
        >
          {t("review.write")}
        </button>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
        <h3 className="text-lg font-semibold">
          {mine ? t("review.others") : t("review.title")} <span className="text-stone-400">({others.length})</span>
        </h3>
        <div className="flex gap-2">
          <select
            value={starFilter}
            onChange={(e) => setStarFilter(Number(e.target.value))}
            className="h-9 rounded-lg bg-white px-2 text-sm ring-1 ring-stone-200"
            aria-label={t("review.allStars")}
          >
            <option value={0}>{t("review.allStars")}</option>
            {[5, 4, 3, 2, 1].map((n) => (
              <option key={n} value={n}>
                {t("review.nStars", { n })}
              </option>
            ))}
          </select>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-9 rounded-lg bg-white px-2 text-sm ring-1 ring-stone-200"
            aria-label={t("browse.sort")}
          >
            <option value="helpful">{t("review.sortHelpful")}</option>
            <option value="newest">{t("review.sortNewest")}</option>
            <option value="highest">{t("review.sortHighest")}</option>
            <option value="lowest">{t("review.sortLowest")}</option>
          </select>
        </div>
      </div>

      {others.length === 0 ? (
        <p className="rounded-2xl bg-white p-6 text-center text-sm text-stone-500 ring-1 ring-stone-200/70">
          {reviews.length === 0 ? t("review.none") : t("review.noneFilter")}
        </p>
      ) : (
        <div className="space-y-3">
          {others.map((r) => (
            <ReviewCard key={r.id} review={r} mine={false} />
          ))}
        </div>
      )}
    </section>
  );
}
