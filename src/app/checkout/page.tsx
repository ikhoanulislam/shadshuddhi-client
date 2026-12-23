"use client";

import { useState, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Truck, ShoppingBag } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CheckoutSteps from "@/components/checkout/CheckoutSteps";

import { useCart, packageCount, itemKey } from "@/lib/cart";
import { product } from "@/data/product";

import { districts } from "@/data/districts";

function CheckoutContent() {
  const params = useSearchParams();
  const packaging = params.get("packaging") === "jar" ? "Premium Jar" : "Zipper Packet";
  const packId = params.get("pack") ?? "single";
  const rawQuantity = Number(params.get("quantity") ?? 1);

  const quantity = Number.isFinite(rawQuantity)
    ? Math.min(20, Math.max(1, Math.floor(rawQuantity)))
    : 1;

  const pack =
    product.packs.find((item) => item.id === packId)
    ?? product.packs[0];

  const cart = useCart();
  const fromCart = params.get("source") === "cart";
  const totalPouches = fromCart ? cart.reduce((sum,item)=>sum+packageCount(item),0) : pack.pouches * quantity;


  const [step, setStep] = useState(1);
  const [delivery, setDelivery] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [reviewKey, setReviewKey] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const selectionKey = JSON.stringify(fromCart ? cart : [packaging, pack.id, quantity]);
  const go = (next: number) => { setStep(next); requestAnimationFrame(() => heading.current?.focus()); };

  const fieldClass =
    "mt-2 w-full rounded-xl border border-neutral-200 bg-[#FAFBF9] px-4 py-3 outline-none focus:border-[#42632C] focus:ring-2 focus:ring-[#B7F56B]/40";

  if (fromCart && !cart.length) return <main id="main-content" className="mx-auto max-w-5xl p-10"><h1 className="text-3xl font-bold">আপনার ব্যাগ খালি</h1><Link href="/cart" className="mt-5 inline-block underline">Shopping Bag</Link></main>;

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-14">
      <div className="mb-10"><CheckoutSteps step={step} /></div>

      <Link href="/#shop"
        className="inline-flex items-center gap-2 text-brand-green">
        <ArrowLeft size={18} />
        পণ্যে ফিরে যান
      </Link>

      <h1 ref={heading} tabIndex={-1} className="mt-8 text-3xl font-bold text-brand-green md:text-5xl">
        Checkout
      </h1>

      <p className="mt-3 text-brand-green/70">
        ডেমো checkout — বাস্তব ব্যক্তিগত তথ্যের বদলে পরীক্ষামূলক তথ্য ব্যবহার করুন।
        কোনো account খোলার প্রয়োজন নেই।
      </p>

      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (step !== 1) return;
          const values = Object.fromEntries(Array.from(new FormData(event.currentTarget).entries()).map(([key,value]) => [key, String(value).trim()]));
          if (!["name","phone","district","upazila","address"].every(key => values[key]) || !/^01[3-9][0-9]{8}$/.test(values.phone) || !districts.includes(values.district)) {
            setError("সঠিক নাম, মোবাইল নম্বর ও সম্পূর্ণ ঠিকানা দিন।"); return;
          }
          setError(""); setDelivery(values); setReviewKey(selectionKey); go(2);
        }}
        className="mt-10 grid items-start gap-8 lg:grid-cols-[1.3fr_1fr]">

        <div hidden={step !== 1} className="rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm md:p-8">

          <h2 className="text-2xl font-bold text-brand-green">
            Delivery Information
          </h2>

          <fieldset disabled={step !== 1} className="mt-7 space-y-5">

            <label className="block">
              আপনার নাম
              <input name="name" required maxLength={100} autoComplete="name"
                placeholder="সম্পূর্ণ নাম"
                className={fieldClass} />
            </label>

            <label className="block">
              মোবাইল নম্বর
              <input name="phone" required maxLength={11} inputMode="numeric" type="tel"
                autoComplete="tel"
                pattern="01[3-9][0-9]{8}"
                placeholder="01XXXXXXXXX"
                className={fieldClass} />
            </label>

            <label className="block">
              জেলা
              <select name="district" required
                defaultValue="" className={fieldClass}>
                <option value="" disabled>জেলা নির্বাচন করুন</option>
                {districts.map((district) => (
                  <option key={district} value={district}>
                    {district}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              উপজেলা / থানা
              <input name="upazila" required maxLength={100}
                className={fieldClass} />
            </label>

            <label className="block">
              সম্পূর্ণ ঠিকানা
              <textarea name="address" required maxLength={500} rows={4}
                autoComplete="street-address"
                placeholder="বাসা, রাস্তা, এলাকা"
                className={fieldClass} />
            </label>

            <label className="block">
              Order Note (Optional)
              <textarea name="note" maxLength={300} rows={3}
                className={fieldClass} />
            </label>

          </fieldset>

          {error && <p role="alert" className="mt-4 text-red-700">{error}</p>}
          <div className="mt-8 rounded-2xl bg-brand-cream p-5">
            <div className="flex items-center gap-3 font-bold">
              <Truck size={24} />
              Cash on Delivery
            </div>
            <p className="mt-2 text-sm">
              পণ্য হাতে পেয়ে মূল্য পরিশোধের পরিকল্পনা রয়েছে।
            </p>
          </div>

        </div>

        {step === 2 && <section className="rounded-2xl border p-6 md:p-8">
          <h2 className="text-2xl font-bold">Delivery review</h2>
          <dl className="mt-5 space-y-4 break-words">{[["নাম","name"],["মোবাইল","phone"],["জেলা","district"],["উপজেলা / থানা","upazila"],["ঠিকানা","address"],["নোট","note"]].map(([label,key])=><div key={key}><dt className="text-sm text-neutral-600">{label}</dt><dd className="whitespace-pre-wrap font-medium">{delivery[key] || "—"}</dd></div>)}</dl>
          <button type="button" onClick={()=>go(1)} className="mt-6 underline">তথ্য পরিবর্তন করুন</button>
        </section>}
        {step === 3 && <section className="rounded-2xl border bg-brand-cream p-6 md:p-8" role="status"><h2 className="text-2xl font-bold">পরীক্ষামূলক checkout সম্পন্ন</h2><p className="mt-4">কোনো বাস্তব অর্ডার তৈরি হয়নি। তথ্য পাঠানো বা পেমেন্ট নেওয়া হয়নি। আপনার Shopping Bag অপরিবর্তিত রয়েছে।</p><Link href="/cart" className="mt-6 inline-block underline">Shopping Bag-এ ফিরে যান</Link></section>}
        <div className="rounded-2xl border border-[#E5E9DF] bg-white p-5 shadow-sm md:p-8 lg:sticky lg:top-28">

          <h2 className="text-2xl font-bold text-brand-green">
            Order Summary
          </h2>

          {fromCart ? <div className="mt-7 space-y-3">{cart.map(item=><div key={itemKey(item)} className="rounded-lg border p-3"><strong>Energy Snack · {item.packaging === "jar" ? "Premium Jar" : "Zipper Packet"}</strong><p>{product.packs.find(x=>x.id===item.pack)?.name} × {item.quantity} · {packageCount(item)} packages</p></div>)}</div> : <div className="mt-7 flex items-center gap-4">
            <div className="flex h-24 w-20 items-center justify-center rounded-xl bg-[#B7F56B] text-black">
              <ShoppingBag size={32} />
            </div>
            <div>
              <h3 className="font-bold">Energy Snack</h3>
              <p className="text-sm">{packaging} · {pack.name}</p>
              <p className="text-sm">Quantity: {quantity}</p>
            </div>
          </div>

          }
          <div className="mt-7 space-y-4 border-t border-brand-green/10 pt-6">
            <div className="flex justify-between">
              <span>Total packages</span>
              <strong>{totalPouches}</strong>
            </div>
            <div className="flex justify-between">
              <span>Subtotal</span>
              <strong>Pending</strong>
            </div>
            <div className="flex justify-between">
              <span>Delivery Charge</span>
              <strong>Pending</strong>
            </div>
            <div className="flex justify-between border-t pt-4 text-lg">
              <span>Total</span>
              <strong>Pending</strong>
            </div>
          </div>

          {step === 1 && <button type="submit" className="mt-7 w-full rounded-xl bg-[#B7F56B] px-6 py-4 font-bold text-black">Review Order</button>}
          {step === 2 && <><button type="button" disabled={reviewKey !== selectionKey} onClick={()=>{setDelivery({});go(3);}} className="mt-7 w-full rounded-xl bg-[#B7F56B] px-6 py-4 font-bold text-black disabled:opacity-50">Complete Demo Preview</button>{reviewKey !== selectionKey && <p role="alert" className="mt-3">ব্যাগ পরিবর্তন হয়েছে। আবার তথ্য যাচাই করুন।</p>}</>}
          <p className="mt-5 text-center text-xs text-brand-green/60">
            পণ্য লঞ্চের আগে checkout পরীক্ষামূলক অবস্থায় থাকবে।
          </p>

        </div>
      </form>
    </main>
  );
}

export default function CheckoutPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={<p className="p-12 text-center">Loading checkout...</p>}>
        <CheckoutContent />
      </Suspense>
      <Footer />
    </>
  );
}


