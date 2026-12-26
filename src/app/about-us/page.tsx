import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import LoveInActionSection from "@/components/LoveInActionSection";
import CardSlider from "@/components/CardSlider";
import ValuesMarqueeSection from "@/components/ValuesMarqueeSection";
import Footer from "@/components/Footer";
import { ABOUT_PASTORS, ABOUT_VISION_CARDS } from "@/data/pagesData";

export const metadata: Metadata = {
  title: "About us — SOUL Church",
  description:
    "Meet Pastors Jon and Chantel and discover the vision and mission of SOUL Church.",
};

export default function AboutUsPage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="about us" />

      <main className="page-main">
        <Navbar />
        <SubpageHero
          title="about us"
          bgClass="bg-white"
          sizeClass="is-big"
          image="/images/about-us-hero-img.webp"
          imageAlt="About SOUL Church"
        />
        <BottomNav />

        <section className="section is-welcome">
          <div className="top-cover bg-white is-fix" />
          <div className="custom-container">
            <div className="white-component">
              <div className="white-content-wrapper">
                <h2 className="text-size-h1">{ABOUT_PASTORS.heading}</h2>
                <div className="custom-content-margin">
                  <div>
                    <p>{ABOUT_PASTORS.paragraphs[0]}</p>
                    <p className="m-t-sm">{ABOUT_PASTORS.paragraphs[1]}</p>
                  </div>
                </div>
              </div>
              <div className="white-image-wrapper">
                <img
                  src={ABOUT_PASTORS.image}
                  loading="lazy"
                  width={579}
                  alt={ABOUT_PASTORS.imageAlt}
                  className="white-image"
                />
              </div>
            </div>
          </div>
        </section>

        <LoveInActionSection />

        <CardSlider
          heading="The Church that I see"
          items={ABOUT_VISION_CARDS.map((card) => ({
            id: card.id,
            description: card.text,
            bgColor: card.bgColor,
          }))}
          variant="colorful"
        />

        <ValuesMarqueeSection />
        <Footer />
      </main>
    </div>
  );
}
