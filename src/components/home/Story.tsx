import Image from "next/image";
import Link from "next/link";
import {
  Heart, Leaf, ShieldCheck, ArrowRight
} from "lucide-react";

import styles from "./Story.module.css";

const values = [
  { name: "যত্ন", icon: Heart },
  { name: "উপকরণ", icon: Leaf },
  { name: "স্বচ্ছতা", icon: ShieldCheck }
];

export default function Story() {
  return (
    <section
      id="our-story"
      className={`ss-section ${styles.section}`}
    >
      <div className={`ss-container ${styles.layout}`}>

        <figure className={styles.visual}>
          <div className={styles.imageFrame}>
            <Image
              src="/images/founders/founders.webp"
              alt="স্বাদশুদ্ধির দুই প্রতিষ্ঠাতা"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className={styles.image}
            />
          </div>

          <figcaption>
            স্বাদশুদ্ধির পেছনের দুই মানুষ
          </figcaption>
        </figure>

        <div className={styles.content}>

          <span className={styles.eyebrow}>
            OUR STORY
          </span>

          <h2 className="ss-heading">
            দুটি মানুষ।
            <span>একটি স্বপ্ন।</span>
          </h2>

          <p className="ss-body">
            পরিচিত উপকরণ দিয়ে প্রতিদিনের জন্য
            একটি ভিন্ন ধরনের স্ন্যাকস তৈরি করার
            ভাবনা থেকেই স্বাদশুদ্ধির যাত্রা।
          </p>

          <p className="ss-body">
            Energy Snack আমাদের প্রথম পণ্য।
            উপকরণ, প্রস্তুতপ্রণালী এবং প্যাকেজিং
            নিয়ে আমরা আপনাদের কাছে স্বচ্ছ থাকতে চাই।
          </p>

          <ul className={styles.values}>
            {values.map(value => (
              <li key={value.name}>
                <value.icon size={24} aria-hidden="true" />
                <span>{value.name}</span>
              </li>
            ))}
          </ul>

          <div className={styles.motto}>
            স্বাদে শুদ্ধতা
          </div>

          <Link
            href="/#kitchen"
            className="ss-button ss-button-outline"
          >
            আমাদের প্রস্তুতপ্রণালী দেখুন
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

        </div>
      </div>
    </section>
  );
}