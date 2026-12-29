"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowUp, BookOpen, ChevronDown } from "lucide-react";

type Ayat = { nomorAyat: number; teksArab: string };
type Surah = { nomor: number; nama: string; namaLatin: string; jumlahAyat: number; ayat: Ayat[] };
type SurahOption = { nomor: number; namaLatin: string };

export default function MushafPage() {
  const [sections, setSections] = useState<Surah[]>([]);
  const [options, setOptions] = useState<SurahOption[]>([]);
  const [nextNumber, setNextNumber] = useState(1);
  const [requestNumber, setRequestNumber] = useState<number | null>(1);
  const [error, setError] = useState(false);
  const sentinel = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://equran.id/api/v2/surat", { signal: controller.signal })
      .then(res => { if (!res.ok) throw Error(); return res.json(); })
      .then(json => { if (Array.isArray(json.data)) setOptions(json.data); })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (requestNumber === null || requestNumber > 114) return;
    const controller = new AbortController();
    setError(false);
    fetch("https://equran.id/api/v2/surat/" + requestNumber, { signal: controller.signal })
      .then(res => { if (!res.ok) throw Error(); return res.json(); })
      .then(json => {
        if (!Array.isArray(json.data?.ayat)) throw Error();
        setSections(previous => [...previous, json.data]);
        setNextNumber(requestNumber + 1);
        setRequestNumber(null);
      })
      .catch(err => { if (err.name !== "AbortError") { setError(true); setRequestNumber(null); } });
    return () => controller.abort();
  }, [requestNumber]);

  useEffect(() => {
    if (!sentinel.current || requestNumber !== null || nextNumber > 114 || error) return;
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) setRequestNumber(nextNumber);
    }, { rootMargin: "500px" });
    observer.observe(sentinel.current);
    return () => observer.disconnect();
  }, [sections.length, nextNumber, requestNumber, error]);

  function startFrom(number: number) {
    setSections([]);
    setNextNumber(number);
    setRequestNumber(number);
    setError(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return <main className="mushaf-shell min-h-screen pb-24">
    <div className="mx-auto max-w-5xl px-4 pt-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <Link href="/AlqurandanSholat/Alquran" className="inline-flex items-center gap-2 font-semibold text-emerald-800 hover:text-emerald-950"><ArrowLeft size={18}/> Daftar surah</Link>
        <label className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-white px-3 py-2 text-sm font-semibold text-emerald-900 shadow-sm"><BookOpen size={17}/> Mulai dari <span className="relative"><select value={sections[0]?.nomor ?? nextNumber} onChange={event => startFrom(Number(event.target.value))} className="max-w-40 appearance-none bg-transparent pr-5 outline-none sm:max-w-none">{Array.from({ length: 114 }, (_, index) => <option key={index + 1} value={index + 1}>{index + 1}. {options[index]?.namaLatin || "Surah " + (index + 1)}</option>)}</select><ChevronDown size={14} className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2"/></span></label>
      </div>
      <div className="mb-8 text-center"><h1 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Mushaf Al-Qur’an</h1><p className="mt-2 text-sm text-slate-600">Bacaan Arab lengkap, mengalir dari satu surah ke surah berikutnya.</p></div>
      <div className="space-y-6">{sections.map(surah => <section key={surah.nomor} aria-label={"Surah " + surah.namaLatin} className="mushaf-page">
        <div className="mushaf-heading"><span className="mushaf-heading-line"/><div><p className="text-xs font-bold text-emerald-700">{surah.nomor} / 114</p><h2 className="font-arabic mt-1 text-3xl text-emerald-950 sm:text-4xl" lang="ar" dir="rtl">سُورَةُ {surah.nama}</h2><p className="mt-1 text-sm font-semibold text-emerald-800">{surah.namaLatin} · {surah.jumlahAyat} ayat</p></div><span className="mushaf-heading-line"/></div>
        {surah.nomor !== 1 && surah.nomor !== 9 && <p className="font-arabic mx-auto my-6 max-w-full text-center text-[clamp(1.4rem,4vw,2.25rem)] leading-[1.9] text-emerald-950" lang="ar" dir="rtl">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</p>}
        <p className="font-arabic mushaf-verses" lang="ar" dir="rtl">{surah.ayat.map(ayat => <span key={ayat.nomorAyat}>{ayat.teksArab} <span className="mushaf-verse-number" aria-label={"Ayat " + ayat.nomorAyat}>{new Intl.NumberFormat("ar-EG").format(ayat.nomorAyat)}</span>{" "}</span>)}</p>
        <p className="mt-8 border-t border-emerald-900/10 pt-4 text-center text-xs text-emerald-800">Surah {surah.nomor} · {surah.namaLatin}</p>
      </section>)}</div>
      {requestNumber !== null && <div className="mx-auto mt-8 w-fit rounded-full bg-white px-5 py-3 text-sm font-semibold text-emerald-800 shadow-sm">Memuat surah {requestNumber}...</div>}
      {error && <div className="mx-auto mt-8 w-fit rounded-2xl bg-white p-5 text-center text-slate-700">Surah {nextNumber} belum dapat dimuat. <button onClick={() => setRequestNumber(nextNumber)} className="font-bold text-emerald-700 underline">Coba lagi</button></div>}
      {nextNumber > 114 && <p className="mt-8 text-center font-semibold text-emerald-900">Alhamdulillah, seluruh surah telah ditampilkan.</p>}
      <div ref={sentinel} className="h-4" aria-hidden="true"/>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Kembali ke atas" className="fixed bottom-6 right-6 z-30 rounded-full bg-emerald-800 p-3 text-white shadow-xl transition hover:-translate-y-1 hover:bg-emerald-700"><ArrowUp size={20}/></button>
      <p className="mt-8 text-center text-xs text-slate-500">Sumber teks Arab: EQuran.id · Kementerian Agama RI</p>
    </div>
  </main>;
}
