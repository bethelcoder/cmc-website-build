import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import ChurchLifeCardsSection from "@/components/ChurchLifeCardsSection";
import Footer from "@/components/Footer";
import { CHURCH_LIFE_INTRO } from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Church Life — SOUL Church",
  description:
    "There’s so much more to church than Sunday services. Read on to find out about SOUL Kids, Youth, Young Adults, Nursery, Chapel, and Wellbeing Wednesday.",
};

export default function ChurchLifePage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="church life" />

      <main className="page-main">
        <Navbar />
        <SubpageHero
          title="church life"
          bgClass="bg-linen"
          sizeClass="is-md"
          image="/images/church-life-hero-img.webp"
          imageAlt="Church life at SOUL Church"
        />
        <BottomNav />

        <section className="section bg-linen">
          <div className="top-cover bg-linen is-fix" />
          <div className="church-title-container">
            <h2 className="cards-title">{CHURCH_LIFE_INTRO.heading}</h2>
            <p className="p-md">{CHURCH_LIFE_INTRO.description}</p>
          </div>
        </section>

        <ChurchLifeCardsSection />
        <Footer />
      </main>
    </div>
  );
}
