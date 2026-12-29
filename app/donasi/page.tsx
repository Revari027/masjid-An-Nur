"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, CheckCircle2, HeartHandshake, MessageCircle, ScanLine, ShieldCheck, X, ZoomIn } from "lucide-react";

const steps = [
  { title: "Buka aplikasi JakOne Mobile", detail: "Siapkan aplikasi pada ponsel Anda." },
  { title: "Pilih pemindai QR", detail: "Arahkan kamera ke kode pada poster infaq." },
  { title: "Masukkan nominal infaq", detail: "Periksa informasi penerima sebelum menyelesaikan transaksi." },
  { title: "Konfirmasi ke bendahara", detail: "Kirim bukti transfer agar infaq dapat dicatat dengan baik." },
];
const programs = ["Operasional dan perawatan masjid", "Kegiatan dakwah dan pendidikan", "Santunan anak yatim dan dhuafa", "Pembinaan remaja masjid"];

export default function Donasi() {
  const [zoomed, setZoomed] = useState(false);
  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === "Escape") setZoomed(false); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomed]);

  return <main className="islamic-page min-h-screen pb-24">
    <section className="islamic-hero pattern-grid px-5 py-16 text-white">
      <div className="relative mx-auto max-w-6xl">
        <h1 className="display-title">Infaq & <em>Sedekah</em></h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-emerald-50/85">Dukung kegiatan dan pelayanan Masjid An-Nur. Setiap kontribusi membantu menjaga ruang ibadah kita tetap hidup dan bermanfaat.</p>
      </div>
    </section>

    <div className="relative z-10 mx-auto -mt-8 grid max-w-6xl items-start gap-7 px-5 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,.92fr)]">
      <section className="overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white p-5 shadow-xl sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-3"><div><h2 className="text-2xl font-extrabold text-emerald-950">Poster infaq Masjid An-Nur</h2><p className="mt-1 text-sm text-slate-600">Pindai kode pada poster untuk berinfaq.</p></div><ScanLine className="shrink-0 text-emerald-700" size={27}/></div>
        <button type="button" onClick={() => setZoomed(true)} className="group relative block w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left" aria-label="Perbesar poster infaq">
          <Image src="/assets/donasi.jpg" alt="Poster kode infaq JakOne Masjid Jami An-Nur" width={900} height={1200} className="h-auto w-full object-contain"/>
          <span className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-bold text-emerald-900 shadow-lg transition group-hover:scale-105"><ZoomIn size={17}/> Perbesar</span>
        </button>
        <p className="mt-4 flex items-start gap-2 text-sm leading-6 text-slate-600"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-700"/> Pastikan informasi penerima sesuai sebelum menyelesaikan pembayaran.</p>
      </section>

      <div className="space-y-6">
        <section className="rounded-[2rem] border border-emerald-900/10 bg-white p-6 shadow-sm sm:p-8">
          <h2 className="text-2xl font-extrabold text-emerald-950">Cara berinfaq</h2>
          <div className="mt-6 space-y-5">{steps.map((step, index) => <div key={step.title} className="flex gap-4"><span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 font-extrabold text-emerald-800">{index + 1}</span><div className="border-b border-emerald-100 pb-5 last:border-0"><h3 className="font-bold text-emerald-950">{step.title}</h3><p className="mt-1 text-sm leading-6 text-slate-600">{step.detail}</p></div></div>)}</div>
        </section>
        <section className="rounded-[2rem] bg-emerald-950 p-6 text-white shadow-xl sm:p-8"><div className="mb-4 inline-flex rounded-xl bg-white/10 p-3 text-amber-300"><MessageCircle size={25}/></div><h2 className="text-2xl font-extrabold">Konfirmasi infaq</h2><p className="mt-3 leading-7 text-emerald-100/85">Setelah bertransaksi, hubungi bendahara Masjid An-Nur melalui WhatsApp untuk mengirim bukti pembayaran.</p><a href="https://wa.me/6282167348727" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-300 px-5 py-3 font-bold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-200">Hubungi bendahara <ArrowUpRight size={18}/></a></section>
        <section className="rounded-[2rem] border border-amber-200 bg-[#fff9ec] p-6 sm:p-8"><div className="mb-4 inline-flex rounded-xl bg-amber-100 p-3 text-amber-800"><HeartHandshake size={25}/></div><h2 className="text-xl font-extrabold text-emerald-950">Infaq untuk apa?</h2><ul className="mt-4 grid gap-3">{programs.map(program => <li key={program} className="flex items-start gap-3 text-sm leading-6 text-slate-700"><CheckCircle2 size={19} className="mt-0.5 shrink-0 text-emerald-700"/>{program}</li>)}</ul></section>
      </div>
    </div>

    {zoomed && <div role="dialog" aria-modal="true" aria-label="Poster infaq diperbesar" className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4" onClick={() => setZoomed(false)}><button type="button" onClick={() => setZoomed(false)} aria-label="Tutup poster" className="absolute right-5 top-5 rounded-full bg-white p-2 text-emerald-950"><X size={22}/></button><Image src="/assets/donasi.jpg" alt="Poster kode infaq JakOne Masjid Jami An-Nur diperbesar" width={900} height={1200} className="h-auto max-h-[90vh] w-auto max-w-full rounded-xl object-contain" onClick={event => event.stopPropagation()}/></div>}
  </main>;
}
