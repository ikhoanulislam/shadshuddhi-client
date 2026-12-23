import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import MobileOrderBar from "@/components/layout/MobileOrderBar";

import Hero from "@/components/home/Hero";
import DirectOrder from "@/components/home/DirectOrder";
import Story from "@/components/home/Story";
import Ingredients from "@/components/home/Ingredients";
import Promise from "@/components/home/Promise";
import Kitchen from "@/components/home/Kitchen";
import FAQ from "@/components/home/FAQ";

import MotionEngine from "@/components/motion/MotionEngine";
import ScrollProgress from "@/components/motion/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <MotionEngine />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Ingredients />
        <Promise />
        <Kitchen />
        <Story />
        <div id="shop" className="compact-order-banner"><div className="order-banner-inner"><div><h2>আপনার দিনের ছোট্ট বিরতিতে স্বাদশুদ্ধি।</h2><a href="#order">প্যাকেট বা কৌটা বেছে নিন ↓</a></div><Image src="/images/products/hero.webp" alt="Packet ও Jar — ডেমো প্যাকেজিং" width={600} height={400}/></div></div>
        <DirectOrder />
        <FAQ />
      </main>
        <Footer />

      <WhatsAppButton />
      <MobileOrderBar />
    </>
  );
}
