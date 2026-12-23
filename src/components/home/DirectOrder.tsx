"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { product, packagingOptions } from "@/data/product";
import { districts } from "@/data/districts";

export default function DirectOrder() {
  const [packaging,setPackaging]=useState<"packet"|"jar">("packet");
  const [pack,setPack]=useState("single");
  const [quantity,setQuantity]=useState(1);
  const [review,setReview]=useState<Record<string,string>|null>(null);
  const [complete,setComplete]=useState(false);
  const [error,setError]=useState("");
  const count=(product.packs.find(p=>p.id===pack)?.pouches ?? 1)*quantity;
  const field="mt-1 w-full rounded-lg border border-neutral-300 bg-white p-3";
  return <section id="order" className="bg-[#EFF9E5] px-4 py-12 scroll-mt-24">
    <div className="mx-auto max-w-5xl">
      <div className="mb-6 text-center"><p className="font-semibold text-[#42632C]">DIRECT ORDER · DEMO</p><h2 className="text-3xl font-bold md:text-5xl">আপনার পছন্দের প্যাকেজিং বেছে নিন</h2><p className="mt-2">পরীক্ষামূলক তথ্য ব্যবহার করুন। এখন কোনো বাস্তব অর্ডার বা পেমেন্ট নেওয়া হচ্ছে না।</p></div>
      <p className="mb-3 text-center"><Link href="/product" className="underline">বিস্তারিত পণ্য ও গ্যালারি দেখুন</Link></p><form className="rounded-2xl border border-[#42632C]/30 bg-white p-4 md:p-8" onSubmit={e=>{e.preventDefault();const values=Object.fromEntries(Array.from(new FormData(e.currentTarget).entries()).map(([k,v])=>[k,String(v).trim()]));if(!values.name||!/^01[3-9][0-9]{8}$/.test(values.phone)||!districts.includes(values.district)||!values.upazila||!values.address){setError("সঠিক পরীক্ষামূলক তথ্য দিন।");return;}setError("");setReview(values);}}>
        <fieldset disabled={!!review||complete} className="min-w-0 space-y-5 disabled:opacity-70">
          <legend className="mb-3 font-bold">১. প্যাকেজিং নির্বাচন করুন</legend>
          <div className="grid gap-3 sm:grid-cols-2">{packagingOptions.map(p=><label key={p.id} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 ${packaging===p.id?"border-[#42632C] bg-[#EFF9E5]":"border-neutral-200"}`}><input type="radio" name="packaging" checked={packaging===p.id} onChange={()=>setPackaging(p.id)}/><Image src={product.images[p.imageIndex].src} alt={p.name+" demo"} width={120} height={120} className="h-24 w-24 shrink-0 rounded-lg object-contain"/><span className="font-bold">{p.name}</span></label>)}</div>
          <div className="grid gap-3 sm:grid-cols-2"><label>বান্ডেল<select className={field} value={pack} onChange={e=>setPack(e.target.value)}>{product.packs.map(p=><option key={p.id} value={p.id}>{p.name} · {p.pouches}</option>)}</select></label><label>বান্ডেলের সংখ্যা<input className={field} type="number" inputMode="numeric" min={1} max={20} required value={quantity} onChange={e=>setQuantity(Math.max(1,Math.min(20,Math.floor(Number(e.target.value)||1))))}/></label></div>
          <div className="grid gap-6 lg:grid-cols-2"><div className="space-y-3"><h3 className="text-xl font-bold">২. ডেলিভারি তথ্য</h3><label className="block">নাম<input name="name" required maxLength={100} className={field}/></label><label className="block">মোবাইল<input name="phone" type="tel" inputMode="numeric" required pattern="01[3-9][0-9]{8}" maxLength={11} className={field}/></label><label className="block">জেলা<select name="district" required defaultValue="" className={field}><option value="">জেলা নির্বাচন করুন</option>{districts.map(d=><option key={d}>{d}</option>)}</select></label><label className="block">উপজেলা<input name="upazila" required maxLength={100} className={field}/></label><label className="block">ঠিকানা<textarea name="address" required maxLength={500} className={field}/></label></div><div className="self-start rounded-xl bg-[#F7F8F4] p-5"><h3 className="text-xl font-bold">৩. অর্ডার সারাংশ</h3><p className="mt-4">Energy Snack · {packaging==="jar"?"কৌটা":"প্যাকেট"}</p><p>মোট প্যাকেজ: <strong>{count}</strong></p><p>মূল্য ও ডেলিভারি চার্জ: নির্ধারণাধীন</p><p className="mt-4 text-sm">Cash on Delivery পরিকল্পনাধীন।</p><button type="submit" className="mt-5 w-full rounded-xl bg-[#141414] p-4 font-bold text-white">অর্ডার যাচাই করুন (ডেমো)</button></div></div>
        </fieldset>
        {error&&<p role="alert" className="mt-4 text-red-700">{error}</p>}
        {review&&!complete&&<div className="mt-5 rounded-xl border p-4"><h3 className="font-bold">পরীক্ষামূলক তথ্য যাচাই</h3>{["name","phone","district","upazila","address"].map(k=><p key={k} className="break-words">{review[k]}</p>)}<div className="mt-4 flex flex-wrap gap-3"><button type="button" onClick={()=>setReview(null)} className="rounded-lg border p-3">পরিবর্তন করুন</button><button type="button" onClick={()=>{setReview(null);setComplete(true);}} className="rounded-lg bg-[#B7F56B] p-3 font-bold">ডেমো সম্পন্ন করুন</button></div></div>}
        {complete&&<div role="status" className="mt-5 rounded-xl bg-[#EFF9E5] p-4">ডেমো সম্পন্ন। কোনো তথ্য পাঠানো হয়নি, বাস্তব অর্ডার তৈরি হয়নি। <button type="button" className="underline" onClick={e=>{e.currentTarget.closest("form")?.reset();setComplete(false);}}>আবার পরীক্ষা করুন</button></div>}
      </form>
    </div>
  </section>;
}
