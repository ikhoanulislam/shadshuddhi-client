import { ArrowUpRight } from "lucide-react";
import styles from "./AdvertisingBanner.module.css";

export default function AdvertisingBanner() {
  return (
    <section
      id="shop"
      className={styles.section}
      aria-labelledby="campaign-title"
    >
      <div className={styles.banner}>

        <div className={styles.pattern} aria-hidden="true" />

        <div className={styles.content}>
          <span className={styles.brand}>
            SHADSHUDDHI
          </span>

          <span className={styles.eyebrow}>
            A LITTLE MOMENT FOR YOURSELF
          </span>

          <h2 id="campaign-title">
            ব্যস্ত দিনের মাঝে,
            <br />
            একটু স্বাদশুদ্ধি।
          </h2>

          <p>
            Energy Snack — একটি সৃষ্টি, দুটি প্যাকেজিং।
          </p>

          <a href="#order" className={styles.button}>
            প্যাকেজিং বেছে নিন
            <ArrowUpRight size={20} />
          </a>

          <div className={styles.packaging}>
            <span>PACKET</span>
            <span aria-hidden="true">/</span>
            <span>JAR</span>
          </div>

          <span className={styles.motto}>
            স্বাদে শুদ্ধতা
          </span>
        </div>

      </div>
    </section>
  );
}