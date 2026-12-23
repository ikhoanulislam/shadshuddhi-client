import { seo } from "@/data/seo";

export default function StructuredData() {
  if (!seo.siteUrl || !seo.launchReady) {
    return null;
  }

  const data = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "Organization",
        "@id": `${seo.siteUrl}/#organization`,
        name: "ShadShuddhi",
        alternateName: "স্বাদশুদ্ধি",
        url: seo.siteUrl,
        slogan: "স্বাদে শুদ্ধতা"
      },
      {
        "@type": "WebSite",
        "@id": `${seo.siteUrl}/#website`,
        name: "ShadShuddhi",
        url: seo.siteUrl,
        inLanguage: "bn-BD",
        publisher: {
          "@id": `${seo.siteUrl}/#organization`
        }
      },
      {
        "@type": "Product",
        name: "Energy Snack",
        description:
          "খেজুর, কিশমিশ ও বাদামের সমন্বয়ে তৈরি গোলাকার স্ন্যাকস।",
        url: `${seo.siteUrl}/product`,
        brand: {
          "@type": "Brand",
          name: "ShadShuddhi"
        }
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data)
          .replace(/</g, "\\u003c")
      }}
    />
  );
}