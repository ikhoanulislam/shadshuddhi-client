import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import styles from "./Hero.module.css";

const features = [
  "সাতটি মূল উপকরণ",
  "গোলাকার স্ন্যাকস",
  "Packet ও Jar"
];

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={`ss-container ${styles.layout}`}>

        <div className={styles.content}>

          <span className={styles.eyebrow}>
            SHADSHUDDHI · স্বাদে শুদ্ধতা
          </span>

          <h1 className="ss-display">
            ছোট্ট কামড়ে,
            <span>স্বাদের আনন্দ।</span>
          </h1>

          <h2 className={styles.productName}>
            Energy Snack
          </h2>

          <p className="ss-body">
            খেজুর, কিশমিশ ও বাদামের সমন্বয়ে
            তৈরি গোলাকার স্ন্যাকস।
            আপনার প্রতিদিনের ছোট্ট বিরতির জন্য।
          </p>

          <div className={styles.actions}>

            <Link
              href="/#order"
              className="ss-button ss-button-primary"
            >
              অর্ডার করুন
              <ArrowRight size={19} aria-hidden="true" />
            </Link>

            <Link
              href="/product"
              className="ss-button ss-button-outline"
            >
              পণ্য সম্পর্কে জানুন
            </Link>

          </div>

          <ul className={styles.features}>
            {features.map(feature => (
              <li key={feature}>
                <CheckCircle2
                  size={17}
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>

        </div>

        <figure className={styles.visual}>

          <div className={styles.imageFrame}>
            <Image
              src="/images/products/hero.webp"
              alt="ShadShuddhi Energy Snack packet and jar packaging concept"
              fill
              preload
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.image}
            />
          </div>

          <figcaption>
            Packet ও Jar — প্যাকেজিংয়ের ডেমো ডিজাইন
          </figcaption>

        </figure>

      </div>
    </section>
  );
}