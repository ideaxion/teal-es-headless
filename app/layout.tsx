import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Noto_Serif_JP, Cormorant_Garamond, Urbanist } from "next/font/google";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import FloatingReserve from "@/components/FloatingReserve";
import Script from "next/script";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-sans-jp",
});

const notoSerifJP = Noto_Serif_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-serif-jp",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-accent",
});

const urbanist = Urbanist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
  variable: "--font-urbanist",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:8095";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "TEAL Salon | Estudio de Estilismo y Peluquería Boutique",
    template: "%s | TEAL Salon",
  },
  description:
    "TEAL Salon - Estudio boutique de estilismo y peluquería. Cortes de autor, balayage, coloración, tratamientos de keratina y cuidado capilar personalizado.",
  keywords: ["Peluquería", "Salón de belleza", "Estilismo", "Corte de cabello", "Balayage", "Keratina", "TEAL Salon"],
  authors: [{ name: "TEAL Salon" }],
  creator: "TEAL Salon",
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: siteUrl,
    siteName: "TEAL Salon",
    title: "TEAL Salon | Estudio de Estilismo y Peluquería Boutique",
    description:
      "TEAL Salon - Estudio boutique de estilismo y peluquería. Cortes de autor, balayage, coloración, tratamientos de keratina y cuidado capilar personalizado.",
    images: [
      {
        url: "/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "TEAL Salon | Estudio de Estilismo Boutique",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "TEAL Salon | Estudio de Estilismo Boutique",
    description:
      "TEAL Salon - Estudio boutique de estilismo y peluquería. Cortes de autor, balayage, coloración y cuidado capilar.",
    images: ["/ogp.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: siteUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://images.microcms-assets.io" />
        <link rel="dns-prefetch" href="https://images.microcms-assets.io" />
      </head>
      <body
        className={`${notoSansJP.variable} ${notoSerifJP.variable} ${cormorantGaramond.variable} ${urbanist.variable} bg-background font-sans text-dark-text antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Ir al contenido principal
        </a>
        <Header />
        {children}
        <Footer />
        <ScrollToTop />
        <FloatingReserve />
        <Script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="1c1b1ca4-8196-47c9-af2e-4859b25ae99a"
          strategy="afterInteractive"
        />
      </body>
    </html>
  );
}
