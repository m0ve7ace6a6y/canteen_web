"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { actions, useT } from "@/lib/store";

export function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const t = useT();
  const [name, setName] = useState("");
  const [role, setRole] = useState<"student" | "staff">("student");
  const [error, setError] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2) return setError(t("login.errName"));
    actions.login(name, role);
    const next = params.get("next");
    router.push(next && next.startsWith("/") && !next.startsWith("//") ? next : "/");
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-2 gap-1 rounded-xl bg-stone-100 p-1">
        {(["student", "staff"] as const).map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`rounded-lg py-2 text-sm font-semibold ${role === r ? "bg-white shadow-sm" : "text-stone-500"}`}
          >
            {t(r === "staff" ? "role.staff" : "role.student")}
          </button>
        ))}
      </div>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">{t("login.name")}</span>
        <input
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder={t("login.namePh")}
          maxLength={40}
          className="h-11 w-full rounded-xl bg-stone-50 px-3 ring-1 ring-stone-200 outline-none focus:bg-white focus:ring-2 focus:ring-orange-400"
        />
      </label>
      {error && <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      <button className="h-11 w-full rounded-xl bg-orange-500 font-semibold text-white hover:bg-orange-600">{t("login.continue")}</button>
      <p className="rounded-lg bg-stone-50 p-3 text-xs text-stone-500">{t("login.demo")}</p>
    </form>
  );
}
