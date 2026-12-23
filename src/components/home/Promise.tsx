"use client";

import { motion, useReducedMotion } from "motion/react";
import { Leaf, HeartHandshake, ShieldCheck, ListChecks } from "lucide-react";

const promises = [
  {
    icon: Leaf,
    title: "পরিচিত উপকরণ",
    description: "বাদাম, খেজুর, কিশমিশ ও পরিচিত খাদ্য উপকরণে আমাদের রেসিপি।",
  },
  {
    icon: ListChecks,
    title: "উপকরণে স্বচ্ছতা",
    description: "আমাদের রেসিপিতে কী থাকছে, তা আপনার জানার অধিকার রয়েছে।",
  },
  {
    icon: HeartHandshake,
    title: "যত্নের প্রতিশ্রুতি",
    description: "প্রতিটি ধাপে যত্ন ও দায়িত্বশীলতাকে গুরুত্ব দিতে চাই।",
  },
  {
    icon: ShieldCheck,
    title: "অতিরঞ্জিত দাবি নয়",
    description: "যাচাই করা তথ্য দিয়েই আপনার বিশ্বাস অর্জন করতে চাই।",
  },
];

export default function Promise() {
  const reduced = useReducedMotion();

  return (
    <section id="promise" className="bg-[#F7F8F4] px-5 py-16 md:py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-10 text-center">
          <p className="mb-3 text-xs font-bold tracking-[0.25em] text-neutral-600">
            WHAT WE BELIEVE IN
          </p>
          <h2 className="text-3xl font-bold text-black md:text-5xl">
            শুধু খাবার নয়।
            <span className="mt-2 block">একটি বিশ্বাসের সম্পর্ক।</span>
          </h2>
          <p className="mt-4 text-neutral-600">
            আপনার বিশ্বাসই আমাদের সবচেয়ে বড় অর্জন।
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {promises.map((item, index) => (
            <motion.article
              key={item.title}
              initial={reduced ? false : { opacity: 1, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: reduced ? 0 : index * 0.08 }}
              className="rounded-2xl border border-neutral-200 bg-white p-6 transition-shadow hover:shadow-md"
            >
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EFF9E5] text-black">
                <item.icon size={24} />
              </div>
              <h3 className="mb-3 text-xl font-bold">{item.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-600">
                {item.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
