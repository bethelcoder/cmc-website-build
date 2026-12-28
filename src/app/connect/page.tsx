import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import ConnectVideoSection from "@/components/ConnectVideoSection";
import CardSlider from "@/components/CardSlider";
import DraggableImagesSection from "@/components/DraggableImagesSection";
import Footer from "@/components/Footer";
import {
  CONNECT_NEW_HERE_CARDS,
  FIND_GROUP_SECTION,
  FIND_TEAM_SECTION,
} from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Connect | Charis Missionary Church",
  description:
    "Get connected at Charis Missionary Church in Thohoyandou. Join a home cell, grow through discipleship and find a team to serve on.",
};

export default function ConnectPage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="connect" />

      <main className="page-main">
        <Navbar />
        <SubpageHero
          title="get connected"
          bgClass="bg-linen"
          sizeClass="is-md"
          image="/images/contact-hero-img.webp"
          imageAlt="People talking together at church"
        />
        <BottomNav />

        <ConnectVideoSection />

        <CardSlider
          heading="New here?"
          items={CONNECT_NEW_HERE_CARDS}
          variant="shrink"
        />

        <DraggableImagesSection
          heading={FIND_GROUP_SECTION.heading}
          headingAlign="left"
          description={FIND_GROUP_SECTION.description}
          buttonLabel={FIND_GROUP_SECTION.buttonLabel}
          buttonHref={FIND_GROUP_SECTION.buttonHref}
          images={FIND_GROUP_SECTION.images}
          fixBorder
        />

        <DraggableImagesSection
          heading={FIND_TEAM_SECTION.heading}
          headingAlign="right"
          description={FIND_TEAM_SECTION.description}
          buttonLabel={FIND_TEAM_SECTION.buttonLabel}
          buttonHref={FIND_TEAM_SECTION.buttonHref}
          images={FIND_TEAM_SECTION.images}
        />

        <Footer />
      </main>
    </div>
  );
}
