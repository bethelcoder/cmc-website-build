import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import NotFoundRiddle from "@/components/NotFoundRiddle";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "404 — Page Not Found",
  description: "Even the lost sheep gets found. Head back home or try a church riddle.",
};

export default function NotFound() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />

      <main className="page-main">
        <Navbar />
        <BottomNav />
        <NotFoundRiddle />
        <Footer />
      </main>
    </div>
  );
}
