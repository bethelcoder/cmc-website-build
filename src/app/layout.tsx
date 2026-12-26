import type { Metadata } from "next";
import { DM_Sans, Darker_Grotesque } from "next/font/google";
import "@splidejs/splide/css/core";
import "@/styles/fonts.css";
import "@/styles/webflow-base.css";
import "@/styles/custom.css";
import { SITE_META } from "@/data/siteData";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const darkerGrotesque = Darker_Grotesque({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-darker-grotesque",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_META.title,
  description: SITE_META.description,
  openGraph: {
    title: SITE_META.title,
    description: SITE_META.description,
    type: "website",
    images: [SITE_META.ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_META.title,
    description: SITE_META.description,
    images: [SITE_META.ogImage],
  },
  icons: {
    icon: SITE_META.favicon,
    apple: SITE_META.webclip,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${darkerGrotesque.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
