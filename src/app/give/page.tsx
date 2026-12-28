import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import FaqAccordion from "@/components/FaqAccordion";
import GiveTowardsSection from "@/components/GiveTowardsSection";
import Footer from "@/components/Footer";
import { GIVE_FAQS, GIVE_INTRO } from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Giving — SOUL Church",
  description:
    "If you’d like to donate to SOUL Church, whether as a one-off or by setting up regular giving, you’re in the right place.",
};

export default function GivePage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="giving" />

      <main className="page-main">
        <Navbar />
        <SubpageHero
          title="Giving"
          bgClass="bg-linen"
          sizeClass="is-md"
          useVideo
        />
        <BottomNav />

        <section className="section bg-linen border-bottom">
          <div className="top-cover bg-linen is-fix" />
          <div className="church-title-container">
            <h2 className="cards-title line-h-sm">{GIVE_INTRO.heading}</h2>
            <p className="p-md m-t-sm">{GIVE_INTRO.description}</p>
            <a
              href={GIVE_INTRO.buttonHref}
              target="_blank"
              rel="noopener noreferrer"
              className="wide-button-parent m-t-custom1 w-inline-block"
            >
              <div className="button wide-style">
                <div>{GIVE_INTRO.buttonLabel}</div>
              </div>
              <div className="wide-shadow" />
            </a>
          </div>
        </section>

        <section className="section bg-linen border-bottom">
          <div id="other-ways-to-give" className="top-cover bg-linen" />
          <div className="container-md">
            <div className="faq-component">
              <h2 className="text-size-h1">
                Other
                <br />
                ways
                <br />
                to&nbsp;give
              </h2>
              <div className="faq-container">
                <FaqAccordion items={GIVE_FAQS} />
              </div>
            </div>
          </div>
        </section>

        <GiveTowardsSection />
        <Footer />
      </main>
    </div>
  );
}
