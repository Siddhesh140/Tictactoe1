import { notFound } from "next/navigation";
import { PRODUCTS, productById } from "@/lib/data";
import { ProductPage } from "@/components/market/product";

export function generateStaticParams() { return PRODUCTS.map((p) => ({ id: p.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const p = productById((await params).id);
  return { title: p ? `${p.name} · BnS` : "BnS" };
}
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const p = productById((await params).id);
  if (!p) notFound();
  return <ProductPage p={p} />;
}
