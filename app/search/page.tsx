import { Suspense } from "react";
import { SearchPage } from "@/components/market/search";
export const metadata = { title: "Search · BnS" };
export default function Page() { return <Suspense><SearchPage /></Suspense>; }
