import type { Metadata } from "next";
import OrderView from "./OrderView";

export const metadata: Metadata = { title: "Your swap", robots: { index: false, follow: false } };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <OrderView id={id} />;
}
