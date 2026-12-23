"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import styles from "./Promise.module.css";

const promises = [
  { image: "ingredients", title: "উপকরণে সততা", description: "পরিচিত উপকরণ, প্রতিটির পরিচয় আপনার জানা।" },
  { image: "care", title: "প্রস্তুতিতে যত্ন", description: "প্রতিটি ধাপে যত্ন ও দায়িত্বশীলতাকে গুরুত্ব দিতে চাই।" },
  { image: "trust", title: "সম্পর্কে বিশ্বাস", description: "যাচাই করা তথ্য দিয়েই আপনার বিশ্বাস অর্জন করতে চাই।" },
];

export default function Promise() {
  const reduced = useReducedMotion();
  return (
    <section id="promise" className={styles.section}>
      <div className="ss-container">
        <header className={styles.intro}>
          <p className={styles.eyebrow}>WHAT WE BELIEVE IN</p>
          <h2>শুধু খাবার নয়।<span>একটি বিশ্বাসের সম্পর্ক।</span></h2>
          <p>আপনার বিশ্বাসই আমাদের সবচেয়ে বড় অর্জন।</p>
        </header>
        <div className={styles.grid}>
          {promises.map((item, index) => (
            <motion.article key={item.image} className={styles.card}
              initial={reduced ? false : { y: 14 }}
              whileInView={{ y: 0 }} viewport={{ once: true }}
              transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.08 }}>
              <div className={styles.photo}>
                <Image src={`/images/promise/${item.image}.webp`} alt={item.title + " — ধারণামূলক ছবি"} fill sizes="(max-width: 640px) 100vw, 33vw" />
              </div>
              <div className={styles.copy}><h3>{item.title}</h3><p>{item.description}</p></div>
            </motion.article>
          ))}
        </div>
        <p className={styles.note}>ছবিগুলো AI-নির্মিত ধারণামূলক উপস্থাপনা।</p>
        <p className={styles.motto}>স্বাদশুদ্ধি — স্বাদে শুদ্ধতা</p>
      </div>
    </section>
  );
}
