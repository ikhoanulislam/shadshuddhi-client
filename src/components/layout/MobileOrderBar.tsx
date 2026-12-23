"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ShoppingBag } from "lucide-react";

import styles from "./MobileOrderBar.module.css";

export default function MobileOrderBar() {
  const pathname = usePathname();
  const [hideBar, setHideBar] = useState(false);

  useEffect(() => {
    if (pathname !== "/") return;

    const targets = [
      document.getElementById("quick-shop"),
      document.getElementById("order"),
      document.querySelector("footer")
    ].filter((item): item is HTMLElement =>
      item instanceof HTMLElement
    );

    const visible = new Set<Element>();

    const observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            visible.add(entry.target);
          } else {
            visible.delete(entry.target);
          }
        }

        setHideBar(visible.size > 0);
      },
      { threshold: 0 }
    );

    targets.forEach(target => observer.observe(target));

    return () => observer.disconnect();
  }, [pathname]);

  if (pathname !== "/" || hideBar) {
    return null;
  }

  return (
    <aside
      className={styles.bar}
      aria-label="দ্রুত প্যাকেজিং নির্বাচন"
    >
      <div className={styles.content}>
        <strong>Energy Snack</strong>
        <span>Packet অথবা Jar</span>
      </div>

      <Link href="/#quick-shop" className={styles.action}>
        <ShoppingBag size={19} aria-hidden="true" />
        বেছে নিন
      </Link>
    </aside>
  );
}