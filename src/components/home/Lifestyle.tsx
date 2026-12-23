import Image from "next/image";
import {
  BookOpen,
  BriefcaseBusiness,
  Coffee,
  ArrowUpRight
} from "lucide-react";
import styles from "./Lifestyle.module.css";

const moments = [
  {
    icon: BookOpen,
    number: "01",
    title: "পড়াশোনার ফাঁকে",
    english: "Study Break",
    description: "বইয়ের পাতার মাঝে ছোট্ট একটি বিরতি।"
  },
  {
    icon: BriefcaseBusiness,
    number: "02",
    title: "ব্যস্ত কর্মদিবসে",
    english: "Work Break",
    description: "কাজের ব্যস্ততায় নিজের জন্য একটু সময়।"
  },
  {
    icon: Coffee,
    number: "03",
    title: "নিজের অবসরে",
    english: "Everyday Moments",
    description: "চায়ের সঙ্গে কিংবা পছন্দের কোনো মুহূর্তে।"
  }
];

export default function Lifestyle() {
  return (
    <section
      id="lifestyle"
      className={styles.section}
      aria-labelledby="lifestyle-title"
    >
      <div className={styles.container}>

        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            MADE FOR YOUR EVERYDAY
          </span>
          <h2 id="lifestyle-title">
            আপনার দিন। <span>আপনার মুহূর্ত।</span>
          </h2>
          <p>
            জীবনের ছোট ছোট বিরতিতে
            স্বাদশুদ্ধির Energy Snack।
          </p>
        </div>

        <div className={styles.layout}>
          <figure className={styles.visual}>
            <div className={styles.imageWrap}>
              <Image
                src="/images/products/hero.webp"
                alt="Energy Snack packet and jar concept"
                fill
                sizes="(max-width: 800px) 100vw, 40vw"
                className={styles.image}
              />
            </div>
            <figcaption>
              Energy Snack — ডেমো প্যাকেজিং
            </figcaption>
          </figure>

          <div className={styles.moments}>
            {moments.map((moment) => {
              const Icon = moment.icon;

              return (
                <article
                  key={moment.number}
                  className={styles.moment}
                >
                  <div className={styles.icon}>
                    <Icon size={25} strokeWidth={1.6} />
                  </div>

                  <div className={styles.content}>
                    <span>{moment.english}</span>
                    <h3>{moment.title}</h3>
                    <p>{moment.description}</p>
                  </div>

                  <span className={styles.number}>
                    {moment.number}
                  </span>
                </article>
              );
            })}

            <a href="#order" className={styles.cta}>
              আপনার পছন্দের প্যাকেজিং দেখুন
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}