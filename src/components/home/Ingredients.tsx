import Image from "next/image";
import styles from "./Ingredients.module.css";

const ingredients = [
  {
    name: "কাঠবাদাম",
    english: "Almonds",
    image: "almonds",
    description: "বাদামের মচমচে স্বাদ।"
  },
  {
    name: "পেস্তাবাদাম",
    english: "Pistachios",
    image: "pistachios",
    description: "স্বতন্ত্র বাদামি স্বাদ।"
  },
  {
    name: "কাজুবাদাম",
    english: "Cashews",
    image: "cashews",
    description: "কোমল ও মোলায়েম টেক্সচার।"
  },
  {
    name: "আখরোট",
    english: "Walnuts",
    image: "walnuts",
    description: "স্বাদের ভিন্ন মাত্রা।"
  },
  {
    name: "খেজুর",
    english: "Dates",
    image: "dates",
    description: "প্রাকৃতিক মিষ্টতার উৎস।"
  },
  {
    name: "কিশমিশ",
    english: "Raisins",
    image: "raisins",
    description: "ফলের মিষ্টি স্বাদ।"
  },
  {
    name: "পোস্তদানা",
    english: "Poppy Seeds",
    image: "poppy-seeds",
    description: "বাইরের সূক্ষ্ম আবরণ।"
  }
];

export default function Ingredients() {
  return (
    <section
      id="ingredients"
      className={styles.section}
      aria-labelledby="ingredients-title"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            THE GOODNESS INSIDE
          </span>

          <h2 id="ingredients-title">
            সাতটি উপকরণ, <span>একটি সৃষ্টি।</span>
          </h2>

          <p>
            পরিচিত উপকরণের সমন্বয়ে তৈরি
            আমাদের নিজস্ব Energy Snack।
          </p>
        </div>

        <div className={styles.grid}>
          {ingredients.map((item) => (
            <article key={item.image} className={styles.item}>
              <div className={styles.imageWrap}>
                <Image
                  src={`/images/ingredients/${item.image}.webp`}
                  alt={item.name}
                  fill
                  sizes="(max-width: 640px) 45vw, 240px"
                  className={styles.image}
                />
              </div>

              <h3>{item.name}</h3>
              <span className={styles.english}>
                {item.english}
              </span>
              <p>{item.description}</p>
            </article>
          ))}
        </div>

        <p className={styles.note}>
          উপকরণের ছবিগুলো উপস্থাপনামূলক।
          রেসিপি তৈরিতে সামান্য পানিও ব্যবহার করা হয়।
          এতে বাদাম রয়েছে।
        </p>
      </div>
    </section>
  );
}