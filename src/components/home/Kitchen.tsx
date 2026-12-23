"use client";

import { useState } from "react";
import {
  Flame,
  Blend,
  CookingPot,
  Circle,
  PackageCheck,
  ArrowLeft,
  ArrowRight
} from "lucide-react";
import styles from "./Kitchen.module.css";

const steps = [
  {
    title: "বাদাম প্রস্তুত",
    english: "Roasting",
    description: "কাঠবাদাম, পেস্তাবাদাম, কাজুবাদাম ও আখরোট হালকা ভেজে প্রস্তুত করা হয়।",
    detail: "ভাজার মাধ্যমে বাদামের স্বাদ ও সুগন্ধ ফুটিয়ে তোলা হয়।",
    icon: Flame
  },
  {
    title: "ফলের মিশ্রণ",
    english: "Blending",
    description: "খেজুর ও কিশমিশ সামান্য পানির সঙ্গে ব্লেন্ড করা হয়।",
    detail: "এই মিশ্রণ রেসিপির অন্যান্য উপকরণকে একত্রে ধরে রাখতে সাহায্য করে।",
    icon: Blend
  },
  {
    title: "সব উপকরণের সমন্বয়",
    english: "Mixing",
    description: "প্রস্তুত বাদাম ও ফলের মিশ্রণ একসঙ্গে মেশানো হয়।",
    detail: "ফলের কোমলতা ও বাদামের টেক্সচারের সমন্বয় তৈরি হয়।",
    icon: CookingPot
  },
  {
    title: "আকার ও আবরণ",
    english: "Shaping",
    description: "মিশ্রণ রোল করে পোস্তদানা দিয়ে আবরণ তৈরি করা হয় এবং গোলাকার পিসে কাটা হয়।",
    detail: "আমাদের Energy Snack-এর পরিচিত গোলাকার আকৃতি।",
    icon: Circle
  },
  {
    title: "ঠান্ডা করা ও প্যাকেজিং",
    english: "Finishing",
    description: "প্রস্তুত পিসগুলো ফ্রিজে রাখা হয়। আলাদা ফয়েলে মোড়ানো এবং প্যাকেট বা কৌটায় রাখার পরিকল্পনা রয়েছে।",
    detail: "চূড়ান্ত প্যাকেজিং ও সংরক্ষণ নির্দেশনা পরীক্ষাধীন।",
    icon: PackageCheck
  }
];

export default function Kitchen() {
  const [active, setActive] = useState(0);
  const step = steps[active];
  const Icon = step.icon;

  return (
    <section
      id="kitchen"
      className={styles.section}
      aria-labelledby="kitchen-title"
    >
      <div className={styles.container}>
        <div className={styles.heading}>
          <span className={styles.eyebrow}>
            BEHIND THE MAKING
          </span>
          <h2 id="kitchen-title">
            উপকরণ থেকে <span>আপনার কাছে।</span>
          </h2>
          <p>
            আমাদের Energy Snack রেসিপির পাঁচটি ধাপ।
          </p>
        </div>

        <div className={styles.layout}>
          <div
            className={styles.timeline}
            aria-label="প্রস্তুতির ধাপ"
          >
            {steps.map((item, index) => {
              const StepIcon = item.icon;

              return (
                <button
                  key={item.english}
                  type="button"
                  className={
                    active === index
                      ? styles.active
                      : styles.step
                  }
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <span className={styles.number}>
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <StepIcon size={22} />

                  <span className={styles.stepText}>
                    <strong>{item.title}</strong>
                    <small>{item.english}</small>
                  </span>

                  <ArrowRight size={17} />
                </button>
              );
            })}
          </div>

          <div className={styles.panel} aria-live="polite">
            <div key={active} className={styles.panelContent}>
              <div className={styles.visual}>
                <span className={styles.largeNumber}>
                  {String(active + 1).padStart(2, "0")}
                </span>
                <Icon size={100} strokeWidth={1.2} />
                <span className={styles.visualLabel}>
                  {step.english}
                </span>
              </div>

              <h3>{step.title}</h3>
              <p>{step.description}</p>

              <div className={styles.detail}>
                {step.detail}
              </div>
            </div>

            <div className={styles.controls}>
              <button
                type="button"
                aria-label="আগের ধাপ"
                disabled={active === 0}
                onClick={() =>
                  setActive((value) => Math.max(0, value - 1))
                }
              >
                <ArrowLeft size={20} />
              </button>

              <span>{active + 1} / {steps.length}</span>

              <button
                type="button"
                aria-label="পরবর্তী ধাপ"
                disabled={active === steps.length - 1}
                onClick={() =>
                  setActive((value) =>
                    Math.min(steps.length - 1, value + 1)
                  )
                }
              >
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>

        <p className={styles.note}>
          এটি আমাদের রেসিপির উপস্থাপনা।
          বাণিজ্যিক উৎপাদন ও সংরক্ষণ পদ্ধতি চূড়ান্ত করা হচ্ছে।
        </p>
      </div>
    </section>
  );
}