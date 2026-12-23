import type { Metadata } from "next";

export function createBrandMetadata(
  siteUrl: string | null,
  launchReady: boolean
): Metadata {
  const title =
    "ShadShuddhi | স্বাদশুদ্ধি — Energy Snack";

  const description =
    "খেজুর, কিশমিশ ও বাদামের সমন্বয়ে তৈরি গোলাকার Energy Snack। স্বাদে শুদ্ধতা।";

  const canIndex = Boolean(siteUrl && launchReady);

  return {
    ...(siteUrl
      ? { metadataBase: new URL(siteUrl) }
      : {}),

    title: {
      default: title,
      template: "%s | ShadShuddhi"
    },

    description,

    applicationName: "ShadShuddhi",

    keywords: [
      "ShadShuddhi",
      "স্বাদশুদ্ধি",
      "Energy Snack",
      "Dates and Nuts Snack"
    ],

    robots: {
      index: canIndex,
      follow: canIndex
    },

    openGraph: {
      type: "website",
      locale: "bn_BD",
      siteName: "ShadShuddhi",
      title,
      description,

      ...(siteUrl
        ? {
            url: siteUrl,
            images: [
              {
                url: "/images/products/hero.webp",
                alt: "Energy Snack packet and jar packaging demo"
              }
            ]
          }
        : {})
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,

      ...(siteUrl
        ? {
            images: ["/images/products/hero.webp"]
          }
        : {})
    }
  };
}