import Link from "next/link";
import Image from "next/image";
import styles from "./ExploreHub.module.css";

const cards = [
    {
        "title":  "Our Ingredients",
        "description":  "Explore what goes inside.",
        "href":  "/ingredients",
        "image":  "/images/ingredients/almonds-natural.webp"
    },
    {
        "title":  "Our Kitchen",
        "description":  "Discover how we make it.",
        "href":  "/our-kitchen",
        "image":  "/images/food-science/roasting.webp"
    },
    {
        "title":  "Our Story",
        "description":  "Meet the people behind the brand.",
        "href":  "/our-story",
        "image":  "/images/founders/founders.webp"
    },
    {
        "title":  "Lifestyle",
        "description":  "Find your everyday snack moment.",
        "href":  "/lifestyle",
        "image":  "/images/lifestyle/study.webp"
    }
];

export default function ExploreHub() {
  return (
    <section className={[styles.section, styles.editorial].join(" ")} id="explore">
      <header className={styles.header}>
        <span>DISCOVER MORE</span>
        <h2>Explore ShadShuddhi</h2>
      </header>

      <div className={styles.grid}>
        {cards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
            className={styles.card}
          >
            <div className={styles.visual}>
              {card.image && (
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(max-width: 767px) 50vw, 25vw"
                />
              )}
            </div>

            <div className={styles.content}>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span>Explore &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}