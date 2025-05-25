"use client";

import { useState } from "react";
import HeroSection from "@/components/Hero";
import Pengurus from "@/components/Pengurus";
import Dokumentasi from "@/components/Dokumentasi";
import CardHome from "@/components/cardHome";
export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="bg-white ">
      <HeroSection />
      <Pengurus />
      <Dokumentasi />
      <CardHome />
    </div>
  );
}
