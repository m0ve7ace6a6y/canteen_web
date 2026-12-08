"use client";

import { useState } from "react";
import { useT } from "@/lib/store";

function StarIcon({ fill, className = "" }: { fill: number; className?: string }) {
  // fill: 0..1 portion of the star that is filled
  const id = `g${Math.round(fill * 100)}`;
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id}>
          <stop offset={`${fill * 100}%`} stopColor="currentColor" />
          <stop offset={`${fill * 100}%`} stopColor="#e5e7eb" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M10 1.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L10 14.8l-5.2 2.7 1-5.8L1.6 7.6l5.8-.8L10 1.5z"
      />
    </svg>
  );
}

export function Stars({ value, size = "sm" }: { value: number; size?: "xs" | "sm" | "lg" }) {
  const cls = size === "lg" ? "h-6 w-6" : size === "sm" ? "h-4 w-4" : "h-3.5 w-3.5";
  return (
    <span className="inline-flex text-amber-400" aria-label={`${value.toFixed(1)} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} fill={Math.max(0, Math.min(1, value - i))} className={cls} />
      ))}
    </span>
  );
}


export function StarInput({ value, onChange }: { value: number; onChange: (v: number) => void }) {
  const t = useT();
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div className="flex items-center gap-3">
      <div className="flex text-amber-400" role="radiogroup" aria-label="Your rating" onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={value === n}
            aria-label={`${n} star${n > 1 ? "s" : ""}`}
            onMouseEnter={() => setHover(n)}
            onClick={() => onChange(n)}
            className="p-0.5 transition-transform hover:scale-110 focus-visible:outline-2 focus-visible:outline-orange-500 rounded"
          >
            <StarIcon fill={n <= shown ? 1 : 0} className="h-8 w-8" />
          </button>
        ))}
      </div>
      <span className="text-sm font-medium text-stone-600 w-24">{shown ? t(`star.${shown}` as "star.1") : ""}</span>
    </div>
  );
}
