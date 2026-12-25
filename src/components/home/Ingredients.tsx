import Image from "next/image";
import Link from "next/link";
import { ingredientDetails } from "@/data/ingredient-details";
import { approvedIngredientPhotos } from "@/data/ingredient-photos";
import styles from "./IngredientsInteractive.module.css";

export default function Ingredients() {
  return (
    <section id="ingredients" className={styles.section}>
      <div className={styles.container}>

        <header className={styles.heading}>
          <span>WHAT GOES INSIDE</span>
          <h2>স্বাদের পেছনে সাতটি উপকরণ।</h2>
          <p>
            প্রতিটি উপকরণ সম্পর্কে জানতে
            ছবিতে ট্যাপ করুন।
          </p>
        </header>

        <div className={styles.grid}>
          {ingredientDetails.map((item) => (
            <details key={item.id} className={styles.card}>
              <summary className={styles.summary}>

                {approvedIngredientPhotos.includes(item.id) && (
                  <div className={styles.imageFrame}>
                    <Image
                      src={item.image}
                      alt={item.english}
                      fill
                      sizes="(max-width: 767px) 45vw, 300px"
                      className={styles.image}
                    />
                  </div>
                )}

                <div className={styles.info}>
                  <div>
                    <h3>{item.name}</h3>
                    <span>{item.english}</span>
                  </div>
                  <span
                    className={styles.expand}
                    aria-hidden="true"
                  />
                </div>
              </summary>

              <div className={styles.description}>
                <p>{item.description}</p>
              </div>
            </details>
          ))}
        </div>

        <aside className={styles.note}>
          <strong>অ্যালার্জি সংক্রান্ত তথ্য</strong>
          <p>
            প্রস্তুতিতে সামান্য পানি ব্যবহার করা হয়।
            এতে কাঠবাদাম, পেস্তাবাদাম, কাজুবাদাম
            ও আখরোট রয়েছে।
            বাদামে অ্যালার্জি থাকলে গ্রহণ করবেন না।
          </p>
        </aside>

        <div className={styles.actions}>
          <Link href="/our-kitchen">
            কীভাবে তৈরি হয় দেখুন &rarr;
          </Link>
          <Link href="/shop">
            প্যাকেজ বেছে নিন &rarr;
          </Link>
        </div>

      </div>
    </section>
  );
}