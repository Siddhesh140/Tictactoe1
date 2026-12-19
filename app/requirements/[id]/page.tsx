import { notFound } from "next/navigation";
import { REQUIREMENTS, reqById } from "@/lib/data";
import { RequirementDetail } from "@/components/sell/requirements";

export function generateStaticParams() { return REQUIREMENTS.map((r) => ({ id: r.id })); }
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const r = reqById((await params).id);
  if (!r) notFound();
  return <RequirementDetail r={r} />;
}
