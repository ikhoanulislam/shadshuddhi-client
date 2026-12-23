import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import ProductGallery from "@/components/product/ProductGallery";
import styles from "./ProductExperience.module.css";

const details = [
  "খেজুর, কিশমিশ ও বাদামের সমন্বয়",
  "গোলাকার ও চ্যাপ্টা স্ন্যাকস",
  "আলাদা সিলভার ফয়েল র‍্যাপিংয়ের পরিকল্পনা",
  "Zipper Packet ও Premium Jar"
];

export default function ProductExperience() {
  return (
    <section
      id="product-experience"
      className={`ss-section ${styles.section}`}
    >
      <div className={`ss-container ${styles.layout}`}>

        <ProductGallery />

        <div className={styles.content}>

          <span className={styles.eyebrow}>
            MEET OUR PRODUCT
          </span>

          <h2 className="ss-heading">
            Energy Snack
          </h2>

          <p className="ss-body">
            একটি পণ্য। দুটি প্যাকেজিং।
            প্রতিদিনের ছোট্ট বিরতিতে স্বাদের আনন্দ।
          </p>

          <ul>
            {details.map(detail => (
              <li key={detail}>
                <CheckCircle2
                  size={19}
                  aria-hidden="true"
                />
                <span>{detail}</span>
              </li>
            ))}
          </ul>

          <Link
            href="/#order"
            className="ss-button ss-button-primary"
          >
            প্যাকেজিং বেছে নিন
            <ArrowRight size={18} aria-hidden="true" />
          </Link>

          <small>
            মূল্য, ওজন, প্যাকের পরিমাণ ও সংরক্ষণকাল
            চূড়ান্তকরণের পর প্রকাশ করা হবে।
          </small>

        </div>
      </div>
    </section>
  );
}