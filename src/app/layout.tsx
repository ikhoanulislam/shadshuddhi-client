import MobileNavigation from "@/components/layout/MobileNavigation";
import { createBrandMetadata } from "@/lib/brand-metadata";
import "../styles/commerce.css";
import "../styles/navbar-polish.css";
import "../styles/design-utilities.css";
import "../styles/design-tokens.css";
import "./unified-motion.css";
import UnifiedMotion from "@/components/motion/UnifiedMotion";
import { seo } from "@/data/seo";
import "./animations.css";
import "./globals.css";
import "../styles/responsive.css";

export const metadata = createBrandMetadata(seo.siteUrl, seo.launchReady);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn-BD">
      <body><a href="#main-content" className="ss-skip">মূল অংশে যান</a><UnifiedMotion />{children}<MobileNavigation /></body>
    </html>
  );
}

