"use client";
import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CalendarDays, ChevronLeft, ChevronRight, Clock3, MapPin, MoonStar, Sunrise, Sun, Sunset } from "lucide-react";

type Prayer = { date: string; hijri: string; Fajr: string; Dhuhr: string; Asr: string; Maghrib: string; Isha: string };
type PrayerName = "Fajr"|"Dhuhr"|"Asr"|"Maghrib"|"Isha";
const names: {key:PrayerName;label:string;icon:typeof Sun}[] = [
  {key:"Fajr",label:"Subuh",icon:Sunrise},{key:"Dhuhr",label:"Dzuhur",icon:Sun},{key:"Asr",label:"Ashar",icon:Sun},{key:"Maghrib",label:"Maghrib",icon:Sunset},{key:"Isha",label:"Isya",icon:MoonStar}
];
const cities=["Jakarta","Bandung","Surabaya","Yogyakarta","Medan","Makassar","Semarang","Bogor","Depok","Bekasi","Tangerang"];
const cleanTime=(value:string)=>value?.match(/\d{2}:\d{2}/)?.[0]||"--:--";
const jakartaParts=(date:Date)=>new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Jakarta",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(date).reduce<Record<string,string>>((acc,p)=>{acc[p.type]=p.value;return acc},{});
export default function JadwalSholat() {
  const [month,setMonth]=useState(()=>{const p=jakartaParts(new Date());return {year:+p.year,month:+p.month}});
  const [city,setCity]=useState("Jakarta");
  const [schedule,setSchedule]=useState<Prayer[]>([]);
  const [status,setStatus]=useState<"loading"|"ready"|"error">("loading");
  const [now,setNow]=useState(()=>new Date());
  useEffect(()=>{const timer=setInterval(()=>setNow(new Date()),1000);return()=>clearInterval(timer)},[]);
  useEffect(()=>{
    const controller=new AbortController();setStatus("loading");
    const url=new URL("https://api.aladhan.com/v1/calendarByCity");
    url.searchParams.set("city",city);url.searchParams.set("country","Indonesia");url.searchParams.set("method","20");url.searchParams.set("month",String(month.month));url.searchParams.set("year",String(month.year));
    fetch(url,{signal:controller.signal}).then(res=>{if(!res.ok)throw Error();return res.json()}).then(json=>{
      if(!Array.isArray(json.data))throw Error();
      setSchedule(json.data.map((item:{date:{gregorian:{date:string};hijri:{day:string;month:{en:string};year:string}};timings:Record<PrayerName,string>})=>({
        date:item.date.gregorian.date.split("-").reverse().join("-"),hijri:item.date.hijri.day+" "+item.date.hijri.month.en+" "+item.date.hijri.year,
        Fajr:cleanTime(item.timings.Fajr),Dhuhr:cleanTime(item.timings.Dhuhr),Asr:cleanTime(item.timings.Asr),Maghrib:cleanTime(item.timings.Maghrib),Isha:cleanTime(item.timings.Isha)
      })));setStatus("ready")
    }).catch(error=>{if(error.name!=="AbortError")setStatus("error")});
    return()=>controller.abort();
  },[month,city]);
  const parts=jakartaParts(now);const todayKey=parts.year+"-"+parts.month+"-"+parts.day;
  const today=schedule.find(day=>day.date===todayKey);
  const next=useMemo(()=>{
    if(!today)return null;
    const current=+parts.hour*60 + +parts.minute;
    for(const item of names){const [h,m]=today[item.key].split(":").map(Number);if(h*60+m>current)return {...item,time:today[item.key],minutes:h*60+m-current,isTomorrow:false}}
    const tomorrowKey=new Date(Date.parse(todayKey+"T12:00:00Z")+86400000).toISOString().slice(0,10);
    const tomorrow=schedule.find(day=>day.date===tomorrowKey);
    if(tomorrow){const [h,m]=tomorrow.Fajr.split(":").map(Number);return {...names[0],time:tomorrow.Fajr,minutes:1440+h*60+m-current,isTomorrow:true}}
    return null;
  },[today,schedule,todayKey,parts.hour,parts.minute]);
  const seconds=next?Math.max(0,next.minutes*60-Number(new Intl.DateTimeFormat("en-GB",{timeZone:"Asia/Jakarta",second:"2-digit"}).format(now))):0;
  const countdown=next?[Math.floor(seconds/3600),Math.floor(seconds%3600/60),seconds%60].map(n=>String(n).padStart(2,"0")).join(":"):null;
  function moveMonth(offset:number){const d=new Date(month.year,month.month-1+offset,1);setMonth({year:d.getFullYear(),month:d.getMonth()+1})}
  return <main className="islamic-page min-h-screen pb-24"><section className="islamic-hero pattern-grid px-5 py-16 text-white"><div className="mx-auto max-w-6xl"><Link href="/AlqurandanSholat" className="inline-flex items-center gap-2 text-sm text-emerald-100 hover:text-white"><ArrowLeft size={17}/> Kembali ke layanan ibadah</Link><div className="mt-10 flex flex-col justify-between gap-8 md:flex-row md:items-end"><div><h1 className="display-title mt-4">Jadwal <em>Sholat</em></h1><p className="mt-4 max-w-xl text-emerald-50/85">Waktu sholat harian dan bulanan untuk kota pilihanmu, disajikan dalam zona waktu WIB.</p></div><div className="arabic-ornament" lang="ar" dir="rtl">الصلاة</div></div></div></section>
    <div className="relative z-10 mx-auto -mt-7 max-w-6xl px-5"><div className="glass-card flex flex-wrap items-center justify-between gap-4 rounded-2xl p-5 shadow-xl"><label className="flex items-center gap-3 text-sm font-semibold text-emerald-950"><MapPin size={20} className="text-emerald-700"/> Lokasi <select value={city} onChange={e=>setCity(e.target.value)} className="rounded-xl border border-emerald-200 bg-white px-3 py-2 outline-none focus:ring-2 focus:ring-emerald-400">{cities.map(c=><option key={c}>{c}</option>)}</select></label><span className="text-sm text-slate-600">Metode perhitungan Kemenag RI · WIB</span></div>
      {status==="error" && <div className="mt-8 rounded-2xl bg-white p-7 text-center text-slate-700">Jadwal belum dapat dimuat. <button onClick={()=>window.location.reload()} className="font-semibold text-emerald-700 underline">Coba lagi</button></div>}
      {status==="loading" && <div className="mt-8 h-52 animate-pulse rounded-3xl bg-white/80"/>}
      {status==="ready" && <><div className="mt-8 grid gap-5 lg:grid-cols-[1.1fr_2fr]"><div className="rounded-3xl bg-emerald-950 p-7 text-white shadow-xl"><p className="text-sm text-emerald-200">Hari ini di {city}</p><h2 className="mt-2 text-2xl font-bold">{new Intl.DateTimeFormat("id-ID",{timeZone:"Asia/Jakarta",weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(now)}</h2><p className="mt-2 text-sm text-emerald-100/75">{today?.hijri} H</p><div className="mt-8 border-t border-white/15 pt-6"><p className="text-sm text-emerald-200">Sholat berikutnya</p><p className="mt-2 text-3xl font-bold">{next?next.label+(next.isTomorrow?" esok":""):"Lihat jadwal hari ini"}</p><p className="mt-2 text-xl text-amber-200">{next?next.time+" WIB":"Pilih bulan saat ini"}</p>{countdown && <p className="mt-5 font-mono text-3xl tracking-widest" aria-live="off">{countdown}</p>}</div></div><div className="grid grid-cols-2 gap-3 sm:grid-cols-5">{names.map(item=><div key={item.key} className={"prayer-tile flex flex-col items-center justify-center rounded-3xl p-5 text-center "+(next?.key===item.key&&!next.isTomorrow?"prayer-tile-active":"")}><item.icon size={30} strokeWidth={1.6}/><h3 className="mt-4 font-bold">{item.label}</h3><p className="mt-2 text-xl font-semibold">{today?.[item.key]||"--:--"}</p><span className="mt-1 text-xs opacity-70">WIB</span></div>)}</div></div>
      <div className="mt-10 overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-sm"><div className="flex items-center justify-between gap-3 border-b border-emerald-100 p-5 sm:p-7"><div className="flex items-center gap-3 text-emerald-950"><CalendarDays size={22}/><h2 className="text-lg font-bold sm:text-xl">{new Intl.DateTimeFormat("id-ID",{month:"long",year:"numeric"}).format(new Date(month.year,month.month-1,1))}</h2></div><div className="flex gap-2"><button onClick={()=>moveMonth(-1)} className="icon-button" aria-label="Bulan sebelumnya"><ChevronLeft size={20}/></button><button onClick={()=>moveMonth(1)} className="icon-button" aria-label="Bulan berikutnya"><ChevronRight size={20}/></button></div></div><div className="overflow-x-auto"><table className="w-full min-w-[680px] text-left text-sm"><thead className="bg-emerald-50 text-emerald-900"><tr><th className="px-5 py-4">Tanggal</th>{names.map(n=><th key={n.key} className="px-4 py-4">{n.label}</th>)}</tr></thead><tbody>{schedule.map(day=><tr key={day.date} className={"border-t border-emerald-50 transition-colors hover:bg-emerald-50 "+(day.date===todayKey?"bg-amber-50 font-bold text-emerald-950":"text-slate-700")}><td className="whitespace-nowrap px-5 py-4">{new Intl.DateTimeFormat("id-ID",{day:"numeric",month:"short"}).format(new Date(day.date+"T12:00:00"))}{day.date===todayKey&&<span className="ml-2 rounded-full bg-amber-200 px-2 py-1 text-[10px] text-amber-950">Hari ini</span>}</td>{names.map(n=><td key={n.key} className="px-4 py-4">{day[n.key]}</td>)}</tr>)}</tbody></table></div></div><p className="mt-5 text-center text-xs text-slate-500">Sumber: AlAdhan API · metode Kementerian Agama Republik Indonesia. Waktu dapat berbeda beberapa menit dari jadwal masjid setempat.</p></>}
    </div></main>;
}
