import { seo } from "@/data/seo";
import "./animations.css";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: seo.title,
    template: "%s | ShadShuddhi"
  },

  description: seo.description,

  applicationName: seo.name,

  keywords: seo.keywords,

  robots: {
    index: seo.launchReady,
    follow: seo.launchReady
  },

  openGraph: {
    type: "website",
    locale: seo.locale,
    siteName: seo.name,
    title: seo.title,
    description: seo.description,
    ...(seo.siteUrl
      ? {
          url: seo.siteUrl,
          images: [
            {
              url: new URL(
                seo.socialImage,
                seo.siteUrl
              ).toString(),
              alt: "ShadShuddhi Energy Snack"
            }
          ]
        }
      : {})
  },

  twitter: {
    card: seo.siteUrl
      ? "summary_large_image"
      : "summary",
    title: seo.title,
    description: seo.description,
    ...(seo.siteUrl
      ? {
          images: [
            new URL(
              seo.socialImage,
              seo.siteUrl
            ).toString()
          ]
        }
      : {})
  }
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

