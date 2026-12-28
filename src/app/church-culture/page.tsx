import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import ChurchCultureCardsSection from "@/components/ChurchCultureCardsSection";
import Footer from "@/components/Footer";
import { CHURCH_CULTURE_INTRO } from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Church Culture | Charis Missionary Church",
  description:
    "Home cells, prayer, worship, and ministries for women, fathers, youth, children and families. See what life is like at Charis Missionary Church in Thohoyandou, and find your place.",
};

export default function ChurchCulturePage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="church culture" />

      <main className="page-main">
        <Navbar />
        <SubpageHero
          title="church culture"
          bgClass="bg-linen"
          sizeClass="is-md"
          image="/images/church-life-hero-img.webp"
          imageAlt="The church gathered for worship"
        />
        <BottomNav />

        <section className="section bg-linen">
          <div className="top-cover bg-linen is-fix" />
          <div className="church-title-container">
            <h2 className="cards-title">{CHURCH_CULTURE_INTRO.heading}</h2>
            <p className="p-md">{CHURCH_CULTURE_INTRO.description}</p>
          </div>
        </section>

        <ChurchCultureCardsSection />
        <Footer />
      </main>
    </div>
  );
}
