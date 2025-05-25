"use client";

import { useState } from "react";
import HeroSection from "@/components/Hero";
import Pengurus from "@/components/Pengurus";
import Dokumentasi from "@/components/Dokumentasi";
import FooterComponent from "@/components/Footer";
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white ">
      <HeroSection />
      <Pengurus />
      <Dokumentasi />
      <FooterComponent />
    </div>
  );
}
