import "./animations.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShadShuddhi | স্বাদে শুদ্ধতা",
  description: "স্বাদশুদ্ধি — খেজুর, কিশমিশ ও বাদামের Energy Snack। প্যাকেট ও কৌটার ডেমো এবং আমাদের গল্প।",
  applicationName: "ShadShuddhi",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  twitter: { card: "summary", title: "ShadShuddhi | স্বাদে শুদ্ধতা", description: "Energy Snack — আমাদের প্রথম সৃষ্টি।" },
  openGraph: { title: "ShadShuddhi | স্বাদে শুদ্ধতা", description: "Energy Snack — আমাদের প্রথম সৃষ্টি।", type: "website", locale: "bn_BD" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn-BD">
      <body><a href="#main-content" className="ss-skip">মূল অংশে যান</a>{children}</body>
    </html>
  );
}

