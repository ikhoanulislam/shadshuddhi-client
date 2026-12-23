import Link from "next/link";
import {
  MapPin,
  Mail,
  Phone,
  ArrowUpRight
} from "lucide-react";

import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaTiktok,
  FaWhatsapp
} from "react-icons/fa";

import BrandLogo from "@/components/brand/BrandLogo";
import { contact } from "@/data/contact";
import styles from "./Footer.module.css";

const exploreLinks = [
  { name: "Energy Snack", href: "/product" },
  { name: "আমাদের গল্প", href: "/#our-story" },
  { name: "উপকরণ", href: "/#ingredients" },
  { name: "প্রস্তুতপ্রণালী", href: "/#kitchen" },
  { name: "প্যাকেজিং বেছে নিন", href: "/#quick-shop" }
];

const supportLinks = [
  { name: "সাধারণ প্রশ্ন", href: "/#faq" },
  { name: "যোগাযোগ", href: "/contact" },
  { name: "Shopping Bag", href: "/cart" },
  { name: "Delivery & Returns", href: "/delivery-returns" }
];

const legalLinks = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
  { name: "Image Credits", href: "/image-credits" }
];

function safeSocialUrl(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url.href : "";
  } catch {
    return "";
  }
}

export default function Footer() {
  const socials = [
    {
      name: "Facebook",
      href: safeSocialUrl(contact.facebook),
      icon: FaFacebookF
    },
    {
      name: "Instagram",
      href: safeSocialUrl(contact.instagram),
      icon: FaInstagram
    },
    {
      name: "YouTube",
      href: safeSocialUrl(contact.youtube),
      icon: FaYoutube
    },
    {
      name: "TikTok",
      href: safeSocialUrl(contact.tiktok),
      icon: FaTiktok
    },
    {
      name: "WhatsApp",
      href: safeSocialUrl(contact.whatsapp),
      icon: FaWhatsapp
    }
  ];

  const hasSocials = socials.some(item => item.href);

  return (
    <footer
      data-site-footer
      className={styles.footer}
    >
      <div className="ss-container">

        <div className={styles.main}>

          <div className={styles.brand}>
            <BrandLogo variant="dark" />

            <p>
              পরিচিত উপকরণ।
              স্বাদের নতুন অভিজ্ঞতা।
            </p>

            <strong className={styles.motto}>
              স্বাদে শুদ্ধতা
            </strong>

            <div className={styles.location}>
              <MapPin size={18} aria-hidden="true" />
              <span>{contact.country || "Bangladesh"}</span>
            </div>
          </div>

          <nav aria-label="Footer product navigation">
            <h2>Explore</h2>

            <ul>
              {exploreLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Footer customer support">
            <h2>Customer Support</h2>

            <ul>
              {supportLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className={styles.connect}>
            <h2>Stay Connected</h2>

            <div className={styles.socials}>
              {socials.map(item => {
                const Icon = item.icon;

                return item.href ? (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.name}
                    className={styles.social}
                  >
                    <Icon aria-hidden="true" />
                  </a>
                ) : (
                  <span
                    key={item.name}
                    className={`${styles.social} ${styles.inactive}`}
                    aria-hidden="true"
                  >
                    <Icon />
                  </span>
                );
              })}
            </div>

            {!hasSocials && (
              <small>
                Official social links প্রকাশের অপেক্ষায়।
              </small>
            )}

            {contact.email && (
              <a
                className={styles.contact}
                href={`mailto:${contact.email}`}
              >
                <Mail size={18} aria-hidden="true" />
                {contact.email}
              </a>
            )}

            {contact.phone && (
              <a
                className={styles.contact}
                href={`tel:${contact.phone}`}
              >
                <Phone size={18} aria-hidden="true" />
                {contact.phone}
              </a>
            )}

            <Link
              href="/contact"
              className={styles.contactLink}
            >
              আমাদের সঙ্গে যোগাযোগ করুন
              <ArrowUpRight
                size={16}
                aria-hidden="true"
              />
            </Link>
          </div>

        </div>

        <div className={styles.bottom}>

          <p>
            © 2026 ShadShuddhi.
            All rights reserved.
          </p>

          <nav aria-label="Legal information">
            <ul>
              {legalLinks.map(item => (
                <li key={item.href}>
                  <Link href={item.href}>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

        </div>

      </div>
    </footer>
  );
}