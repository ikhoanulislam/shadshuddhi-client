"use client";

import Image from "next/image";
import { useState } from "react";
import { Flame, Blend, ChefHat, Snowflake, Package, ArrowRight, ArrowLeft } from "lucide-react";
import styles from "./Kitchen.module.css";

const steps = [
  { icon: Flame, title: "বাদাম রোস্টিং", english: "Roasting", description: "কাঠবাদাম, পেস্তা, কাজুবাদাম ও আখরোট হালকা আঁচে রোস্ট করা হয়।", science: "তাপ বাদামের স্বাদ ও সুবাস বদলায়।" },
  { icon: Blend, title: "ফলের মিশ্রণ", english: "Blending", description: "খেজুর, কিশমিশ ও সামান্য পানি দিয়ে মিশ্রণ তৈরি করা হয়।", science: "খেজুরের আঠালো গঠন বাদামগুলোকে একসঙ্গে ধরে রাখতে সাহায্য করে।" },
  { icon: ChefHat, title: "আকৃতি তৈরি", english: "Shaping", description: "বাদাম ও ফলের মিশ্রণ একত্র করে রোল তৈরি করা হয় এবং পোস্তদানার আবরণ দেওয়া হয়।", science: "চাপ দিয়ে মিশ্রণকে সংবদ্ধ আকৃতি দেওয়া হয়।" },
  { icon: Snowflake, title: "স্লাইস ও ঠান্ডা করা", english: "Finishing", description: "রোল থেকে গোলাকার স্লাইস তৈরি করে ফ্রিজে রাখা হয়।", science: "ঠান্ডা পরিবেশ মিশ্রণের গঠন দৃঢ় রাখতে সাহায্য করতে পারে।" },
  { icon: Package, title: "প্যাকেজিং পরিকল্পনা", english: "Packaging concept", description: "প্রতিটি গোলাকার স্ন্যাক আলাদা সিলভার ফয়েলে মুড়িয়ে প্যাকেট বা কৌটায় রাখার পরিকল্পনা রয়েছে।", science: "চূড়ান্ত মোড়ক, সংরক্ষণ পদ্ধতি ও মেয়াদ পরীক্ষা করে নির্ধারণ করা হবে।" },
];

export default function Kitchen() {
  const [active, setActive] = useState(0);
  const current = steps[active];
  const visuals = ["/images/ingredients/almonds-natural.webp", "/images/ingredients/dates-natural.webp", "/images/kitchen/mixing-natural.webp", "/images/products/foil-wrapped.webp", "/images/products/hero.webp"];
  return (
    <section id="kitchen" className={styles.section} aria-labelledby="kitchen-title">
      <div className={styles.inner}>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>BEHIND EVERY BITE</p><h2 id="kitchen-title">উপকরণ থেকে<br/><span>একটি ছোট্ট স্ন্যাক।</span></h2></div>
          <p>পরিচিত উপকরণ, যত্নের প্রস্তুতি। আমাদের রেসিপির প্রতিটি ধাপের গল্প জানুন।</p>
        </header>
        <div className={styles.layout}>
          <div className={styles.steps} role="group" aria-label="প্রস্তুতির ধাপ নির্বাচন">
            {steps.map((step, index) => <button key={step.english} type="button" aria-pressed={active === index} aria-controls="kitchen-detail" onClick={() => setActive(index)} className={styles.step}><span className={styles.number}>0{index + 1}</span><span><strong>{step.title}</strong><small>{step.english}</small></span><ArrowRight size={18} aria-hidden="true"/></button>)}
          </div>
          <div id="kitchen-detail" className={styles.detail} aria-live="polite">
            <div key={active} className={styles.content}>
              <figure className={styles.photo}><Image src={visuals[active]} alt={active === 2 ? "ডেমো বাদাম মেশানোর দৃশ্য" : "উপকরণ বা প্যাকেজিং রেফারেন্স"} fill sizes="(max-width: 760px) 90vw, 50vw"/><figcaption>{active === 2 ? "ডেমো মিশ্রণের ছবি · বাস্তব রান্নাঘর নয়" : "উপকরণ বা প্যাকেজিং রেফারেন্স · এই ধাপের ছবি নয়"}</figcaption></figure>
              <p className={styles.eyebrow}>{current.english}</p><h3>{current.title}</h3><p>{current.description}</p>
              <div className={styles.science}><strong>প্রস্তুতির পেছনের বিজ্ঞান ও ভাবনা</strong><p>{current.science}</p></div>
            </div>
            <div className={styles.controls}><span>0{active + 1} / 0{steps.length}</span><div><button type="button" aria-label="আগের ধাপ" disabled={active === 0} onClick={() => setActive(i => Math.max(0, i - 1))}><ArrowLeft size={20}/></button><button type="button" aria-label="পরের ধাপ" disabled={active === steps.length - 1} onClick={() => setActive(i => Math.min(steps.length - 1, i + 1))}><ArrowRight size={20}/></button></div></div>
          </div>
        </div>
        <p className={styles.note}>রেসিপি ও প্যাকেজিং পরিকল্পনার বিবরণ। বাস্তব রান্নাঘরের ছবি ও ভিডিও এখনো প্রকাশিত হয়নি।</p>
      </div>
    </section>
  );
}
