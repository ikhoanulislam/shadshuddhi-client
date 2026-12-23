import Image from "next/image";
import Link from "next/link";

import {
  BookOpen,
  Laptop,
  Coffee,
  ArrowRight
} from "lucide-react";

import { approvedLifestylePhotos } from "@/data/lifestyle-photos";
import styles from "./LifestyleCampaign.module.css";

const moments = [
  {
    id: "study",
    label: "STUDY BREAK",
    title: "পড়াশোনার ফাঁকে",
    description:
      "বই, খাতা আর ছোট্ট একটি snack break।",
    icon: BookOpen
  },
  {
    id: "work",
    label: "WORK BREAK",
    title: "কাজের বিরতিতে",
    description:
      "ব্যস্ত কাজের মাঝে নিজের জন্য একটু সময়।",
    icon: Laptop
  },
  {
    id: "tea",
    label: "TEA TIME",
    title: "বিকেলের আড্ডায়",
    description:
      "এক কাপ চায়ের সঙ্গে স্বাদের ছোট্ট আনন্দ।",
    icon: Coffee
  }
];

export default function LifestyleCampaign() {
  return (
    <section
      id="shop"
      className={`ss-section ${styles.section}`}
    >
      <div className="ss-container">

        <div className={styles.heading}>

          <span>
            A LITTLE MOMENT FOR YOURSELF
          </span>

          <h2 className="ss-heading">
            ব্যস্ত দিনের মাঝে,
            <br />
            একটু স্বাদশুদ্ধি।
          </h2>

          <p className="ss-body">
            দিনের ছোট্ট বিরতিগুলো হোক
            স্বাদের আনন্দে ভরা।
          </p>

        </div>

        <div className={styles.grid}>

          {moments.map(moment => {
            const Icon = moment.icon;

            const hasPhoto =
              approvedLifestylePhotos.includes(moment.id);

            return (
              <article
                key={moment.id}
                className={styles.card}
              >

                {hasPhoto ? (
                  <figure className={styles.visual}>

                    <div className={styles.imageFrame}>
                      <Image
                        src={`/images/lifestyle/${moment.id}.webp`}
                        alt={`${moment.title} - lifestyle concept`}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className={styles.image}
                      />
                    </div>

                    <figcaption>
                      লাইফস্টাইল ডেমো ভিজ্যুয়াল
                    </figcaption>

                  </figure>
                ) : (
                  <div
                    className={styles.illustration}
                    aria-hidden="true"
                  >
                    <Icon size={52} />
                  </div>
                )}

                <div className={styles.content}>

                  <span>{moment.label}</span>

                  <h3>{moment.title}</h3>

                  <p>{moment.description}</p>

                </div>

              </article>
            );
          })}

        </div>

        <div className={styles.cta}>

          <Link
            href="/#order"
            className="ss-button ss-button-dark"
          >
            Energy Snack বেছে নিন
            <ArrowRight size={19} aria-hidden="true" />
          </Link>

          <span>স্বাদে শুদ্ধতা</span>

        </div>

      </div>
    </section>
  );
}