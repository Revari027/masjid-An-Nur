"use client";
import { useEffect, useRef, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowUp, BookOpen, Check, Copy, Pause, Play, Search } from "lucide-react";

type Ayat = { nomorAyat: number; teksArab: string; teksLatin: string; teksIndonesia: string; audio?: Record<string,string> };
type Surah = { nomor: number; nama: string; namaLatin: string; arti: string; tempatTurun: string; jumlahAyat: number; ayat: Ayat[] };
export default function SurahDetailPage() {
  const { id } = useParams<{id:string}>();
  const [surah, setSurah] = useState<Surah|null>(null);
  const [status, setStatus] = useState<"loading"|"ready"|"error">("loading");
  const [target, setTarget] = useState("");
  const [message, setMessage] = useState("");
  const [playing, setPlaying] = useState<number|null>(null);
  const [copied, setCopied] = useState<number|null>(null);
  const [showLatin, setShowLatin] = useState(true);
  const audioRef = useRef<HTMLAudioElement|null>(null);
  useEffect(() => {
    if (!/^\d+$/.test(id) || +id < 1 || +id > 114) { setStatus("error"); return; }
    const controller = new AbortController();
    setStatus("loading");
    fetch("https://equran.id/api/v2/surat/"+id, {signal:controller.signal})
      .then(res=>{if(!res.ok) throw Error();return res.json()})
      .then(json=>{if(!Array.isArray(json.data?.ayat)) throw Error();setSurah(json.data);setStatus("ready")})
      .catch(error=>{if(error.name!=="AbortError") setStatus("error")});
    return ()=>{controller.abort();audioRef.current?.pause()};
  },[id]);
  function jumpToAyat(e:React.FormEvent) { e.preventDefault(); const number=Number(target); if(!Number.isInteger(number)||number<1||number>(surah?.jumlahAyat||0)){setMessage("Masukkan nomor ayat 1–"+(surah?.jumlahAyat||0)+".");return} setMessage("");document.getElementById("ayat-"+number)?.scrollIntoView({behavior:"smooth",block:"center"}); }
  function toggleAudio(ayat:Ayat) { const url=ayat.audio?.["05"] || Object.values(ayat.audio||{})[0]; if(!url)return; if(playing===ayat.nomorAyat){audioRef.current?.pause();setPlaying(null);return} audioRef.current?.pause();const audio=new Audio(url);audioRef.current=audio;audio.onended=()=>setPlaying(null);audio.play().then(()=>setPlaying(ayat.nomorAyat)).catch(()=>setMessage("Audio belum dapat diputar.")); }
  async function copyAyat(ayat:Ayat){try{await navigator.clipboard.writeText(ayat.teksArab+"\n\n"+ayat.teksIndonesia+"\n(QS. "+surah?.namaLatin+": "+ayat.nomorAyat+")");setCopied(ayat.nomorAyat);setTimeout(()=>setCopied(null),2000)}catch{setMessage("Gagal menyalin ayat.")}}
  return <main className="islamic-page min-h-screen pb-24"><section className="islamic-hero pattern-grid px-5 py-14 text-white"><div className="mx-auto max-w-4xl"><Link href="/AlqurandanSholat/Alquran" className="inline-flex items-center gap-2 text-sm text-emerald-100 hover:text-white"><ArrowLeft size={17}/> Semua surah</Link>{surah && <div className="mt-10 text-center"><h1 className="display-title mt-4">{surah.namaLatin}</h1><p lang="ar" dir="rtl" className="font-arabic mt-3 text-4xl text-amber-200">{surah.nama}</p><p className="mt-4 text-emerald-50/85">{surah.arti} · {surah.tempatTurun} · {surah.jumlahAyat} ayat</p></div>}</div></section>
    <div className="mx-auto max-w-4xl px-5">{status==="loading" && <div className="mt-12 space-y-4">{Array.from({length:4},(_,i)=><div key={i} className="h-48 animate-pulse rounded-2xl bg-white"/>)}</div>}{status==="error" && <div className="mt-12 rounded-2xl bg-white p-8 text-center">Surah belum dapat dimuat. <button onClick={()=>window.location.reload()} className="font-semibold text-emerald-700 underline">Coba lagi</button></div>}
    {surah && <><div className="glass-card sticky top-3 z-20 mt-6 flex flex-wrap items-center gap-3 rounded-2xl p-3 shadow-lg"><form onSubmit={jumpToAyat} className="flex min-w-[190px] flex-1 items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2"><Search size={18} className="text-emerald-700"/><input type="number" min="1" max={surah.jumlahAyat} value={target} onChange={e=>setTarget(e.target.value)} placeholder="Lompat ke ayat..." className="w-full bg-transparent text-sm text-emerald-950 outline-none"/><button type="submit" className="text-sm font-bold text-emerald-700">Cari</button></form><button onClick={()=>setShowLatin(!showLatin)} className="rounded-xl border border-emerald-200 px-4 py-2 text-sm font-semibold text-emerald-800 hover:bg-emerald-50">{showLatin?"Sembunyikan latin":"Tampilkan latin"}</button><Link href="/AlqurandanSholat/Alquran/mushaf" className="rounded-xl bg-emerald-800 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700">Mushaf Arab lengkap</Link></div>{message && <p role="alert" className="mt-3 text-sm text-rose-700">{message}</p>}
      <div className="mt-7 space-y-5">{surah.ayat.map(ayat=><article id={"ayat-"+ayat.nomorAyat} key={ayat.nomorAyat} className="ayat-card scroll-mt-28 rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm sm:p-9"><div className="mb-5 flex items-center justify-between"><span className="surah-number !h-10 !w-10 text-sm">{ayat.nomorAyat}</span><div className="flex gap-2"><button type="button" onClick={()=>toggleAudio(ayat)} aria-label={playing===ayat.nomorAyat?"Jeda audio ayat":"Putar audio ayat"} className="icon-button">{playing===ayat.nomorAyat?<Pause size={18}/>:<Play size={18}/>}</button><button type="button" onClick={()=>copyAyat(ayat)} aria-label="Salin ayat dan terjemahan" className="icon-button">{copied===ayat.nomorAyat?<Check size={18}/>:<Copy size={18}/>}</button></div></div><p lang="ar" dir="rtl" className="font-arabic text-right text-[2rem] leading-[2.45] text-emerald-950 sm:text-[2.4rem]">{ayat.teksArab}</p>{showLatin && <p className="mt-4 text-sm italic leading-7 text-emerald-700 sm:text-base">{ayat.teksLatin}</p>}<div className="mt-5 border-t border-emerald-100 pt-5"><p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-amber-700">Terjemahan Indonesia</p><p className="text-base leading-8 text-slate-700">{ayat.teksIndonesia}</p></div></article>)}</div><button onClick={()=>window.scrollTo({top:0,behavior:"smooth"})} className="fixed bottom-6 right-6 z-30 rounded-full bg-emerald-800 p-3 text-white shadow-xl transition hover:-translate-y-1 hover:bg-emerald-700" aria-label="Kembali ke atas"><ArrowUp size={20}/></button><p className="mt-8 text-center text-xs text-slate-500">Sumber: EQuran.id · Kementerian Agama RI</p></>}
    </div></main>;
}
