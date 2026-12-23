import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Link from "next/link";
export const metadata = { title: "যোগাযোগ | ShadShuddhi" };
export default function Page() { return <><Navbar/><main id="main-content" className="mx-auto min-h-[55vh] max-w-3xl px-6 py-16"><p className="text-sm font-semibold text-[#42632C]">PRE-LAUNCH · DRAFT</p><h1 className="mt-4 text-4xl font-bold">যোগাযোগ</h1><p className="mt-6 text-lg leading-relaxed">আমাদের যোগাযোগের তথ্য চূড়ান্ত হলে এখানে প্রকাশ করা হবে। বর্তমানে অর্ডার গ্রহণ করা হচ্ছে না।</p><Link href="/" className="mt-8 inline-block underline">হোমপেজে ফিরুন</Link></main><Footer/></>; }
