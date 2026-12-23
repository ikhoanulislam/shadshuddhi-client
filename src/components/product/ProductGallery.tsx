"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  X
} from "lucide-react";

import { productGallery } from "@/data/product-gallery";
import styles from "./ProductGallery.module.css";

export default function ProductGallery() {
  const [active, setActive] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);

  const count = productGallery.length;
  const image = productGallery[active];

  function move(direction: number) {
    setActive(index =>
      (index + direction + count) % count
    );
  }

  return (
    <div
      className={styles.gallery}
      aria-label="Energy Snack product gallery"
      onKeyDown={event => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          move(-1);
        }

        if (event.key === "ArrowRight") {
          event.preventDefault();
          move(1);
        }
      }}
    >
      <div className={styles.stage}>

        <Image
          key={image.src}
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={styles.mainImage}
        />

        <span className={styles.demo}>
          Product concept
        </span>

        <button
          type="button"
          className={styles.expand}
          aria-label="ছবি বড় করে দেখুন"
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 size={20} aria-hidden="true" />
        </button>

        {count > 1 && (
          <>
            <button
              type="button"
              className={`${styles.arrow} ${styles.previous}`}
              aria-label="আগের ছবি"
              onClick={() => move(-1)}
            >
              <ChevronLeft aria-hidden="true" />
            </button>

            <button
              type="button"
              className={`${styles.arrow} ${styles.next}`}
              aria-label="পরের ছবি"
              onClick={() => move(1)}
            >
              <ChevronRight aria-hidden="true" />
            </button>
          </>
        )}

        <span className={styles.counter}>
          {active + 1} / {count}
        </span>

      </div>

      <div className={styles.thumbnails}>
        {productGallery.map((item, index) => (
          <button
            type="button"
            key={item.src}
            aria-pressed={active === index}
            aria-label={`${item.label} দেখুন`}
            className={styles.thumbnail}
            onClick={() => setActive(index)}
          >
            <span className={styles.thumbnailImage}>
              <Image
                src={item.src}
                alt=""
                fill
                sizes="120px"
              />
            </span>

            <span>{item.label}</span>
          </button>
        ))}
      </div>

      <p className={styles.caption} aria-live="polite">
        {image.label} — ডেমো পণ্য ও প্যাকেজিং ভিজ্যুয়াল।
      </p>

      <dialog
        ref={dialog}
        className={styles.dialog}
        aria-label="Product image preview"
      >
        <button
          type="button"
          className={styles.close}
          aria-label="ছবি বন্ধ করুন"
          onClick={() => dialog.current?.close()}
        >
          <X aria-hidden="true" />
        </button>

        <div className={styles.fullImage}>
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="90vw"
          />
        </div>

        {count > 1 && (
          <div className={styles.dialogActions}>
            <button
              type="button"
              onClick={() => move(-1)}
            >
              Previous
            </button>

            <span>{active + 1} / {count}</span>

            <button
              type="button"
              onClick={() => move(1)}
            >
              Next
            </button>
          </div>
        )}
      </dialog>
    </div>
  );
}