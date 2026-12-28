import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import SubpageHero from "@/components/SubpageHero";
import BottomNav from "@/components/BottomNav";
import FaqAccordion from "@/components/FaqAccordion";
import ValuesMarqueeSection from "@/components/ValuesMarqueeSection";
import Footer from "@/components/Footer";
import {
  ACCESSIBILITY_CARD,
  CONTACT_VISIT_INTRO,
  VISIT_FAQS,
} from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Contact Us & Plan Your Visit | Charis Missionary Church",
  description:
    "Plan your visit to Charis Missionary Church in Lufule, Thohoyandou. Sunday service times, directions, contact details and what to expect.",
};

export default function ContactUsPage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition subtitle="Plan your visit" />

      <main className="page-main">
        <Navbar />
        <SubpageHero title="welcome home" sizeClass="is-md" useVideo />
        <BottomNav />

        <section className="section is-welcome">
          <div className="top-cover bg-white is-fix" />
          <div className="custom-container">
            <div className="white-component">
              <div className="white-content-wrapper">
                <h2 className="text-size-h1">{CONTACT_VISIT_INTRO.heading}</h2>
                <div className="custom-content-margin">
                  <p className="p-md">{CONTACT_VISIT_INTRO.description}</p>
                </div>
              </div>
              <div className="white-image-wrapper">
                <img
                  src={CONTACT_VISIT_INTRO.image}
                  loading="lazy"
                  width={579}
                  alt={CONTACT_VISIT_INTRO.imageAlt}
                  className="white-image"
                />
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-linen">
          <div className="top-cover bg-linen" />
          <div className="container-md">
            <div className="faq-component">
              <h2 className="text-size-h1">FAQs</h2>
              <div className="faq-container">
                <FaqAccordion items={VISIT_FAQS} />
              </div>
            </div>
          </div>
        </section>

        <section className="section bg-linen">
          <div className="cards-container is-big">
            <div className="give-towards-card is-big">
              <div className="width-100">
                <h2 className="cards-title max-width-custom">
                  {ACCESSIBILITY_CARD.heading}
                </h2>
                <div className="give-towrds-bottom-c">
                  <p>{ACCESSIBILITY_CARD.description}</p>
                  <div className="buttons-container">
                    <a
                      href={ACCESSIBILITY_CARD.emailHref}
                      className="button w-button"
                    >
                      email us
                    </a>
                    <a
                      href={ACCESSIBILITY_CARD.phoneHref}
                      className="button transparent-style w-button"
                    >
                      call us
                    </a>
                  </div>
                </div>
              </div>
              <div className="give-towards-img-wrapper is-big">
                <img
                  src={ACCESSIBILITY_CARD.maskSvg}
                  loading="lazy"
                  alt=""
                  className="img-mask"
                />
                <img
                  src={ACCESSIBILITY_CARD.image}
                  loading="lazy"
                  alt={ACCESSIBILITY_CARD.imageAlt}
                  className="second-card-img-mask"
                />
              </div>
            </div>
          </div>
        </section>

        <ValuesMarqueeSection variant="dark" />
        <Footer />
      </main>
    </div>
  );
}
