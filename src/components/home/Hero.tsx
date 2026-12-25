import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.banner}>

      <div className={styles.art}>
        <Image
          src="/images/products/hero.webp"
          alt="ShadShuddhi Energy Snack packaging concept"
          fill
          preload
          sizes="100vw"
          className={styles.photo}
        />
      </div>

      <div className={styles.overlay} />

      <div className={styles.inner}>
        <div className={styles.copy}>

          <span className={styles.brand}>
            SHADSHUDDHI · স্বাদে শুদ্ধতা
          </span>

          <h1>
            ছোট্ট কামড়ে,
            <span>স্বাদের শুদ্ধতা।</span>
          </h1>

          <h2>Natural Energy Snack</h2>

          <p>
            খেজুর, কিশমিশ ও বাদামের সমন্বয়ে
            তৈরি আপনার প্রতিদিনের ছোট্ট আনন্দ।
          </p>

          <div className={styles.actions}>
            <Link href="/order" className={styles.primary}>
              অর্ডার করুন <ArrowRight size={19} />
            </Link>

            <Link href="/ingredients" className={styles.secondary}>
              উপাদান জানুন
            </Link>
          </div>

          <small className={styles.note}>
            Packet ও Jar — প্যাকেজিংয়ের ডেমো ডিজাইন
          </small>

        </div>
      </div>

    </section>
  );
}