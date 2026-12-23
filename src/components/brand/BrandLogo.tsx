import Link from "next/link";
import styles from "./BrandLogo.module.css";

type BrandLogoProps = {
  variant?: "light" | "dark";
};

export default function BrandLogo({
  variant = "light"
}: BrandLogoProps) {
  return (
    <Link
      href="/"
      className={`${styles.logo} ${styles[variant]}`}
      aria-label="ShadShuddhi — হোম"
    >
      <svg
        viewBox="0 0 48 48"
        className={styles.mark}
        aria-hidden="true"
        focusable="false"
      >
        <rect
          width="48"
          height="48"
          rx="13"
          fill="#B7F56B"
        />
        <path
          d="M14 34C9 23 20 11 36 10C37 26 28 36 14 34Z"
          fill="#42632C"
        />
        <path
          d="M12 38Q22 23 32 16"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>

      <span className={styles.wordmark}>
        <span className={styles.bangla}>
          স্বাদশুদ্ধি
        </span>
        <span className={styles.english}>
          SHADSHUDDHI
        </span>
      </span>
    </Link>
  );
}