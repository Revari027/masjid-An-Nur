"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, MessageCircle, ShieldCheck } from "lucide-react";

const fieldClass = "mt-2 w-full rounded-xl border border-emerald-200 bg-white px-4 py-3 text-emerald-950 outline-none transition focus:border-emerald-600 focus:ring-2 focus:ring-emerald-100";

export default function FormRemas() {
  const [form, setForm] = useState({ nama: "", tglLahir: "", alamat: "", alasan: "" });
  function update(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setForm(previous => ({ ...previous, [event.target.name]: event.target.value }));
  }
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const message = ["Assalamu’alaikum, saya ingin mendaftar Remaja Masjid An-Nur.", "", "Nama: " + form.nama, "Tanggal lahir: " + form.tglLahir, "Alamat: " + form.alamat, "Alasan bergabung: " + form.alasan].join("\n");
    window.open("https://wa.me/62895363812328?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }
  return (
    <section id="daftar-remas" className="scroll-mt-24 bg-[#ecf4ec] px-5 py-20">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] border border-emerald-900/10 bg-white shadow-xl lg:grid-cols-[.82fr_1.18fr]">
        <div className="relative flex flex-col justify-between overflow-hidden bg-emerald-950 p-8 text-white sm:p-10">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/5" />
          <div className="relative"><h2 className="text-3xl font-extrabold leading-tight sm:text-4xl">Ada tempat untukmu di sini.</h2><p className="mt-5 leading-7 text-emerald-100/85">Bergabung dengan teman-teman yang ingin belajar, berkarya, dan memberi manfaat melalui masjid.</p><div className="mt-8 flex items-start gap-3 rounded-2xl border border-white/15 bg-white/5 p-4"><ShieldCheck className="mt-1 shrink-0 text-amber-300" size={22} /><p className="text-sm leading-6 text-emerald-50">Data formulir akan dibuka sebagai pesan WhatsApp kepada pengurus Remaja Masjid.</p></div></div>
          <Image src="/assets/logoremas.png" alt="Logo Remaja Masjid An-Nur" width={260} height={260} className="relative mx-auto mt-8 h-40 w-40 rounded-2xl object-cover sm:h-48 sm:w-48" />
        </div>
        <div className="p-6 sm:p-10">
          <div className="mb-7"><h3 className="text-2xl font-extrabold text-emerald-950">Formulir pendaftaran</h3><p className="mt-2 text-sm leading-6 text-slate-600">Isi data singkat berikut, lalu lanjutkan melalui WhatsApp.</p></div>
          <form onSubmit={submit} className="space-y-5">
            <div className="grid gap-5 sm:grid-cols-2"><label className="block text-sm font-bold text-emerald-950">Nama lengkap<input name="nama" value={form.nama} onChange={update} required placeholder="Nama kamu" className={fieldClass} /></label><label className="block text-sm font-bold text-emerald-950">Tanggal lahir<input name="tglLahir" type="date" value={form.tglLahir} onChange={update} required className={fieldClass} /></label></div>
            <label className="block text-sm font-bold text-emerald-950">Alamat<input name="alamat" value={form.alamat} onChange={update} required placeholder="Alamat tempat tinggal" className={fieldClass} /></label>
            <label className="block text-sm font-bold text-emerald-950">Alasan ingin bergabung<textarea name="alasan" value={form.alasan} onChange={update} required rows={4} placeholder="Ceritakan sedikit tentang dirimu" className={fieldClass} /></label>
            <button type="submit" className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-800 px-5 py-3.5 font-bold text-white transition hover:bg-emerald-700"><MessageCircle size={19} /> Lanjutkan ke WhatsApp <ArrowUpRight size={17} /></button>
          </form>
        </div>
      </div>
    </section>
  );
}
