import type { Metadata } from "next";
import { Suspense } from "react";
import HomeAdvantages from "@/components/pages/home/advantages";
import HomeCategories from "@/components/pages/home/categories";
import DealerGallery from "@/components/pages/home/dealer-gallery";
import FeaturedProducts from "@/components/pages/home/featured-products";
import HomeHeroSection from "@/components/pages/home/hero";
import HomeServicesPreview from "@/components/pages/home/services-preview";
import { homePageMetadataTitle } from "@/data/home/page";

export const metadata: Metadata = { title: homePageMetadataTitle };

export default function HomePage() {
  return (
    <div className="home-page relative left-1/2 w-screen -translate-x-1/2">
      <HomeHeroSection />
      <HomeCategories />
      <Suspense fallback={null}><FeaturedProducts /></Suspense>
      <HomeServicesPreview />
      <HomeAdvantages />
      <DealerGallery />
    </div>
  );
}
