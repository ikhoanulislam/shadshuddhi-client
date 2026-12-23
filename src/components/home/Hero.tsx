import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowDown } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.grid}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span /> স্বাদশুদ্ধি · Energy Snack</p>
          <h1 id="hero-title">ছোট্ট কামড়ে,<br/><em>স্বাদের আনন্দ।</em></h1>
          <p className={styles.description}>বাদাম, খেজুর আর কিশমিশের পরিচিত স্বাদ। পড়ার ফাঁকে কিংবা কাজের বিরতিতে — আপনার দিনের ছোট্ট সঙ্গী।</p>
          <div className={styles.actions}>
            <Link href="/#order" className={styles.primary}>অর্ডার প্রিভিউ <ArrowUpRight size={20} aria-hidden="true" /></Link>
            <Link href="/#ingredients" className={styles.secondary}>উপকরণ দেখুন <ArrowDown size={16} aria-hidden="true" /></Link>
          </div>
          <div className={styles.note}><span>একই স্ন্যাক · প্যাকেট ও কৌটা</span><span>শীঘ্রই আসছে</span></div>
        </div>
        <figure className={styles.figure}>
          <div className={styles.photo}>
            <Image src="/images/products/hero.webp" alt="Energy Snack-এর ব্র্যান্ডেড প্যাকেট ও কৌটার ধারণাগত নকশা" fill preload sizes="(max-width: 800px) 92vw, (max-width: 1300px) 52vw, 660px" className={styles.image}/>
          <span className={styles.photoTag}>PACKET + JAR · DEMO</span>
          </div>
          <div className={styles.detailStrip}>{[{src:"packet",label:"জিপার প্যাকেট"},{src:"jar",label:"কৌটা"},{src:"foil-wrapped",label:"স্ন্যাকের ডিটেইল"}].map(item => <Link key={item.src} href="/#shop" className={styles.detail}><span className={styles.detailPhoto}><Image src={`/images/products/${item.src}.webp`} alt={item.label + " — ডেমো"} fill sizes="120px" className={styles.image}/></span><span>{item.label}</span></Link>)}</div>
          <figcaption className={styles.caption}><strong>একই Energy Snack · দুই ধরনের প্যাকেজিং</strong><span>ডেমো প্যাকেজিং</span></figcaption>
          <p className={styles.disclaimer}>প্যাকেজিংয়ের ধারণাগত ছবি। লেবেলের দাবি ও নিবন্ধন চিহ্ন যাচাই করা হয়নি।</p>
        </figure>
      </div>
    </section>
  );
}
