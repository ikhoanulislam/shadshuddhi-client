import Image from "next/image";
import Link from "next/link";
import {
  Package,
  CircleCheck,
  ArrowUpRight,
  Layers3
} from "lucide-react";
import styles from "./ProductExperience.module.css";

export default function ProductExperience() {
  return (
    <section
      id="product-experience"
      className={styles.section}
      aria-labelledby="experience-title"
    >
      <div className={styles.container}>
        <figure className={styles.visual}>
          <div className={styles.imageWrap}>
            <Image
              src="/images/products/hero.webp"
              alt="Energy Snack packet and jar packaging concept"
              fill
              sizes="(max-width: 800px) 100vw, 50vw"
              className={styles.image}
            />
          </div>
          <figcaption>
            প্যাকেট ও কৌটার ডেমো ডিজাইন
          </figcaption>
        </figure>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            MEET OUR FIRST CREATION
          </span>

          <h2 id="experience-title">
            একটি সৃষ্টি।
            <br />
            <span>দুইভাবে আপনার কাছে।</span>
          </h2>

          <p className={styles.description}>
            খেজুর, কিশমিশ ও বাদামের সমন্বয়ে তৈরি
            গোলাকার Energy Snack। আপনার পছন্দ অনুযায়ী
            প্যাকেট অথবা কৌটা বেছে নেওয়ার সুবিধা।
          </p>

          <div className={styles.features}>
            <article>
              <Package size={23} />
              <div>
                <h3>Packet Packaging</h3>
                <p>সঙ্গে রাখার জন্য প্যাকেটের পরিকল্পনা।</p>
              </div>
            </article>

            <article>
              <Layers3 size={23} />
              <div>
                <h3>Jar Packaging</h3>
                <p>কৌটায় একই Energy Snack।</p>
              </div>
            </article>

            <article>
              <CircleCheck size={23} />
              <div>
                <h3>Individual Wrapping</h3>
                <p>প্রতিটি পিস আলাদা ফয়েলে মোড়ানোর পরিকল্পনা।</p>
              </div>
            </article>
          </div>

          <div className={styles.actions}>
            <a href="#order" className={styles.primary}>
              প্যাকেজিং বেছে নিন
              <ArrowUpRight size={18} />
            </a>

            <Link href="/product" className={styles.secondary}>
              বিস্তারিত
            </Link>
          </div>

          <p className={styles.note}>
            চূড়ান্ত প্যাকেজিং ও মূল্য প্রকাশের অপেক্ষায়।
          </p>
        </div>
      </div>
    </section>
  );
}