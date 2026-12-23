"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";

const questions = [
  {
    question: "Energy Snack কী?",
    answer: "এটি বাদাম, খেজুর, কিশমিশ ও পোস্তদানা দিয়ে তৈরি আমাদের প্রথম স্ন্যাকস।",
  },
  {
    question: "কী কী উপকরণ ব্যবহার করা হয়?",
    answer: "কাঠবাদাম, পেস্তাবাদাম, কাজুবাদাম, আখরোট, খেজুর, কিশমিশ, পোস্তদানা ও পানি।",
  },
  {
    question: "আলাদা চিনি বা তেল যোগ করা হয় কি?",
    answer: "বর্তমান রেসিপিতে আলাদা চিনি বা তেল যোগ করা হয় না। তবে খেজুর ও কিশমিশে প্রাকৃতিকভাবে চিনি রয়েছে।",
  },
  {
    question: "বাদামে অ্যালার্জি থাকলে খেতে পারব?",
    answer: "না। এই পণ্যে কাঠবাদাম, পেস্তাবাদাম, কাজুবাদাম ও আখরোট রয়েছে। এসব বাদামে অ্যালার্জি থাকলে পণ্যটি এড়িয়ে চলুন।",
  },
  {
    question: "কতদিন সংরক্ষণ করা যাবে?",
    answer: "Shelf-life ও storage condition যাচাই করার পর চূড়ান্ত সংরক্ষণ নির্দেশনা প্রকাশ করা হবে।",
  },
  {
    question: "পণ্যের দাম কত?",
    answer: "চূড়ান্ত মূল্য নির্ধারণের কাজ চলছে। Launch-এর আগে মূল্য প্রকাশ করা হবে।",
  },
  {
    question: "ডেলিভারি ও পেমেন্ট কীভাবে হবে?",
    answer: "ডেলিভারি এলাকা, চার্জ এবং পেমেন্ট পদ্ধতি Launch-এর আগে জানানো হবে।",
  },
  {
    question: "কীভাবে অর্ডার করব?",
    answer: "বর্তমানে Checkout Preview ব্যবহার করে অর্ডার প্রক্রিয়াটি দেখতে পারবেন। Launch-এর পর অর্ডার গ্রহণ শুরু হবে।",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" className="bg-[#F7F8F4] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-neutral-600">
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            আপনার কিছু প্রশ্ন?
          </h2>
          <p className="mt-4 text-neutral-600">
            স্বচ্ছতার সঙ্গে উত্তর দিতে চাই।
          </p>
        </div>

        <div className="divide-y divide-neutral-200">
          {questions.map((item, index) => (
            <div key={item.question}>
              <button
                type="button"
                aria-expanded={open === index}
                aria-controls={`faq-answer-${index}`}
                onClick={() => setOpen(open === index ? null : index)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-semibold"
              >
                {item.question}
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EFF9E5]">
                  {open === index ? <Minus size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
                </span>
              </button>

              <div
                id={`faq-answer-${index}`}
                hidden={open !== index}
                className="pb-5 pr-10 text-sm leading-relaxed text-neutral-600"
              >
                {item.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
