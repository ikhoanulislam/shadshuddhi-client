"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ShoppingBag,
  X,
  Plus,
  Minus,
  Trash2,
  ArrowRight
} from "lucide-react";

import {
  useCart,
  changeQuantity,
  removeItem,
  itemKey,
  packageCount
} from "@/lib/cart";

import { product } from "@/data/product";
import styles from "./CartDrawer.module.css";

export default function CartDrawer() {
  const items = useCart();
  const dialog = useRef<HTMLDialogElement>(null);

  const count = items.reduce(
    (sum, item) => sum + packageCount(item), 0
  );

  function close() {
    dialog.current?.close();
  }

  return (
    <>
      <button
        type="button"
        className={styles.trigger}
        aria-label={`Shopping bag, ${count} packages`}
        onClick={() => dialog.current?.showModal()}
      >
        <ShoppingBag size={22} aria-hidden="true" />
        {count > 0 && (
          <span className={styles.count}>{count}</span>
        )}
      </button>

      <dialog
        ref={dialog}
        className={styles.drawer}
        aria-labelledby="cart-drawer-title"
        onClick={event => {
          if (event.target === event.currentTarget) {
            close();
          }
        }}
      >
        <div className={styles.panel}>
          <div className={styles.header}>
            <div>
              <p>SHADSHUDDHI</p>
              <h2 id="cart-drawer-title">
                আপনার Shopping Bag
              </h2>
            </div>

            <button
              type="button"
              onClick={close}
              aria-label="Close shopping bag"
              className={styles.iconButton}
            >
              <X size={22} />
            </button>
          </div>

          <div className={styles.body}>
            {items.length === 0 ? (
              <div className={styles.empty}>
                <ShoppingBag
                  size={48}
                  aria-hidden="true"
                />
                <h3>আপনার ব্যাগ এখনো খালি।</h3>
                <p>Energy Snack বেছে নিন।</p>

                <Link
                  href="/#quick-shop"
                  onClick={close}
                  className={styles.primary}
                >
                  Continue Shopping
                </Link>
              </div>
            ) : (
              items.map(item => {
                const key = itemKey(item);
                const image = product.images[
                  item.packaging === "packet" ? 1 : 2
                ];

                return (
                  <article
                    key={key}
                    className={styles.item}
                  >
                    <div className={styles.photo}>
                      <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        sizes="88px"
                        className={styles.image}
                      />
                    </div>

                    <div className={styles.details}>
                      <h3>Energy Snack</h3>

                      <p>
                        {item.packaging === "packet"
                          ? "Zipper Packet"
                          : "Premium Jar"}
                      </p>

                      <p>
                        {item.pack} ·
                        {" "}{packageCount(item)} packages
                      </p>

                      <div className={styles.quantity}>
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          disabled={item.quantity <= 1}
                          onClick={() =>
                            changeQuantity(
                              key, item.quantity - 1
                            )
                          }
                        >
                          <Minus size={16} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={item.quantity >= 20}
                          onClick={() =>
                            changeQuantity(
                              key, item.quantity + 1
                            )
                          }
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      aria-label={`Remove ${item.packaging} ${item.pack}`}
                      onClick={() => removeItem(key)}
                      className={styles.remove}
                    >
                      <Trash2 size={18} />
                    </button>
                  </article>
                );
              })
            )}
          </div>

          {items.length > 0 && (
            <div className={styles.summary}>
              <div className={styles.total}>
                <span>Total packages</span>
                <strong aria-live="polite">{count}</strong>
              </div>

              <p>মূল্য ও ডেলিভারি চার্জ প্রকাশিত হয়নি।</p>

              <Link
                href="/cart"
                onClick={close}
                className={styles.primary}
              >
                Review Bag & Checkout
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <button
                type="button"
                onClick={close}
                className={styles.continue}
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </dialog>
    </>
  );
}