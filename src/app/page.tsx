import Link from "next/link";
import StructuredData from "@/components/seo/StructuredData";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import ScrollProgress from "@/components/motion/ScrollProgress";

import Hero from "@/components/home/Hero";
import QuickShop from "@/components/home/QuickShop";
import Ingredients from "@/components/home/Ingredients";
import ProductExperience from "@/components/home/ProductExperience";
import FoodScience from "@/components/home/FoodScience";
import Promise from "@/components/home/Promise";
import Kitchen from "@/components/home/Kitchen";
import Story from "@/components/home/Story";
import LifestyleCampaign from "@/components/home/LifestyleCampaign";
import DirectOrder from "@/components/home/DirectOrder";
import FAQ from "@/components/home/FAQ";
import ExploreHub from "@/components/home/ExploreHub";

import styles from "./home-adaptive.module.css";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main id="main-content">

        <StructuredData />

        <Hero />
        <QuickShop />

        {/* Premium desktop brand experience */}
        <div className={styles.desktopExperience}>
          <Ingredients />
          <ProductExperience />
          <FoodScience />
          <Promise />
          <Kitchen />
          <Story />
          <LifestyleCampaign />
        </div>

        {/* Compact mobile discovery experience */}
        <div className={styles.mobileExperience}>
          <ExploreHub />

          <section className={styles.orderCard}>
            <span>READY TO ORDER?</span>

            <h2>স্বাদের আনন্দ এখন আপনার ঘরে।</h2>

            <p>
              আপনার পছন্দের প্যাকেজ বেছে
              সহজেই অর্ডার করুন।
            </p>

            <Link href="/order">
              এখনই অর্ডার করুন &rarr;
            </Link>
          </section>
        </div>

        {/* Full order form on desktop */}
        <div className={styles.desktopExperience}>
          <DirectOrder />
        </div>

        <FAQ />

      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}