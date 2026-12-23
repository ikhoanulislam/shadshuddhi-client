import Image from "next/image";
import { ArrowDownRight, Quote } from "lucide-react";
import styles from "./Story.module.css";

export default function Story() {
  return (
    <section
      id="our-story"
      className={styles.section}
      aria-labelledby="story-title"
    >
      <div className={styles.container}>

        <figure className={styles.visual}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/founders/founders.webp"
              alt="স্বাদশুদ্ধির দুই উদ্যোক্তা"
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
              className={styles.image}
            />
          </div>

          <figcaption>
            <span>THE PEOPLE BEHIND SHADSHUDDHI</span>
            <strong>স্বাদশুদ্ধির দুই উদ্যোক্তা</strong>
          </figcaption>
        </figure>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            OUR STORY — OUR PURPOSE
          </span>

          <h2 id="story-title">
            দুটি মানুষ।
            <br />
            <span>একটি স্বপ্ন।</span>
          </h2>

          <p className={styles.intro}>
            স্বাদশুদ্ধি শুধু একটি নাম নয়।
            এটি পরিচিত উপকরণ দিয়ে নতুন কিছু
            তৈরি করার আমাদের একটি উদ্যোগ।
          </p>

          <p>
            খেজুর, কিশমিশ আর বাদামের সমন্বয়ে
            Energy Snack আমাদের প্রথম সৃষ্টি।
            এই একটি পণ্য দিয়েই আমরা আমাদের
            ব্র্যান্ডের যাত্রা শুরু করতে চাই।
          </p>

          <div className={styles.statement}>
            <Quote size={28} strokeWidth={1.5} />
            <div>
              <h3>স্বাদে শুদ্ধতা।</h3>
              <p>
                আমাদের লক্ষ্য, উপকরণ ও প্রস্তুতির
                গল্প আপনাদের সামনে তুলে ধরা।
              </p>
            </div>
          </div>

          <div className={styles.values}>
            <span>পরিচিত উপকরণ</span>
            <span>নিজস্ব রেসিপি</span>
            <span>স্বচ্ছতার লক্ষ্য</span>
          </div>

          <a href="#kitchen" className={styles.link}>
            তৈরির গল্প জানুন
            <ArrowDownRight size={18} />
          </a>

          <div className={styles.signature}>
            <strong>Team ShadShuddhi</strong>
            <span>স্বাদে শুদ্ধতা</span>
          </div>
        </div>

      </div>
    </section>
  );
}