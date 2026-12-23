"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";

export default function MobileOrderBar() {
  const pathname = usePathname();

  if (pathname !== "/") return null;

  return (
    <div data-mobile-order-bar className="fixed inset-x-0 bottom-0 z-50 border-t border-neutral-200 bg-white/95 px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] shadow-[0_-4px_20px_rgba(0,0,0,0.05)] backdrop-blur-md md:hidden">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-black">
            Energy Snack
          </p>
          <p className="text-xs text-neutral-500">
            Coming Soon
          </p>
        </div>

        <Link
          href="/#order"
          className="flex items-center gap-2 rounded-lg bg-[#B7F56B] shrink-0 px-3 sm:px-5 py-3 text-sm font-bold text-black"
        >
          <ShoppingBag size={18} />
          অর্ডার প্রিভিউ
        </Link>
      </div>
    </div>
  );
}
