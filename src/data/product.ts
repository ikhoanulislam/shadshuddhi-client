export const product = {
  id: "energy-snack",
  name: "Energy Snack",
  brand: "ShadShuddhi",
  description: "খেজুর, কিশমিশ ও বাদামের সমন্বয়ে তৈরি গোলাকার স্ন্যাকস।",
  launchReady: false,
  unitPrice: null as number | null,
  images: [
    { src: "/images/products/hero.webp", alt: "Energy Snack packet and jar packaging demo", label: "Packet + Jar" },
    { src: "/images/products/packet.webp", alt: "Energy Snack zipper packet demo", label: "Packet" },
    { src: "/images/products/jar.webp", alt: "Energy Snack jar demo", label: "Jar" },
    { src: "/images/products/foil-wrapped.webp", alt: "Individual foil wrapping concept", label: "Snack detail" },
  ],
  packs: [
    { id: "single", name: "Single Pack", pouches: 1 },
    { id: "family", name: "Family Pack", pouches: 3 },
    { id: "value", name: "Value Pack", pouches: 6 },
  ],
};

export const packagingOptions = [
  { id: "packet", name: "Zipper Packet", imageIndex: 1 },
  { id: "jar", name: "Premium Jar", imageIndex: 2 },
] as const;
