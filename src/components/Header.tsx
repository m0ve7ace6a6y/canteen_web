"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { SITE_NAME } from "@/lib/data";
import { LANGS, type Key, type Lang } from "@/lib/i18n";
import { actions, useStore, useT } from "@/lib/store";

const NAV: { href: string; label: Key }[] = [
  { href: "/canteens", label: "nav.canteens" },
  { href: "/dishes", label: "nav.dishes" },
];

function LangSelect({ className = "" }: { className?: string }) {
  const { lang } = useStore();
  const t = useT();
  return (
    <label className={`relative ${className}`}>
      <span className="sr-only">{t("nav.language")}</span>
      <select
        value={lang}
        onChange={(e) => actions.setLang(e.target.value as Lang)}
        className="h-9 appearance-none rounded-full bg-stone-100 pl-8 pr-3 text-sm font-medium text-stone-700 outline-none hover:bg-stone-200"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.label}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm">🌐</span>
    </label>
  );
}

function FavLink({ count, label, className = "" }: { count: number; label: string; className?: string }) {
  return (
    <Link href="/favorites" aria-label={label} title={label} className={`relative grid h-9 w-9 place-items-center rounded-full hover:bg-stone-100 ${className}`}>
      <span className="text-lg text-rose-500">♥</span>
      {count > 0 && (
        <span className="absolute -right-0.5 -top-0.5 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">{count}</span>
      )}
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const { user, favorites } = useStore();
  const t = useT();
  const [open, setOpen] = useState(false);
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-6 px-4">
        <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-stone-900">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-lg text-white shadow-sm">
            🍴
          </span>
          <span className="text-lg">{SITE_NAME}</span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${isActive(n.href) ? "bg-orange-50 text-orange-700" : "text-stone-600 hover:bg-stone-100"}`}
            >
              {t(n.label)}
            </Link>
          ))}
        </nav>
        <div className="ml-auto hidden items-center gap-2 md:flex">
          <LangSelect />
          <FavLink count={favorites.length} label={t("nav.favorites")} />
          {user ? (
            <>
              <Link href="/me" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3 text-sm hover:bg-stone-100">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-orange-100 text-xs font-bold text-orange-700">
                  {user.name.charAt(0).toUpperCase()}
                </span>
                <span className="font-medium text-stone-700">{user.name}</span>
              </Link>
              <button onClick={actions.logout} className="text-sm text-stone-500 hover:text-stone-800">
                {t("nav.logout")}
              </button>
            </>
          ) : (
            <Link href="/login" className="rounded-full bg-stone-900 px-4 py-2 text-sm font-semibold text-white hover:bg-stone-700">
              {t("nav.login")}
            </Link>
          )}
        </div>
        <LangSelect className="ml-auto md:hidden" />
        <FavLink count={favorites.length} label={t("nav.favorites")} className="md:hidden" />
        <button
          className="grid h-10 w-10 place-items-center rounded-lg hover:bg-stone-100 md:hidden"
          aria-label={t("nav.menu")}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6 stroke-stone-700" fill="none" strokeWidth={2}>
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>
      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-3 md:hidden">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={`block rounded-lg px-3 py-2 font-medium ${isActive(n.href) ? "bg-orange-50 text-orange-700" : "text-stone-700"}`}
            >
              {t(n.label)}
            </Link>
          ))}
          <div className="mt-2 border-t border-stone-100 pt-2">
            {user ? (
              <>
                <Link href="/me" onClick={() => setOpen(false)} className="block rounded-lg px-3 py-2 font-medium text-stone-700">
                  {t("nav.myReviews")} ({user.name})
                </Link>
                <button onClick={() => { actions.logout(); setOpen(false); }} className="block w-full rounded-lg px-3 py-2 text-left text-stone-500">
                  {t("nav.logout")}
                </button>
              </>
            ) : (
              <Link href="/login" onClick={() => setOpen(false)} className="block rounded-lg bg-stone-900 px-3 py-2 text-center font-semibold text-white">
                {t("nav.login")}
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
