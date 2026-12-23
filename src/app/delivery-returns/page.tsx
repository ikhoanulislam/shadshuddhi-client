import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "Delivery & Returns | ShadShuddhi" };
export default function Page() { return <><Navbar/><main id="main-content" className="mx-auto min-h-[55vh] max-w-3xl px-6 py-16"><p className="text-sm font-semibold text-[#42632C]">PRE-LAUNCH · DRAFT</p><h1 className="mt-4 text-4xl font-bold">Delivery & Returns</h1><p className="mt-6 text-lg leading-relaxed">ডেলিভারি চার্জ, সময়, পেমেন্ট এবং রিটার্নের নিয়ম এখনো নির্ধারিত হয়নি। চূড়ান্ত নীতিমালা অর্ডার গ্রহণের আগে প্রকাশ করা হবে।</p><Link href="/" className="mt-8 inline-block underline">হোমপেজে ফিরুন</Link></main><Footer/></>; }
