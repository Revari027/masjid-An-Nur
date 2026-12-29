"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, BookOpen, Clock3, MapPin, MoonStar } from "lucide-react";
export default function HeroSection(){
  const [tilt,setTilt]=useState({x:0,y:0});
  const [time,setTime]=useState("");
  useEffect(()=>{const update=()=>setTime(new Intl.DateTimeFormat("id-ID",{timeZone:"Asia/Jakarta",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).format(new Date()));update();const timer=setInterval(update,30000);return()=>clearInterval(timer)},[]);
  return <section className="islamic-hero pattern-grid relative overflow-hidden text-white">
    <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl"/><div className="absolute -right-10 bottom-0 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl"/>
    <div className="relative mx-auto grid min-h-[660px] max-w-7xl items-center gap-12 px-5 pb-24 pt-16 lg:grid-cols-2 lg:px-8 lg:py-28">
      <div className="reveal-card relative z-10"><h1 className="display-title mt-8 max-w-2xl">Ruang untuk <em>beribadah,</em><br/> tumbuh bersama.</h1><p className="mt-7 max-w-xl text-lg leading-8 text-emerald-50/85">Temukan jadwal sholat, baca Al-Qur’an, dan ikuti kegiatan yang menghidupkan kebersamaan umat di Masjid An-Nur.</p><div className="mt-9 flex flex-wrap gap-3"><Link href="/AlqurandanSholat/JadwalSholat" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3.5 font-bold text-emerald-950 shadow-lg shadow-black/10 transition hover:-translate-y-1 hover:bg-amber-200"><Clock3 size={19}/> Lihat jadwal sholat <ArrowRight size={18}/></Link><Link href="/AlqurandanSholat/Alquran" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3.5 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10"><BookOpen size={19}/> Baca Al-Qur’an</Link></div><div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-emerald-100"><span className="inline-flex items-center gap-2"><MapPin size={17}/> Cibubur, Jakarta Timur</span><span className="inline-flex items-center gap-2"><Clock3 size={17}/> {time||"--:--"} WIB</span></div></div>
      <div className="relative mx-auto w-full max-w-[520px] perspective-hero" onPointerMove={e=>{if(e.pointerType==="mouse"){const r=e.currentTarget.getBoundingClientRect();setTilt({x:(e.clientY-r.top-r.height/2)/r.height*10,y:(e.clientX-r.left-r.width/2)/r.width*-10})}}} onPointerLeave={()=>setTilt({x:0,y:0})}>
        <div className="hero-visual relative aspect-square rounded-[3rem] border border-white bg-white p-7 shadow-[0_40px_90px_#001a1c88] transition-transform duration-300" style={{transform:"rotateX("+tilt.x+"deg) rotateY("+tilt.y+"deg)"}}>
          <div className="absolute inset-5 rounded-[2.5rem] border border-emerald-900/10"/><div className="absolute left-1/2 top-5 h-64 w-64 -translate-x-1/2 rounded-full bg-amber-100/60 blur-3xl"/>
          <div className="float-slow relative z-10 flex h-full flex-col items-center justify-center"><div className="mb-5 overflow-hidden rounded-full bg-white p-3 shadow-xl shadow-emerald-950/15"><Image src="/assets/dkm.png" alt="Logo Masjid An-Nur" width={240} height={240} className="h-40 w-40 rounded-full bg-white object-cover sm:h-52 sm:w-52"/></div><p lang="ar" dir="rtl" className="font-arabic w-full max-w-full px-2 text-center text-[clamp(1.1rem,3vw,2rem)] leading-[1.9] text-emerald-900">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p><p className="mt-1 text-xs font-semibold uppercase tracking-[.25em] text-emerald-800 sm:text-sm">Masjid An-Nur</p></div>
          <div className="absolute -bottom-5 -left-3 flex items-center gap-3 rounded-2xl border border-white/30 bg-white/95 px-5 py-4 text-emerald-950 shadow-2xl sm:-left-8"><MoonStar size={26} className="text-amber-600"/><div><p className="text-xs text-slate-500">Selamat datang</p><p className="font-bold">Mari memakmurkan masjid</p></div></div>
        </div>
      </div>
    </div><div className="absolute bottom-0 h-12 w-full bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%201440%20120%22%3E%3Cpath%20fill=%22%23f7f8f3%22%20d=%22M0%2090Q360%200%20720%2070T1440%2060V120H0Z%22/%3E%3C/svg%3E')] bg-cover bg-bottom"/>
  </section>
}
