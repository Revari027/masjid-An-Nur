import HeroSection from "@/components/Hero";
import Pengurus from "@/components/Pengurus";
import Dokumentasi from "@/components/Dokumentasi";
import CardHome from "@/components/cardHome";
export default function Home() {
  return (
    <div className="islamic-page">
      <HeroSection />
      <Pengurus />
      <Dokumentasi />
      <CardHome />
    </div>
  );
}
