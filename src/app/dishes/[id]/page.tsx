import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DishDetail } from "@/components/DishDetail";
import { dishes, getDish } from "@/lib/data";

export function generateStaticParams() {
  return dishes.map((d) => ({ id: d.id }));
}

export async function generateMetadata({ params }: PageProps<"/dishes/[id]">): Promise<Metadata> {
  const { id } = await params;
  const d = getDish(id);
  return { title: d?.name ?? "Dish", description: d?.description };
}

export default async function DishPage({ params }: PageProps<"/dishes/[id]">) {
  const { id } = await params;
  if (!getDish(id)) notFound();
  return <DishDetail id={id} />;
}
