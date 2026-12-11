
import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import { MotionConfig } from "framer-motion";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "MUSE Café & Art | Palakkad",
    template: "%s | MUSE Café & Art",
  },
  description:
    "Discover MUSE Café & Art, Palakkad — where art, creativity, coffee and exceptional dining come together.",
  applicationName: "MUSE Café & Art",
  keywords: [
    "Muse Cafe",
    "Muse Cafe Palakkad",
    "Cafe in Palakkad",
    "Art Cafe Kerala",
    "Coffee and Dining",
  ],
  openGraph: {
    title: "MUSE Café & Art | Where Art Meets Taste",
    description:
      "An artistic cafe experience in Palakkad, Kerala.",
    type: "website",
    locale: "en_IN",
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
      className={`${playfair.variable} ${dmSans.variable}`}
    >
      <body>
        <MotionConfig reducedMotion="user">
          <ScrollProgress />
          <Navbar />
          {children}
          <Footer />
        </MotionConfig>
      </body>
    </html>
  );
}
