import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./Lifestyle.module.css";

const moments = [
  { image: "/images/products/foil-wrapped.webp", number: "01", english: "STUDY BREAK", title: "পড়ার ফাঁকে", copy: "বইয়ের পাতা থেকে একটু বিরতি। নিজের জন্য ছোট্ট একটি মুহূর্ত।" },
  { image: "/images/products/jar.webp", number: "02", english: "WORK BREAK", title: "কাজের বিরতিতে", copy: "ব্যস্ত দিনের মাঝে চায়ের সঙ্গে বাদাম আর খেজুরের স্বাদ।" },
  { image: "/images/products/packet.webp", number: "03", english: "ON THE GO", title: "পথের সঙ্গী", copy: "বাইরে বের হওয়ার আগে নিজের নাশতার কথাও মনে রাখুন।" },
  { image: "/images/products/hero.webp", number: "04", english: "EVERYDAY PAUSE", title: "নিজের ছোট্ট বিরতি", copy: "বাড়িতে অবসরের মুহূর্তে পরিচিত বাদাম ও শুকনো ফলের স্বাদ।" },
];

export default function Lifestyle() {
  return (
    <section id="moments" className={styles.section} aria-labelledby="moments-title">
      <div className={styles.shell}>
        <header className={styles.header}>
          <div><p className={styles.eyebrow}>EVERYDAY MOMENTS</p><h2 id="moments-title">দিনের ছোট্ট বিরতি।<br/>নিজের জন্য একটু সময়।</h2></div>
          <p>দিনের গল্প আলাদা, বিরতির প্রয়োজন সবার। সেই ছোট্ট মুহূর্তগুলোর জন্য আমাদের Energy Snack।</p>
        </header>
        <div className={styles.moments}>
          {moments.map(moment => <article key={moment.number} className={styles.moment}>
            <figure className={styles.visual}><Image src={moment.image} alt="Energy Snack প্যাকেজিংয়ের ধারণাচিত্র" fill sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 25vw" className={styles.photo}/><figcaption>পণ্যের ধারণাচিত্র</figcaption></figure>
            <div className={styles.copy}><p className={styles.eyebrow}>{moment.english}</p><h3>{moment.title}</h3><p>{moment.copy}</p></div>
          </article>)}
        </div>
        <Link href="/#shop" className={styles.link}>Energy Snack দেখুন <ArrowUpRight size={19} aria-hidden="true"/></Link>
      </div>
    </section>
  );
}
