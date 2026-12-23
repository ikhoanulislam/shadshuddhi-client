import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = { title: "Checkout Preview | ShadShuddhi", description: "পরীক্ষামূলক অর্ডার প্রক্রিয়া।", robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) { return children; }
