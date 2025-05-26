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

// ✅ Meta tag Google Search Console ditambahkan dengan benar di metadata.other
export const metadata: Metadata = {
  title: "Masjid An-Nur Website",
  description: "Ibadah dan Informasi Masjid An-Nur",
  icons: {
    icon: "/assets/dkm.png",
  },
  other: {
    "google-site-verification": "jHzvIoJrxjk4nJ821asCwEEPX2oNtTq32b7durXAw7w",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
