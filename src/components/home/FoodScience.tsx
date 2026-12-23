import Image from "next/image";
import styles from "./FoodScience.module.css";

const details = [
  { number: "01", title: "খেজুর ও কিশমিশ", text: "ফলের আঠালো মিশ্রণ বাদামের টুকরোগুলো একসঙ্গে ধরে রাখতে সাহায্য করে। ফল থেকেই আসে মিষ্টতা।" },
  { number: "02", title: "চার ধরনের বাদাম", text: "কাঠবাদাম, পেস্তা, কাজু ও আখরোটের টুকরো প্রতিটি কামড়ে আলাদা টেক্সচার তৈরি করে।" },
  { number: "03", title: "পোস্তদানার আবরণ", text: "রোলের বাইরের দিকে ছোট ছোট পোস্তদানা একটি আলাদা টেক্সচার যোগ করে।" },
];

export default function FoodScience() {
  return (
    <section id="food-science" className={styles.section} aria-labelledby="food-science-title">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>FOOD SCIENCE · প্রতিটি কামড়ের গল্প</p>
          <h2 id="food-science-title">স্বাদের পেছনে <span>উপকরণের ভূমিকা</span></h2>
          <p>আমাদের রেসিপিতে প্রতিটি উপকরণের নিজস্ব কাজ আছে।</p>
          <ol className={styles.details}>{details.map(item => <li key={item.number}><span className={styles.number}>{item.number}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></li>)}</ol>
          <p className={styles.note}>এটি রেসিপির গঠনগত ব্যাখ্যা, পরীক্ষাগারে যাচাইকৃত পুষ্টি বা স্বাস্থ্যগত দাবি নয়।</p>
        </div>
        <figure className={styles.figure}>
          <Image src="/images/kitchen/slicing.svg" alt="বাদাম ও ফলের মিশ্রণে তৈরি গোলাকার স্লাইসের ধারণামূলক চিত্র" width={800} height={520} sizes="(max-width: 760px) 100vw, 50vw" className={styles.image} />
          <figcaption>গোলাকার Energy Snack — ধারণামূলক চিত্র, বাস্তব পণ্যের ছবি নয়।</figcaption>
        </figure>
      </div>
    </section>
  );
}
