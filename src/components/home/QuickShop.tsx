"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  ShoppingBag,
  Minus,
  Plus,
  CheckCircle2,
  ArrowRight
} from "lucide-react";

import { useCart, addItem } from "@/lib/cart";
import styles from "./QuickShop.module.css";

const options = [
  {
    id: "packet",
    name: "Zipper Packet",
    image: "/images/products/packet.webp"
  },
  {
    id: "jar",
    name: "Premium Jar",
    image: "/images/products/jar.webp"
  }
] as const;

type Packaging = typeof options[number]["id"];

export default function QuickShop() {
  const [packaging, setPackaging] =
    useState<Packaging>("packet");

  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  const cart = useCart();

  const existing = cart.find(item =>
    item.packaging === packaging &&
    item.pack === "single"
  )?.quantity ?? 0;

  const available = Math.max(0, 20 - existing);
  const canAdd = quantity <= available;

  function selectPackaging(value: Packaging) {
    setPackaging(value);
    setQuantity(1);
    setMessage("");
  }

  function updateQuantity(value: number) {
    setQuantity(Math.max(1, Math.min(20, value)));
    setMessage("");
  }

  function handleAdd() {
    if (!canAdd) return;

    addItem({
      packaging,
      pack: "single",
      quantity
    });

    setMessage(
      "Shopping Bag-এ যোগ হয়েছে।"
    );
  }

  return (
    <section
      id="quick-shop"
      className={`ss-section ${styles.section}`}
    >
      <div className="ss-container">

        <div className={styles.heading}>
          <span>QUICK SHOP</span>

          <h2 className="ss-heading">
            আপনার পছন্দের প্যাকেজিং বেছে নিন।
          </h2>

          <p>
            একটি Energy Snack, দুটি প্যাকেজিং অপশন।
          </p>
        </div>

        <div className={styles.layout}>

          <div
            className={styles.options}
            role="group"
            aria-label="প্যাকেজিং নির্বাচন"
          >
            {options.map(option => (
              <button
                key={option.id}
                type="button"
                aria-pressed={packaging === option.id}
                className={styles.option}
                onClick={() => selectPackaging(option.id)}
              >
                <div className={styles.imageFrame}>
                  <Image
                    src={option.image}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 45vw, 300px"
                    className={styles.image}
                  />
                </div>

                <span className={styles.optionName}>
                  {option.name}

                  {packaging === option.id && (
                    <CheckCircle2
                      size={20}
                      aria-hidden="true"
                    />
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className={styles.panel}>

            <span className={styles.brand}>
              SHADSHUDDHI
            </span>

            <h3>Energy Snack</h3>

            <p>
              খেজুর, কিশমিশ ও বাদামের সমন্বয়ে
              তৈরি গোলাকার স্ন্যাকস।
            </p>

            <div className={styles.quantityRow}>
              <div>
                <strong>Quantity</strong>
                <small>প্যাকেজের সংখ্যা</small>
              </div>

              <div
                className={styles.stepper}
                role="group"
                aria-label="প্যাকেজের সংখ্যা"
              >
                <button
                  type="button"
                  disabled={quantity <= 1}
                  aria-label="পরিমাণ কমান"
                  onClick={() =>
                    updateQuantity(quantity - 1)
                  }
                >
                  <Minus size={18} aria-hidden="true" />
                </button>

                <output aria-live="polite">
                  {quantity}
                </output>

                <button
                  type="button"
                  disabled={quantity >= available}
                  aria-label="পরিমাণ বাড়ান"
                  onClick={() =>
                    updateQuantity(quantity + 1)
                  }
                >
                  <Plus size={18} aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className={styles.price}>
              <span>মূল্য</span>
              <strong>শীঘ্রই প্রকাশিত হবে</strong>
            </div>

            <button
              type="button"
              className="ss-button ss-button-primary"
              disabled={!canAdd}
              onClick={handleAdd}
            >
              <ShoppingBag size={20} aria-hidden="true" />
              Add to Bag
            </button>

            {!canAdd && (
              <p className={styles.notice}>
                এই প্যাকেজিংয়ের জন্য Shopping Bag-এর
                সর্বোচ্চ সীমা ২০টি।
              </p>
            )}

            <div
              role="status"
              aria-live="polite"
              className={styles.status}
            >
              {message}
            </div>

            <Link
              href="/cart"
              className="ss-button ss-button-outline"
            >
              Shopping Bag দেখুন
              <ArrowRight size={18} aria-hidden="true" />
            </Link>

            <small className={styles.disclaimer}>
              প্যাকেজিংয়ের ছবি ডেমো।
              বর্তমানে এটি একটি shopping preview;
              বাস্তব অর্ডার গ্রহণ করা হচ্ছে না।
            </small>

          </div>
        </div>
      </div>
    </section>
  );
}