"use client";

import Image from "next/image";
import { useState } from "react";
import {
  Flame, Blend, CookingPot, Circle,
  Snowflake, Package, ChevronLeft, ChevronRight
} from "lucide-react";

import { kitchenSteps } from "@/data/kitchen";
import styles from "./Kitchen.module.css";

const icons = [
  Flame, Blend, CookingPot,
  Circle, Snowflake, Package
];

export default function Kitchen() {
  const [active, setActive] = useState(0);

  const step = kitchenSteps[active];
  const Icon = icons[active];

  return (
    <section
      id="kitchen"
      className={`ss-section ${styles.section}`}
    >
      <div className="ss-container">

        <div className={styles.heading}>
          <span>BEHIND THE KITCHEN</span>

          <h2 className="ss-heading">
            যত্নের প্রতিটি ধাপ।
          </h2>

          <p>
            উপকরণ থেকে Energy Snack —
            আমাদের প্রস্তুতপ্রণালীর গল্প।
          </p>
        </div>

        <div className={styles.timeline}
          role="group"
          aria-label="প্রস্তুতির ধাপ নির্বাচন"
        >
          {kitchenSteps.map((item, index) => {
            const StepIcon = icons[index];

            return (
              <button
                type="button"
                key={item.id}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <StepIcon size={24} aria-hidden="true" />
                <span>{item.title}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.experience}>

          <figure className={styles.visual}>
            <div className={styles.imageFrame}>
              {step.image ? (
                <Image
                  key={step.id}
                  src={step.image}
                  alt={`${step.name} - preparation concept`}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                  className={styles.image}
                />
              ) : (
                <div className={styles.placeholder}>
                  <Icon size={84} aria-hidden="true" />
                </div>
              )}
            </div>

            <figcaption>
              প্রস্তুতপ্রণালীর ডেমো ভিজ্যুয়াল
            </figcaption>
          </figure>

          <div className={styles.content}>

            <div aria-live="polite">
              <span className={styles.step}>
                STEP 0{active + 1}
              </span>

              <h3>{step.name}</h3>
              <p>{step.description}</p>
            </div>

            <div
              className={styles.progress}
              role="progressbar"
              aria-label="প্রস্তুতির ধাপ"
              aria-valuemin={0}
              aria-valuemax={kitchenSteps.length}
              aria-valuenow={active + 1}
            >
              <div style={{
                width: `${(active + 1) / kitchenSteps.length * 100}%`
              }} />
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                disabled={active === 0}
                onClick={() => setActive(active - 1)}
                aria-label="আগের ধাপ"
              >
                <ChevronLeft aria-hidden="true" />
              </button>

              <span>
                {active + 1} / {kitchenSteps.length}
              </span>

              <button
                type="button"
                disabled={active === kitchenSteps.length - 1}
                onClick={() => setActive(active + 1)}
                aria-label="পরের ধাপ"
              >
                <ChevronRight aria-hidden="true" />
              </button>
            </div>

          </div>
        </div>

        <p className={styles.note}>
          এটি বর্তমান রেসিপি ও প্যাকেজিং পরিকল্পনার
          উপস্থাপনা। বাণিজ্যিক উৎপাদন, খাদ্য নিরাপত্তা
          ও সংরক্ষণকাল যাচাই করা বাকি।
        </p>

      </div>
    </section>
  );
}