"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_NAME } from "@/lib/data";
import { LANGS, type Key, type Lang } from "@/lib/i18n";
import { actions, useStore, useT } from "@/lib/store";

const NAV: { href: string; label: Key }[] = [
  { href: "/canteens", label: "nav.canteens" },
  { href: "/dishes", label: "nav.dishes" },
];

function useIsActive() {
  const pathname = usePathname();
  return (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
}

function LangSelect() {
  const { lang } = useStore();
  const t = useT();
  return (
    <label className="relative">
      <span className="sr-only">{t("nav.language")}</span>
      <select
        value={lang}
        onChange={(e) => actions.setLang(e.target.value as Lang)}
        className="h-10 appearance-none rounded-full bg-stone-100 pl-8 pr-3 text-sm font-medium text-stone-700 outline-none hover:bg-stone-200"
      >
        {LANGS.map((l) => (
          <option key={l.code} value={l.code}>
            {l.short}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-sm">🌐</span>
    </label>
  );
}

export function Header() {
  const { user, favorites } = useStore();
  const t = useT();
  const isActive = useIsActive();

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/70 bg-white/90 backdrop-blur [padding-top:env(safe-area-inset-top)]">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-4 md:h-16">
        <Link href="/" className="flex min-w-0 items-center gap-2 font-bold tracking-tight text-stone-900">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-lg text-white shadow-sm">
            🍴
          </span>
          <span className="truncate text-lg">{SITE_NAME}</span>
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
        <div className="ml-auto flex items-center gap-2">
          <LangSelect />
          <div className="hidden items-center gap-2 md:flex">
            <Link
              href="/favorites"
              aria-label={t("nav.favorites")}
              title={t("nav.favorites")}
              className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-stone-100"
            >
              <span className="text-lg text-rose-500">♥</span>
              {favorites.length > 0 && (
                <span className="absolute -right-0.5 -top-0.5 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">{favorites.length}</span>
              )}
            </Link>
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
        </div>
      </div>
    </header>
  );
}

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={d} />
    </svg>
  );
}

const TABS: { href: string; label: Key; icon: string }[] = [
  { href: "/", label: "nav.home", icon: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" },
  { href: "/canteens", label: "nav.canteens", icon: "M3 9l1.5-5h15L21 9M3 9h18M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0M5 12v9h14v-9M10 21v-5h4v5" },
  { href: "/dishes", label: "nav.dishesShort", icon: "M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM21 21l-4.3-4.3" },
  { href: "/favorites", label: "nav.saved", icon: "M12 20s-7-4.4-9-8.8C1.7 8 3.6 5 6.8 5c1.9 0 3.3 1 4.2 2.4h2C13.9 6 15.3 5 17.2 5c3.2 0 5.1 3 3.8 6.2C19 15.6 12 20 12 20z" },
  { href: "/me", label: "nav.me", icon: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0" },
];

/** Phone-only tab bar fixed to the bottom of the screen. */
export function BottomNav() {
  const t = useT();
  const { favorites } = useStore();
  const isActive = useIsActive();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-stone-200 bg-white/95 backdrop-blur [padding-bottom:env(safe-area-inset-bottom)] md:hidden">
      <ul className="grid grid-cols-5">
        {TABS.map((tab) => {
          const active = isActive(tab.href) || (tab.href === "/me" && isActive("/login"));
          return (
            <li key={tab.href}>
              <Link
                href={tab.href}
                aria-current={active ? "page" : undefined}
                className={`relative flex h-16 flex-col items-center justify-center gap-0.5 text-[11px] font-medium ${active ? "text-orange-600" : "text-stone-500"}`}
              >
                <Icon d={tab.icon} />
                <span className="max-w-full truncate px-1">{t(tab.label)}</span>
                {tab.href === "/favorites" && favorites.length > 0 && (
                  <span className="absolute right-[calc(50%-1.25rem)] top-2 rounded-full bg-rose-500 px-1.5 text-[10px] font-bold text-white">
                    {favorites.length}
                  </span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
