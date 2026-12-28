import type { Metadata } from "next";
import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import { POLICY_DOCUMENTS } from "@/data/pagesData";

export const metadata: Metadata = {
  title: "Policy Documents — SOUL Church",
  description:
    "View and download SOUL Church policy documents including Social Media, Safeguarding, Privacy, Equality, and Complaints.",
};

export default function PolicyDocumentsPage() {
  return (
    <div className="page-wrapper">
      <SmoothScroll />

      <main className="page-main">
        <Navbar />
        <BottomNav />

        <section className="section bg-wheat border-bottom">
          <div className="container-md">
            <div className="policy-doc-container">
              <h1 className="text-size-h1">Policy Documents</h1>
              <div className="policy-doc-buttons-wrapper">
                {POLICY_DOCUMENTS.map((doc) => (
                  <a
                    key={doc.id}
                    href={doc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="wide-button-parent w-inline-block"
                  >
                    <div className="button wide-style">
                      <div>{doc.label}</div>
                    </div>
                    <div className="wide-shadow" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </main>
    </div>
  );
}
