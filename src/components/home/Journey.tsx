"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import styles from "./Journey.module.css";

const milestones = [
  { title: "একটি ছোট্ট স্বপ্ন", chapter: "THE IDEA", status: "শুরুর অধ্যায়", description: "নিজেদের একটি খাদ্য ব্র্যান্ড তৈরি করার ভাবনা থেকেই স্বাদশুদ্ধির পথচলা।", detail: "পরিচিত উপকরণ দিয়ে দৈনন্দিন জীবনের জন্য একটি স্ন্যাক তৈরির ভাবনা।" },
  { title: "প্রথম রেসিপি", chapter: "RECIPE DEVELOPMENT", status: "উন্নয়ন চলছে", description: "বাদাম, খেজুর, কিশমিশ ও পোস্তদানা দিয়ে Energy Snack-এর রেসিপি তৈরি।", detail: "স্বাদ, গঠন এবং গোলাকার স্লাইস নিয়ে কাজ করছি।" },
  { title: "নিজস্ব পরিচয়", chapter: "BRAND & PACKAGING", status: "উন্নয়ন চলছে", description: "স্বাদশুদ্ধির নাম, ওয়েবসাইট এবং প্যাকেট ও কৌটার ধারণা তৈরি।", detail: "একটি স্ন্যাক, দুটি প্যাকেজিং বিকল্প। বর্তমান প্যাকেজিং ছবি ধারণামাত্র।" },
  { title: "আপনাদের হাতে প্রথম সৃষ্টি", chapter: "THE NEXT CHAPTER", status: "পরবর্তী লক্ষ্য", description: "প্রয়োজনীয় পরীক্ষা ও প্রস্তুতি শেষে প্রথম পণ্য বাজারে আনার লক্ষ্য।", detail: "মূল্য, ওজন, সংরক্ষণকাল ও সরবরাহের তথ্য চূড়ান্ত করা বাকি।" },
];

export default function Journey() {
  const [expanded, setExpanded] = useState<number | null>(0);
  return (
    <section id="journey" className={styles.section} aria-labelledby="journey-heading">
      <div className={styles.inner}>
        <header className={styles.intro}>
          <p className={styles.eyebrow}>OUR JOURNEY / আমাদের পথচলা</p>
          <h2 id="journey-heading">ছোট ছোট পদক্ষেপ।<br/><span>একটি বড় স্বপ্ন।</span></h2>
          <p>স্বাদশুদ্ধির গল্প এখনো লেখা হচ্ছে। প্রতিটি অধ্যায়ে আপনাদের সঙ্গে রাখতে চাই।</p>
          <figure className={styles.photo}><Image src="/images/products/hero.webp" alt="স্বাদশুদ্ধির প্যাকেজিং ধারণাচিত্র" width={900} height={600} sizes="(max-width: 800px) 90vw, 40vw"/><figcaption>প্যাকেজিং ধারণাচিত্র</figcaption></figure>
          <a href="#shop" className={styles.link}>আমাদের প্রথম সৃষ্টি দেখুন <ArrowUpRight size={19} aria-hidden="true" /></a>
        </header>
        <ol className={styles.timeline}>
          {milestones.map((item, i) => (
            <li key={item.chapter} className={styles.item}>
              <span className={styles.number} aria-hidden="true">0{i+1}</span>
              <div className={styles.content}>
                <p className={styles.chapter}>{item.chapter} <span>{item.status}</span></p>
                <h3><button type="button" className={styles.toggle} aria-expanded={expanded===i} aria-controls={`journey-detail-${i}`} onClick={()=>setExpanded(expanded===i?null:i)}>{item.title}<ChevronDown size={20} aria-hidden="true" /></button></h3>
                <p className={styles.description}>{item.description}</p>
                <div id={`journey-detail-${i}`} hidden={expanded!==i} className={styles.detail}>{item.detail}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
