import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Leaf } from "lucide-react";

export default function FinalCTA() {
  return (
    <section aria-labelledby="final-cta-title" className="bg-white px-5 py-10 md:py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start gap-6 rounded-2xl bg-[#B7F56B] px-6 py-9 text-[#141414] md:flex-row md:items-center md:justify-between md:px-12 md:py-12">
        <div className="max-w-2xl">
          <p className="mb-3 flex items-center gap-2 text-xs font-bold tracking-widest"><Leaf size={18} aria-hidden="true" /> SHADSHUDDHI · ENERGY SNACK</p>
          <h2 id="final-cta-title" className="text-3xl font-bold leading-tight md:text-5xl">আপনার দিনের ছোট্ট বিরতিতে স্বাদশুদ্ধি।</h2>
          <p className="mt-3 text-neutral-800">একটি Energy Snack, দুটি প্যাকেজিং। আপনার পছন্দের প্যাকেট বা কৌটা দেখে নিন।</p>
        </div>
        <div className="flex w-full shrink-0 flex-col gap-3 md:w-[36%]">
          <figure className="overflow-hidden rounded-xl bg-white"><Image src="/images/products/hero.webp" alt="প্যাকেট ও কৌটার ডেমো" width={900} height={600} className="h-auto w-full" sizes="(max-width: 768px) 90vw, 35vw"/><figcaption className="px-3 py-2 text-xs">প্যাকেজিং ধারণাচিত্র</figcaption></figure>
          <Link href="/#order" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#141414] px-6 py-3 font-semibold text-white transition-colors hover:bg-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">অর্ডার প্রিভিউ <ArrowUpRight size={18} aria-hidden="true" /></Link>
          <Link href="/#ingredients" className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#42632C] px-5 py-2 font-semibold text-[#141414] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-black">উপকরণ জানুন</Link>
        </div>
      </div>
    </section>
  );
}
