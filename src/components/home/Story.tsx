import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import styles from "./Story.module.css";

export default function Story() {
  return (
    <section id="our-story" className={styles.section} aria-labelledby="story-heading">
      <div className={styles.inner}>
        <figure className={styles.figure}>
          <div className={styles.photo}>
            <Image src="/images/founders/founders.webp" alt="স্বাদশুদ্ধির দুই প্রতিষ্ঠাতা" fill sizes="(max-width: 800px) 90vw, 480px" className={styles.image} />
          </div>
          <figcaption className={styles.caption}><span>স্বাদশুদ্ধির দুই প্রতিষ্ঠাতা</span><span>OUR STORY</span></figcaption>
        </figure>
        <div className={styles.content}>
          <p className={styles.eyebrow}>স্বাদশুদ্ধির পেছনের মানুষ</p>
          <h2 id="story-heading" className={styles.heading}>দুজনের উদ্যোগ।<br/><span>আপনাদের সঙ্গে পথচলা।</span></h2>
          <p className={styles.lead}>নিজেদের হাতে তৈরি একটি নাশতা আপনাদের কাছে পৌঁছে দিতে চাই।</p>
          <p className={styles.copy}>আমাদের শুরু Energy Snack দিয়ে। কী উপকরণ ব্যবহার করি, কীভাবে তৈরি করি—সেই গল্পটাও আপনাদের জানাতে চাই।</p>
          <p className={styles.copy}>আপনার পছন্দ, প্রশ্ন ও মতামত থেকেই আমরা শিখতে চাই। স্বাদশুদ্ধির পথচলায় আপনিও আমাদের সঙ্গী।</p>
          <a className={styles.link} href="#order">আমাদের প্রথম সৃষ্টি দেখুন <ArrowUpRight size={19} aria-hidden="true" /></a>
          <p id="journey" className={styles.copy}>রেসিপি থেকে প্যাকেজিংয়ের ধারণা — এখন আমাদের লক্ষ্য প্রয়োজনীয় পরীক্ষা শেষে আপনাদের হাতে প্রথম সৃষ্টি পৌঁছে দেওয়া।</p><div className={styles.signature}><span className={styles.dot} aria-hidden="true"/>Team ShadShuddhi <span className={styles.motto}>স্বাদে শুদ্ধতা</span></div>
        </div>
      </div>
    </section>
  );
}
