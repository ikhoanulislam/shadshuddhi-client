"use client";

import { useState } from "react";
import {
  Flame,
  Blend,
  Circle,
  Layers,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

import styles from "./FoodScience.module.css";

const steps = [
  {
    name: "Roasting",
    title: "বাদাম ভাজা",
    icon: Flame,
    description:
      "বাদাম ভাজার মাধ্যমে এর স্বতন্ত্র সুবাস ও স্বাদ ফুটিয়ে তোলা হয়।"
  },
  {
    name: "Binding",
    title: "ফলের পেস্ট",
    icon: Blend,
    description:
      "খেজুর, কিশমিশ ও সামান্য পানির পেস্ট বাদামের টুকরোগুলোকে একত্রে ধরে রাখে।"
  },
  {
    name: "Texture",
    title: "স্ন্যাকসের গঠন",
    icon: Circle,
    description:
      "ফলের পেস্ট ও বাদামের টুকরোর সমন্বয়ে গোলাকার, চ্যাপ্টা স্ন্যাকস তৈরি করা হয়।"
  },
  {
    name: "Coating",
    title: "পোস্তদানার আবরণ",
    icon: Layers,
    description:
      "ছোট পোস্তদানা দিয়ে স্ন্যাকসের চারপাশে সূক্ষ্ম আবরণ দেওয়া হয়।"
  }
];

export default function FoodScience() {
  const [active, setActive] = useState(0);

  const step = steps[active];
  const Icon = step.icon;

  return (
    <section
      id="food-science"
      className={`ss-section ${styles.section}`}
    >
      <div className={`ss-container ${styles.layout}`}>

        <div className={styles.intro}>
          <span>FOOD SCIENCE</span>

          <h2 className="ss-heading">
            কীভাবে তৈরি হয় এই স্বাদ?
          </h2>

          <p className="ss-body">
            উপকরণের স্বাদ, গঠন ও প্রস্তুতপ্রণালীর
            সমন্বয়েই তৈরি Energy Snack।
          </p>

          <small>
            পুষ্টিমান ও সংরক্ষণকাল যাচাইয়ের
            পর প্রকাশ করা হবে।
          </small>
        </div>

        <div className={styles.experience}>

          <div
            className={styles.options}
            role="group"
            aria-label="প্রস্তুতপ্রণালী নির্বাচন"
          >
            {steps.map((item, index) => (
              <button
                type="button"
                key={item.name}
                aria-pressed={active === index}
                onClick={() => setActive(index)}
              >
                <item.icon size={22} aria-hidden="true" />
                {item.name}
              </button>
            ))}
          </div>

          <div className={styles.panel}>

            <Icon
              key={step.name}
              className={styles.icon}
              size={64}
              aria-hidden="true"
            />

            <div aria-live="polite">
              <span>STEP 0{active + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>

            <div
              className={styles.progress}
              aria-hidden="true"
            >
              {steps.map((item, index) => (
                <span
                  key={item.name}
                  data-complete={index <= active}
                />
              ))}
            </div>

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

            <span>{active + 1} / {steps.length}</span>

            <button
              type="button"
              disabled={active === steps.length - 1}
              onClick={() => setActive(active + 1)}
              aria-label="পরের ধাপ"
            >
              <ChevronRight aria-hidden="true" />
            </button>

          </div>
        </div>
      </div>
    </section>
  );
}