"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { addItem, type CartItem } from "@/lib/cart";
import {
  Leaf, Minus, Plus, ArrowRight,
  Truck, Package, ShoppingBag, ZoomIn, X, ChevronLeft, ChevronRight
} from "lucide-react";
import { product, packagingOptions } from "@/data/product";

export default function Product() {
  const router = useRouter();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const [packaging, setPackaging] = useState<"packet" | "jar">("packet");
  const [packId, setPackId] = useState("single");
  const [quantity, setQuantity] = useState(1);
  const [failed, setFailed] = useState<string[]>([]);

  const selectedPack =
    product.packs.find((pack) => pack.id === packId)
    ?? product.packs[0];

  const totalPouches = selectedPack.pouches * quantity;
  const image = product.images[active];

  const totalPrice = product.unitPrice === null
    ? null
    : product.unitPrice * totalPouches;

  return (
    <section id="shop" className="bg-brand-cream px-5 py-14 sm:px-6 md:py-20">
      <div className="mx-auto max-w-7xl">

        <div className="mb-12 text-center">
          <p className="text-xs tracking-[0.3em] text-brand-maroon">
            OUR FIRST CREATION
          </p>
          <h2 className="mt-5 text-4xl font-bold text-brand-green md:text-5xl">
            আপনার জন্য আমাদের প্রথম সৃষ্টি
          </h2>
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-2">

          <div>
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-[#DDE5D7] bg-[#F7F8F4]">

              {!failed.includes(image.src) ? (
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-contain"
                  onError={() =>
                    setFailed((previous) => [...previous, image.src])
                  }
                />
              ) : (
                <div className="flex h-[75%] w-[58%] flex-col items-center justify-center rounded-b-[35px] rounded-t-xl bg-gradient-to-br from-[#D8FFA8] to-[#B7F56B] p-5 text-center text-black shadow-2xl">
                  <Leaf size={45} className="text-black" />
                  <p className="font-display mt-5 text-xl">
                    ShadShuddhi
                  </p>
                  <p className="mt-2 text-black">
                    স্বাদে শুদ্ধতা
                  </p>
                  <h3 className="font-display mt-6 text-4xl font-bold">
                    Energy Snack
                  </h3>
                  <p className="mt-6 text-xs tracking-widest">
                    {image.label.toUpperCase()} CONCEPT
                  </p>
                </div>
              )}

              <span className="absolute left-3 top-3 rounded-full bg-black/80 px-3 py-1 text-xs text-white">{active + 1} / {product.images.length} · DEMO</span>
              <button type="button" aria-label="আগের ছবি" onClick={() => setActive(i => (i + product.images.length - 1) % product.images.length)} className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-black shadow"><ChevronLeft size={20}/></button>
              <button type="button" aria-label="পরের ছবি" onClick={() => setActive(i => (i + 1) % product.images.length)} className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-white p-3 text-black shadow"><ChevronRight size={20}/></button>
              {!failed.includes(image.src) && <button type="button" aria-label="ছবি বড় করে দেখুন" onClick={() => dialog.current?.showModal()} className="absolute bottom-4 right-4 rounded-full bg-white p-3 text-black shadow"><ZoomIn size={22}/></button>}
            </div>
            <dialog ref={dialog} aria-label="Product image preview" className="fixed inset-0 m-auto w-[92vw] max-w-4xl rounded-2xl bg-white p-4 backdrop:bg-black/75">
              <button autoFocus type="button" aria-label="Close preview" onClick={() => dialog.current?.close()} className="ml-auto flex rounded-full p-3 text-black"><X size={24}/></button>
              <div className="relative h-[70vh] w-full"><Image src={image.src} alt={image.alt} fill sizes="90vw" className="object-contain"/></div>
              <p className="text-center text-sm text-neutral-600">{image.label} — ডেমো</p>
            </dialog>

            <p aria-live="polite" className="mt-3 text-sm font-semibold text-[#42632C]">{image.label} · ডেমো</p>
            <p className="mt-1 text-xs text-neutral-600">প্যাকেট ও কৌটার ডেমো — চূড়ান্ত পণ্য নয়। লেবেলের দাবি ও নিবন্ধন চিহ্ন যাচাই করা হয়নি।</p>
            <div className="mt-4 grid grid-cols-4 gap-2 sm:gap-3">
              {product.images.map((item, index) => (
                <button
                  key={item.src}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                  className={`min-w-0 rounded-xl border p-1.5 text-xs sm:p-2 sm:text-sm transition ${
                    active === index
                      ? "border-brand-green bg-brand-green text-white"
                      : "border-brand-green/15 bg-white text-brand-green"
                  }`}>
                  <div className="relative mb-2 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-lg bg-brand-cream/20">
  {!failed.includes(item.src) ? (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      sizes="150px"
      className="object-contain"
      onError={() =>
        setFailed(previous =>
          previous.includes(item.src)
            ? previous
            : [...previous, item.src]
        )
      }
    />
  ) : (
    <Package size={26} />
  )}
</div>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-brand-maroon">
              ShadShuddhi Signature Product
            </p>

            <h2 className="font-display mt-3 text-5xl font-bold text-brand-green md:text-6xl">
              Energy Snack
            </h2>

            <p className="mt-6 text-xl leading-relaxed text-brand-green/75">
              {product.description}{" "}
              প্রতিদিনের ব্যস্ততায় ছোট্ট একটি বিরতি।
            </p>

            <p className="mt-4 text-lg font-bold text-brand-green">{product.unitPrice === null ? "মূল্য শীঘ্রই প্রকাশিত হবে" : `৳${product.unitPrice} / package`}</p>
            <fieldset className="mt-5 min-w-0">
              <legend className="font-bold">১. প্যাকেজিং নির্বাচন করুন</legend>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {packagingOptions.map(option => <button key={option.id} type="button" aria-pressed={packaging === option.id} onClick={() => {setPackaging(option.id);setActive(option.imageIndex);}} className={`flex min-h-12 min-w-0 items-center gap-2 rounded-xl border-2 p-2 text-left text-sm font-semibold ${packaging === option.id ? "border-[#42632C] bg-[#EFF9E5]" : "border-neutral-200 bg-white"}`}><span className="relative h-12 w-12 shrink-0"><Image src={product.images[option.imageIndex].src} alt="" fill sizes="48px" className="object-contain"/></span><span>{option.name}</span></button>)}
              </div>
            </fieldset>
            <fieldset className="mt-5 min-w-0">
              <legend className="font-bold">২. বান্ডেল নির্বাচন করুন</legend>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {product.packs.map(pack => <button key={pack.id} type="button" aria-pressed={packId === pack.id} onClick={() => setPackId(pack.id)} className={`min-w-0 rounded-xl border p-2 text-center text-sm ${packId === pack.id ? "border-[#42632C] bg-[#EFF9E5]" : "border-neutral-200 bg-white"}`}><strong className="block">{pack.name}</strong><span>{pack.pouches} {packaging === "jar" ? "কৌটা" : "প্যাকেট"}</span></button>)}
              </div>
            </fieldset>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-bold">৩. বান্ডেলের সংখ্যা</h3>
              <div className="inline-flex items-center rounded-full border border-neutral-200 bg-white">
                <button type="button" aria-label="বান্ডেলের সংখ্যা কমান" disabled={quantity <= 1} onClick={() => setQuantity(q => Math.max(1,q-1))} className="p-3 disabled:opacity-30"><Minus size={18}/></button>
                <span aria-live="polite" className="min-w-10 text-center font-bold">{quantity}</span>
                <button type="button" aria-label="বান্ডেলের সংখ্যা বাড়ান" disabled={quantity >= 20} onClick={() => setQuantity(q => Math.min(20,q+1))} className="p-3 disabled:opacity-30"><Plus size={18}/></button>
              </div>
            </div>
            <div aria-live="polite" className="mt-4 rounded-xl border border-neutral-200 bg-white p-3 text-sm">
              <p>{selectedPack.name} × {quantity}</p>
              <div className="mt-2 flex flex-wrap justify-between gap-2"><span>মোট {packaging === "jar" ? "কৌটা" : "প্যাকেট"}</span><strong>{totalPouches}</strong></div>
              <div className="mt-2 flex flex-wrap justify-between gap-2"><span>মোট মূল্য</span><strong>{totalPrice === null ? "নির্ধারণাধীন" : `৳${totalPrice}`}</strong></div>
            </div>
            <button type="button" onClick={() => {addItem({packaging, pack: packId as CartItem["pack"], quantity});router.push("/cart");}} className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-brand-green px-4 py-3 font-bold text-white transition hover:bg-[#333333]"><ShoppingBag size={20}/>{product.launchReady ? "অর্ডার করুন" : "শপিং ব্যাগে যোগ করুন"}<ArrowRight size={18}/></button>
            <p className="mt-3 flex items-center gap-2 text-sm text-neutral-600"><Truck size={18}/> Cash on Delivery — পরিকল্পনাধীন</p>
            <p className="mt-2 text-sm text-neutral-600">ওজন ও প্রতি প্যাকের স্ন্যাকের সংখ্যা চূড়ান্ত হয়নি।</p>
            <p className="mt-2 text-sm text-brand-maroon">অ্যালার্জি সতর্কতা: এতে বিভিন্ন ধরনের বাদাম রয়েছে।</p>

            <div className="mt-4 divide-y divide-neutral-200 border-y border-neutral-200">
              {[
                ["উপকরণ", "কাঠবাদাম, পেস্তা, কাজুবাদাম, আখরোট, খেজুর, কিশমিশ, পানি ও পোস্তদানা।"],
                ["অ্যালার্জি সতর্কতা", "এতে বিভিন্ন ধরনের বাদাম রয়েছে। বাদামে অ্যালার্জি থাকলে গ্রহণ করবেন না।"],
                ["সংরক্ষণ ও মেয়াদ", "চূড়ান্ত সংরক্ষণ নির্দেশনা ও মেয়াদ যাচাইয়ের পর প্রকাশ করা হবে।"],
                ["প্যাকেজিং ও ডেলিভারি", "প্যাকেট ও কৌটা একই Energy Snack-এর দুটি প্যাকেজিং বিকল্প। ডেলিভারি চার্জ ও সময় এখনো চূড়ান্ত হয়নি।"],
              ].map(([heading, body]) => <details key={heading} className="py-3"><summary className="cursor-pointer font-semibold">{heading}</summary><p className="mt-3 text-sm leading-relaxed text-neutral-600">{body}</p></details>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}










