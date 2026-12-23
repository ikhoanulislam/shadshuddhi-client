import PremiumMotion from "@/components/motion/PremiumMotion";
import AdvertisingBanner from "@/components/home/AdvertisingBanner";
import Lifestyle from "@/components/home/Lifestyle";
import ProductExperience from "@/components/home/ProductExperience";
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
import ScrollProgress from "@/components/motion/ScrollProgress";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <PremiumMotion />
      <Navbar />

      <main id="main-content">
        <Hero />
        <Ingredients />
        <ProductExperience />
        <Promise />
        <Kitchen />
        <Story />
        <Lifestyle />
        <AdvertisingBanner /><DirectOrder />
        <FAQ />
      </main>
        <Footer />

      <WhatsAppButton />
      <MobileOrderBar />
    </>
  );
}
