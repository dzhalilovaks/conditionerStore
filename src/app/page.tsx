import type { Metadata } from "next";
import HomeAdvantages from "@/components/pages/home/advantages";
import DealerGallery from "@/components/pages/home/dealer-gallery";
import HomeHeroSection from "@/components/pages/home/hero";
import HomeServicesPreview from "@/components/pages/home/services-preview";
import { homePageMetadataTitle } from "@/data/home/page";

export const metadata: Metadata = { title: homePageMetadataTitle };

export default function HomePage() {
  return (
    <div className="home-page relative left-1/2 w-screen -translate-x-1/2">
      <HomeHeroSection />
      <HomeServicesPreview />
      <HomeAdvantages />
      <DealerGallery />
    </div>
  );
}
