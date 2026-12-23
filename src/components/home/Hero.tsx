import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.container}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>
            SHADSHUDDHI — OUR FIRST CREATION
          </span>

          <h1 id="hero-title">
            ছোট্ট কামড়ে,<br />
            <span>স্বাদের আনন্দ।</span>
          </h1>

          <p className={styles.productName}>Energy Snack</p>

          <p className={styles.description}>
            খেজুর, কিশমিশ ও বাদামের সমন্বয়ে তৈরি
            আমাদের নিজস্ব রেসিপি। আপনার ব্যস্ত দিনের
            ছোট্ট বিরতিতে স্বাদশুদ্ধি।
          </p>

          <div className={styles.actions}>
            <a href="#order" className={styles.primary}>
              অর্ডার করুন <ArrowUpRight size={19} />
            </a>

            <Link href="/product" className={styles.secondary}>
              বিস্তারিত দেখুন
            </Link>
          </div>

          <div className={styles.features}>
            {["সাতটি মূল উপকরণ", "নিজস্ব রেসিপি",
              "দুই ধরনের প্যাকেজিং"].map((item) => (
              <span key={item}>
                <CheckCircle2 size={16} /> {item}
              </span>
            ))}
          </div>
        </div>

        <figure className={styles.visual}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/products/hero.webp"
              alt="ShadShuddhi Energy Snack packet and jar packaging concept"
              fill
              priority
              sizes="(max-width: 800px) 100vw, 55vw"
              className={styles.image}
            />
            <span className={styles.demo}>ডেমো প্যাকেজিং</span>
          </div>

          <figcaption>
            <span>Energy Snack</span>
            <span>Packet &amp; Jar</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}