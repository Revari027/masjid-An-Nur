"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen, Search } from "lucide-react";

type Surah = { nomor: number; nama: string; namaLatin: string; jumlahAyat: number; tempatTurun: string; arti: string };
export default function AlquranPage() {
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  useEffect(() => {
    const controller = new AbortController();
    fetch("https://equran.id/api/v2/surat", { signal: controller.signal })
      .then(res => { if (!res.ok) throw Error(); return res.json(); })
      .then(json => { if (!Array.isArray(json.data)) throw Error(); setSurahs(json.data); setStatus("ready"); })
      .catch(error => { if (error.name !== "AbortError") setStatus("error"); });
    return () => controller.abort();
  }, []);
  const filtered = useMemo(() => surahs.filter(s => (s.nomor + " " + s.namaLatin + " " + s.arti).toLowerCase().includes(query.toLowerCase().trim())), [surahs, query]);
  return <main className="islamic-page min-h-screen pb-24">
    <section className="islamic-hero pattern-grid relative overflow-hidden px-5 py-16 text-white sm:py-20"><div className="relative z-10 mx-auto max-w-6xl">
      <Link href="/AlqurandanSholat" className="inline-flex items-center gap-2 text-sm text-emerald-100 hover:text-white"><ArrowLeft size={17}/> Kembali ke layanan ibadah</Link>
      <div className="mt-10 flex flex-col justify-between gap-7 md:flex-row md:items-end"><div><h1 className="display-title mt-4">Jelajahi <em>Al-Qur’an</em></h1><p className="mt-4 max-w-xl text-emerald-50/85">Baca ayat dengan teks Arab yang jelas, latin, dan terjemahan Bahasa Indonesia dalam satu ruang yang nyaman.</p></div><div className="arabic-ornament" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div></div>
    </div></section>
    <div className="relative z-10 mx-auto -mt-7 max-w-6xl px-5">
      <div className="glass-card flex items-center gap-3 rounded-2xl px-5 py-4 shadow-xl"><Search className="text-emerald-700" size={22}/><input aria-label="Cari surah" className="w-full bg-transparent text-slate-800 outline-none placeholder:text-slate-400" placeholder="Cari nama, nomor, atau arti surah..." value={query} onChange={e => setQuery(e.target.value)}/><span className="hidden text-sm text-slate-500 sm:block">{filtered.length} surah</span></div>
      <Link href="/AlqurandanSholat/Alquran/mushaf" className="group mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-amber-200 bg-[#fff8e8] p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"><span className="flex items-center gap-4"><span className="rounded-xl bg-amber-100 p-3 text-amber-800"><BookOpen size={25}/></span><span><strong className="block text-lg text-emerald-950">Baca mushaf Arab lengkap</strong><span className="mt-1 block text-sm text-slate-600">Semua surah dalam satu bacaan, tanpa latin dan terjemahan.</span></span></span><ArrowUpRight className="text-emerald-800 transition group-hover:translate-x-1 group-hover:-translate-y-1" size={21}/></Link>
      {status === "loading" && <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({length:9},(_,i)=><div key={i} className="h-32 animate-pulse rounded-2xl bg-white/70"/>)}</div>}
      {status === "error" && <div className="mt-10 rounded-2xl bg-white p-8 text-center text-slate-700">Daftar surah belum dapat dimuat. <button className="font-semibold text-emerald-700 underline" onClick={()=>window.location.reload()}>Coba lagi</button></div>}
      {status === "ready" && <><div className="mb-5 mt-10 flex items-center gap-3 text-emerald-950"><BookOpen size={20}/><h2 className="text-xl font-bold">Daftar Surah</h2></div><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{filtered.map((s,i)=><Link href={"/AlqurandanSholat/Alquran/"+s.nomor} key={s.nomor} className="surah-card group reveal-card" style={{animationDelay:Math.min(i,12)*45+"ms"}}><div className="surah-number">{s.nomor}</div><div className="min-w-0 flex-1"><h3 className="truncate text-lg font-bold text-emerald-950">{s.namaLatin}</h3><p className="mt-1 truncate text-sm text-slate-500">{s.arti}</p><p className="mt-3 text-xs font-semibold uppercase tracking-widest text-emerald-700">{s.tempatTurun} • {s.jumlahAyat} ayat</p></div><div className="flex flex-col items-end justify-between self-stretch"><span lang="ar" dir="rtl" className="font-arabic text-2xl text-emerald-800">{s.nama}</span><ArrowUpRight size={19} className="text-emerald-600 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/></div></Link>)}</div>{filtered.length===0 && <p className="py-16 text-center text-slate-600">Surah tidak ditemukan. Coba kata kunci lain.</p>}</>}
      <p className="mt-10 text-center text-xs text-slate-500">Sumber teks dan terjemahan: EQuran.id · Kementerian Agama RI</p>
    </div>
  </main>;
}
