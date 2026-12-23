import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "Privacy Policy | ShadShuddhi" };
export default function Page() { return <><Navbar/><main id="main-content" className="mx-auto min-h-[55vh] max-w-3xl px-6 py-16"><p className="text-sm font-semibold text-[#42632C]">PRE-LAUNCH · DRAFT</p><h1 className="mt-4 text-4xl font-bold">Privacy Policy</h1><p className="mt-6 text-lg leading-relaxed">এই প্রি-লঞ্চ checkout কেবল পরীক্ষামূলক। বাস্তব ব্যক্তিগত তথ্য ব্যবহার করবেন না। অ্যাপ থেকে অর্ডার জমা দেওয়া হয় না। হোস্টিং লগ, তথ্য সংরক্ষণ ও অন্যান্য privacy ব্যবস্থা লঞ্চের আগে চূড়ান্ত করা হবে।</p><Link href="/" className="mt-8 inline-block underline">হোমপেজে ফিরুন</Link></main><Footer/></>; }
