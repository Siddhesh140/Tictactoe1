import { notFound } from "next/navigation";
import { STORES } from "@/lib/data";
import { StorePage } from "@/components/market/store-page";

export function generateStaticParams() { return STORES.map((s) => ({ id: s.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = STORES.find((x) => x.id === id);
  return { title: s ? `${s.name} · BnS` : "BnS" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const s = STORES.find((x) => x.id === id);
  if (!s) notFound();
  return <StorePage s={s} />;
}
