import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "Terms & Conditions | ShadShuddhi" };
export default function Page() { return <><Navbar/><main id="main-content" className="mx-auto min-h-[55vh] max-w-3xl px-6 py-16"><p className="text-sm font-semibold text-[#42632C]">PRE-LAUNCH · DRAFT</p><h1 className="mt-4 text-4xl font-bold">Terms & Conditions</h1><p className="mt-6 text-lg leading-relaxed">এটি প্রি-লঞ্চ ওয়েবসাইট। প্যাকেজিং ধারণাচিত্র, মূল্য, ওজন ও পণ্যের তথ্য চূড়ান্ত নয়। এখানে কোনো ক্রয় সম্পন্ন হয় না। চূড়ান্ত শর্ত লঞ্চের আগে প্রকাশ করা হবে।</p><Link href="/" className="mt-8 inline-block underline">হোমপেজে ফিরুন</Link></main><Footer/></>; }
