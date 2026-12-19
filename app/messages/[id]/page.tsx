import { Inbox } from "@/components/messages/messages";
export const metadata = { title: "Messages · BnS" };
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <Inbox activeId={(await params).id} />;
}
