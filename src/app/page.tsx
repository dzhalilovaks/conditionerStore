import type { Metadata } from "next";
import HomeAdvantages from "@/components/pages/home/advantages";
import DealerGallery from "@/components/pages/home/dealer-gallery";
import { homePageMetadataTitle, homePageTitle } from "@/data/home/page";

export const metadata: Metadata = { title: homePageMetadataTitle };

export default function HomePage() {
  return (
    <div className="home-page">
      <h1 className="sr-only">{homePageTitle}</h1>
      <HomeAdvantages />
      <DealerGallery />
    </div>
  );
}
