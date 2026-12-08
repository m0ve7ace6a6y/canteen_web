import Link from "next/link";
import { T } from "@/components/T";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 text-center">
      <p className="text-6xl">🍽️</p>
      <h1 className="mt-4 text-2xl font-bold">
        <T k="notFound.title" />
      </h1>
      <p className="mt-2 text-stone-500">
        <T k="notFound.text" />
      </p>
      <Link href="/" className="mt-6 inline-block rounded-full bg-orange-500 px-5 py-2 font-semibold text-white">
        <T k="notFound.back" />
      </Link>
    </div>
  );
}
