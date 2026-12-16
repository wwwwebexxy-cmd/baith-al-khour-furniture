import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import Preloader from "../components/Preloader";
import FloatingWhatsApp from "../components/FloatingWhatsApp";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Baith Al Khour Furniture | Sofas & Interiors in Sharjah",
  description: "Discover sofas, upholstery, carpets, curtains, and interior design at Baith Al Khour Furniture in Louloulia, Sharjah, UAE.",
  keywords: ["Baith Al Khour Furniture", "Sharjah furniture", "sofas", "upholstery", "carpets", "curtains", "interior design"],
  openGraph: {
    title: "Baith Al Khour Furniture",
    description: "Furniture and interiors in Louloulia, Sharjah.",
    siteName: "Baith Al Khour Furniture",
    locale: "en_AE",
    type: "website",
  },
  other: {
    "geo.region": "AE-SH",
    "geo.placename": "Louloulia, Sharjah"
  }
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FurnitureStore",
  "name": "Baith Al Khour Furniture",
  "telephone": ["+971566608622", "+971545026916"],
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Khorfakkan Main Street",
    "addressLocality": "Louloulia",
    "addressRegion": "Sharjah",
    "addressCountry": "AE"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col">
        <Preloader />
        <Navbar />
        <div className="flex-1">
          {children}
        </div>
        <Footer />
        <ScrollToTop />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
