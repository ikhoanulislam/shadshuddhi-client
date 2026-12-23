import Image from "next/image";
import { existsSync } from "node:fs";
import { join } from "node:path";
import styles from "./FoodScience.module.css";

const steps = [
  {
    name: "ROASTING",
    title: "বাদাম ভাজা",
    image: "/images/food-science/roasting.webp",
    description:
      "বাদাম ভাজার মাধ্যমে এর নিজস্ব সুবাস ও স্বাদ ফুটিয়ে তোলা হয়।"
  },
  {
    name: "NATURAL BINDING",
    title: "প্রাকৃতিক বন্ধন",
    image: "/images/food-science/binding.webp",
    description:
      "খেজুর ও কিশমিশের পেস্ট বাদামের টুকরোগুলোকে একত্রে ধরে রাখে।"
  },
  {
    name: "TEXTURE",
    title: "স্বাদের বৈচিত্র্য",
    image: "/images/food-science/texture.webp",
    description:
      "নরম ফলের পেস্টের সঙ্গে বাদামের মচমচে গঠনের সমন্বয়।"
  },
  {
    name: "FINISHING",
    title: "শেষের ছোঁয়া",
    image: "/images/food-science/finishing.webp",
    description:
      "পোস্তদানা দিয়ে গোলাকার স্ন্যাকসের চারপাশে সূক্ষ্ম আবরণ দেওয়া হয়।"
  }
];

export default function FoodScience() {
  return (
    <section
      id="food-science"
      className={`ss-section ${styles.section}`}
    >
      <div className="ss-container">

        <div className={styles.intro}>
          <span>FOOD SCIENCE</span>

          <h2 className="ss-heading">
            কীভাবে তৈরি হয় এই স্বাদ?
          </h2>

          <p>
            উপকরণের স্বাদ, গঠন ও প্রস্তুতপ্রণালীর
            সমন্বয়েই তৈরি Energy Snack।
          </p>
        </div>

        <div className={styles.grid}>
          {steps.map((step, index) => {
            const hasImage = existsSync(
              join(process.cwd(), "public", step.image)
            );

            return (
              <article
                key={step.name}
                className={styles.card}
              >
                {hasImage && (
                  <div className={styles.image}>
                    <Image
                      src={step.image}
                      alt={`${step.title} - illustrative visual`}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                    />
                    <span className={styles.number}>
                      0{index + 1}
                    </span>
                  </div>
                )}

                <div className={styles.content}>
                  <span>{step.name}</span>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </article>
            );
          })}
        </div>

        <p className={styles.note}>
          ছবিগুলো প্রস্তুতপ্রণালীর ধারণামূলক উপস্থাপনা।
          পুষ্টিমান ও সংরক্ষণকাল যাচাইয়ের পর প্রকাশ করা হবে।
        </p>

      </div>
    </section>
  );
}