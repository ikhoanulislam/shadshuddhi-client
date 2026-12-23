"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";

import BrandLogo from "@/components/brand/BrandLogo";
import CartDrawer from "@/components/commerce/CartDrawer";

import styles from "./Navbar.module.css";

const links = [
  { label: "হোম", href: "/" },
  { label: "আমাদের গল্প", href: "/#our-story" },
  { label: "উপকরণ", href: "/#ingredients" },
  { label: "রান্নাঘর", href: "/#kitchen" },
  { label: "পণ্য", href: "/product" }
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    }

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener(
        "keydown", handleEscape
      );
    };
  }, [open]);

  return (
    <header
      data-site-navbar
      className={styles.header}
    >
      <div className={styles.inner}>

        <BrandLogo />

        <nav
          className={styles.desktop}
          aria-label="প্রধান নেভিগেশন"
        >
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <CartDrawer />

          <Link
            href="/#order"
            className={styles.shop}
            onClick={() => setOpen(false)}
          >
            অর্ডার প্রিভিউ
            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </Link>

          <button
            ref={toggle}
            type="button"
            className={styles.toggle}
            aria-label={
              open ? "মেনু বন্ধ করুন" : "মেনু খুলুন"
            }
            aria-expanded={open}
            aria-controls="ss-mobile-nav"
            onClick={() => setOpen(value => !value)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      <nav
        id="ss-mobile-nav"
        hidden={!open}
        className={styles.mobile}
        aria-label="মোবাইল নেভিগেশন"
      >
        {[
          ...links,
          { label: "সাধারণ প্রশ্ন", href: "/#faq" },
          { label: "যোগাযোগ", href: "/contact" },
          { label: "অর্ডার প্রিভিউ", href: "/#order" }
        ].map(link => (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
          >
            {link.label}
            <ArrowUpRight
              size={16}
              aria-hidden="true"
            />
          </Link>
        ))}
      </nav>
    </header>
  );
}