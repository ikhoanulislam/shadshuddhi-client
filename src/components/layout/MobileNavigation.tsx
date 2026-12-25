"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  House,
  ShoppingBag,
  Compass,
  Heart,
  ShoppingCart,
} from "lucide-react";

import styles from "./MobileNavigation.module.css";

const items = [
  { label: "Home", href: "/", icon: House },
  { label: "Shop", href: "/shop", icon: ShoppingBag },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Story", href: "/our-story", icon: Heart },
  { label: "Order", href: "/order", icon: ShoppingCart },
];

export default function MobileNavigation() {
  const pathname = usePathname();

  if (
    pathname.startsWith("/checkout") ||
    pathname.startsWith("/cart")
  ) {
    return null;
  }

  return (
    <nav
      className={styles.navigation}
      aria-label="Mobile navigation"
    >
      {items.map(({ label, href, icon: Icon }) => {
        const active =
          pathname === href ||
          (href === "/shop" && pathname === "/product") ||
          (href === "/explore" &&
            ["/ingredients", "/our-kitchen", "/lifestyle"]
              .includes(pathname));

        return (
          <Link
            key={href}
            href={href}
            aria-current={active ? "page" : undefined}
            className={`${styles.item} ${
              active ? styles.active : ""
            }`}
          >
            <span className={styles.icon}>
              <Icon size={21} strokeWidth={1.8} />
            </span>
            <span>{label}</span>
          </Link>
        );
      })}
    </nav>
  );
}