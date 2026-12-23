import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = { title: "Shopping Bag | ShadShuddhi", description: "আপনার নির্বাচিত Energy Snack প্যাকেজ দেখুন।", robots: { index: false, follow: false } };
export default function Layout({ children }: { children: ReactNode }) { return children; }
