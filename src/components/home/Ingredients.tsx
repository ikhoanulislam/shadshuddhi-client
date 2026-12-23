import Image from "next/image";
import { ingredientDetails } from "@/data/ingredient-details";
import { approvedIngredientPhotos } from "@/data/ingredient-photos";
import styles from "./Ingredients.module.css";

export default function Ingredients() {
  return (
    <section
      id="ingredients"
      className={`ss-section ${styles.section}`}
    >
      <div className="ss-container">

        <div className={styles.heading}>
          <span>WHAT GOES INSIDE</span>

          <h2 className="ss-heading">
            স্বাদের পেছনে সাতটি উপকরণ।
          </h2>

          <p className="ss-body">
            প্রতিটি উপকরণের রয়েছে নিজস্ব স্বাদ
            ও গঠনে আলাদা ভূমিকা।
          </p>
        </div>

        <ul className={styles.grid}>
          {ingredientDetails.map(item => (
            <li key={item.id} className={styles.card}>

              {approvedIngredientPhotos.includes(item.id) && (
                <div className={styles.imageFrame}>
                  <Image
                    src={item.image}
                    alt={item.english}
                    fill
                    sizes="(max-width: 640px) 42vw, 220px"
                    className={styles.image}
                  />
                </div>
              )}

              <h3>{item.name}</h3>
              <span>{item.english}</span>
              <p>{item.description}</p>

            </li>
          ))}
        </ul>

        <aside className={styles.note}>
          প্রস্তুতিতে সামান্য পানি ব্যবহার করা হয়।
          এতে কাঠবাদাম, পেস্তাবাদাম, কাজুবাদাম
          ও আখরোট রয়েছে।
          বাদামে অ্যালার্জি থাকলে গ্রহণ করবেন না।
        </aside>

      </div>
    </section>
  );
}