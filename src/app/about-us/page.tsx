import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import LoveInActionSection from "@/components/LoveInActionSection";
import CardSlider from "@/components/CardSlider";
import StatementListSection from "@/components/StatementListSection";
import ValuesMarqueeSection from "@/components/ValuesMarqueeSection";
import Footer from "@/components/Footer";
import {
  ABOUT_FOUNDERS,
  PRESIDING_PASTOR,
  SISTER_CHURCHES,
  VISION_MISSION_PILLARS,
} from "@/data/pagesData";

export const metadata: Metadata = {
  title: "About Us | Charis Missionary Church",
  description:
    "Meet the founders of Charis Missionary Church, started in Lufule, Thohoyandou in 1989, and discover the vision and mission that drive us.",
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
          imageAlt="The church gathered for worship"
        />
        <BottomNav />

        <section className="section is-welcome">
          <div className="top-cover bg-white is-fix" />
          <div className="custom-container">
            <div className="white-component">
              <div className="white-content-wrapper">
                <h2 className="text-size-h1">{ABOUT_FOUNDERS.heading}</h2>
                <div className="custom-content-margin">
                  <div>
                    <p>{ABOUT_FOUNDERS.paragraphs[0]}</p>
                    <p className="m-t-sm">{ABOUT_FOUNDERS.paragraphs[1]}</p>
                  </div>
                </div>
              </div>
              <div className="white-image-wrapper">
                <img
                  src={ABOUT_FOUNDERS.image}
                  loading="lazy"
                  width={579}
                  alt={ABOUT_FOUNDERS.imageAlt}
                  className="white-image"
                />
              </div>
            </div>

            <div id="presiding-pastor" className="white-component is-stacked">
              <div className="white-content-wrapper">
                <h2 className="text-size-h1">{PRESIDING_PASTOR.heading}</h2>
                <div className="custom-content-margin">
                  <div>
                    <p>{PRESIDING_PASTOR.paragraphs[0]}</p>
                    <p className="m-t-sm">{PRESIDING_PASTOR.paragraphs[1]}</p>
                  </div>
                </div>
              </div>
              <div className="white-image-wrapper">
                <img
                  src={PRESIDING_PASTOR.image}
                  loading="lazy"
                  width={579}
                  alt={PRESIDING_PASTOR.imageAlt}
                  className="white-image"
                />
              </div>
            </div>
          </div>
        </section>

        <LoveInActionSection />

        <CardSlider
          id="sister-churches"
          heading="Our churches"
          items={SISTER_CHURCHES}
          variant="shrink"
        />

        <StatementListSection
          id="vision-mission"
          groups={VISION_MISSION_PILLARS}
        />

        <ValuesMarqueeSection />
        <Footer />
      </main>
    </div>
  );
}
