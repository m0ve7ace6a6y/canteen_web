import type { Metadata } from "next";
import { Suspense } from "react";
import { T } from "@/components/T";
import { LoginForm } from "./LoginForm";

export const metadata: Metadata = { title: "Log in" };

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/70 sm:p-8">
        <div className="mb-6 text-center">
          <span className="text-5xl">🍴</span>
          <h1 className="mt-2 text-2xl font-bold tracking-tight">
            <T k="login.title" />
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            <T k="login.subtitle" />
          </p>
        </div>
        <Suspense>
          <LoginForm />
        </Suspense>
      </div>
    </div>
  );
}
