import SmoothScroll from "@/components/SmoothScroll";
import PageTransition from "@/components/PageTransition";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import BottomNav from "@/components/BottomNav";
import WelcomeSection from "@/components/WelcomeSection";
import LoveInActionSection from "@/components/LoveInActionSection";
import HowWeDoChurchSection from "@/components/HowWeDoChurchSection";
import ValuesMarqueeSection from "@/components/ValuesMarqueeSection";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />
      <PageTransition />

      <main className="page-main">
        <Navbar />
        <HeroSection />
        <BottomNav />
        <WelcomeSection />
        <LoveInActionSection />
        <HowWeDoChurchSection />
        <ValuesMarqueeSection />
        <Footer />
      </main>
    </div>
  );
}
