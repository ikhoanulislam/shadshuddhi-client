"use client";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { product, packagingOptions } from "@/data/product";
import { useCart, itemKey, packageCount, changeQuantity, removeItem } from "@/lib/cart";
export default function CartPage() {
  const items=useCart();
  const total=items.reduce((sum,x)=>sum+packageCount(x),0);
  return <><Navbar/><main id="main-content" className="mx-auto min-h-[60vh] max-w-6xl px-5 py-12">
    <p className="text-sm font-semibold text-[#42632C]">PRE-LAUNCH · DEMO</p><h1 className="mt-3 text-4xl font-bold">আপনার Shopping Bag</h1>
    {!items.length ? <div className="mt-8 rounded-xl border p-8">আপনার ব্যাগ খালি।</div> : <div className="mt-8 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
      <div className="space-y-4">{items.map(item=>{const key=itemKey(item);const option=packagingOptions.find(x=>x.id===item.packaging)!;const pack=product.packs.find(x=>x.id===item.pack)!;return <article key={key} className="rounded-2xl border border-neutral-200 p-4 sm:p-6">
      <div className="flex items-start gap-4"><div className="relative h-28 w-24 shrink-0 overflow-hidden rounded-xl bg-brand-cream"><Image src={product.images[option.imageIndex].src} alt={`${option.name} demo`} fill sizes="96px" className="object-contain"/></div><div className="min-w-0 flex-1"><h2 className="text-xl font-bold">Energy Snack</h2><p>{option.name} · {pack.name}</p><p className="text-sm">মোট {packageCount(item)} প্যাকেজ</p><button type="button" className="mt-2 underline" onClick={()=>removeItem(key)} aria-label={`Remove ${option.name} ${pack.name}`}>Remove</button></div></div>
      <div className="mt-4 flex items-center gap-3"><button type="button" aria-label={`Decrease ${option.name} ${pack.name}`} disabled={item.quantity<=1} onClick={()=>changeQuantity(key,item.quantity-1)} className="min-h-11 rounded-lg border px-4 disabled:opacity-40">−</button><output aria-live="polite">{item.quantity}</output><button type="button" aria-label={`Increase ${option.name} ${pack.name}`} disabled={item.quantity>=20} onClick={()=>changeQuantity(key,item.quantity+1)} className="min-h-11 rounded-lg border px-4 disabled:opacity-40">+</button></div></article>})}</div>
      <aside className="self-start rounded-2xl bg-brand-cream p-6"><h2 className="text-xl font-bold">Order summary</h2><p className="mt-4">Total packages: {total}</p><p>Price & delivery: Pending</p><Link href="/checkout?source=cart" className="mt-6 block rounded-full bg-black px-5 py-4 text-center font-bold text-white">Checkout Preview</Link><p className="mt-4 text-sm">কোনো বাস্তব অর্ডার গ্রহণ করা হচ্ছে না।</p></aside></div>}
    <Link href="/#shop" className="mt-8 inline-block underline">আরও পণ্য দেখুন</Link>
  </main><Footer/></>;
}
