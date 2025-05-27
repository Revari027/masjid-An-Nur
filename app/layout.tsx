// app/layout.tsx
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "@/components/Navbar";
import FooterComponent from "@/components/Footer";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Masjid An-Nur - Ibadah dan Informasi Masjid Jami An-Nur Jakarta",
  description:
    "Website resmi Masjid An-Nur menyediakan jadwal sholat, info kegiatan, dan layanan ibadah di Masjid Jami An-Nur Jakarta.",
  keywords: [
    "Masjid An-Nur",
    "Masjid Jami An-Nur",
    "Masjid An Nur Jakarta",
    "Jadwal sholat Masjid An-Nur",
    "Masjid jami an anur",
    "Ibadah Masjid An-Nur",
    "Masjid Jakarta Timur",
    "masjid an nur",
    "masjid jami an nur",
    "Masjid An-Nur Jakarta",
    "masjid jami an-nur cibubur",
    "cibubur",
    "masjid di cibubur",
  ],
  icons: {
    icon: [
      { url: "/assets/dkm.png", sizes: "32x32", type: "image/png" },
      { url: "/assets/dkm.png", sizes: "16x16", type: "image/png" },
    ],
    apple: "/assets/dkm.png",
    shortcut: "/assets/dkm.png",
  },
  other: {
    "google-site-verification": "jHzvIoJrxjk4nJ821asCwEEPX2oNtTq32b7durXAw7w",
  },
  openGraph: {
    title: "Masjid An-Nur - Ibadah dan Informasi Masjid Jami An-Nur Jakarta",
    description:
      "Website resmi Masjid An-Nur menyediakan jadwal sholat, info kegiatan, dan layanan ibadah di Masjid Jami An-Nur Jakarta.",
    url: "https://masjid-an-nur.vercel.app",
    siteName: "Masjid An-Nur",
    images: [
      {
        url: "/assets/dkm.png",
        width: 800,
        height: 600,
        alt: "Logo Masjid An-Nur",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Masjid An-Nur",
    description:
      "Website resmi Masjid An-Nur menyediakan jadwal sholat dan info kegiatan masjid.",
    images: ["/assets/dkm.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Navbar />
        {children}
        <FooterComponent />
      </body>
    </html>
  );
}
