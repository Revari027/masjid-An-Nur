import Image from "next/image";
import { ArrowRight, HeartHandshake, Users } from "lucide-react";

export default function DeskripsiRemas() {
  return (
    <section className="islamic-hero pattern-grid relative overflow-hidden px-5 pb-24 pt-16 text-white lg:py-24">
      <div className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-amber-200/10 blur-3xl" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr]">
        <div className="reveal-card">
          <h1 className="display-title max-w-2xl">Remaja Masjid <em>An-Nur</em></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-50/85">
            Tempat anak muda belajar, berkarya, dan menumbuhkan ukhuwah. Bersama, kita menghidupkan masjid melalui ibadah, pendidikan, seni Islami, dan kegiatan sosial.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#kegiatanremas" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 font-bold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-200">Jelajahi kegiatan <ArrowRight size={18} /></a>
            <a href="#daftar-remas" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10">Gabung bersama kami</a>
          </div>
          <div className="mt-10 flex flex-wrap gap-5 border-t border-white/15 pt-6 text-sm text-emerald-100">
            <span className="inline-flex items-center gap-2"><Users size={18} /> Komunitas pemuda</span>
            <span className="inline-flex items-center gap-2"><HeartHandshake size={18} /> Ibadah dan kepedulian</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white p-2 shadow-2xl shadow-black/30">
            <div className="relative h-[360px] overflow-hidden rounded-[1.5rem] sm:h-[440px]">
              <Image src="/assets/lebaran2.jpg" alt="Kebersamaan Remaja Masjid An-Nur" fill priority sizes="(max-width: 1024px) 100vw, 540px" className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-2xl bg-white/90 p-3 text-emerald-950 backdrop-blur">
                <Image src="/assets/logoremas.png" alt="" width={55} height={55} className="h-14 w-14 rounded-xl object-cover" />
                <p className="font-bold leading-tight">Generasi muda yang dekat dengan masjid</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
