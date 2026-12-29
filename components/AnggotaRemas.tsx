"use client";

import { useMemo, useState } from "react";
import { ChevronDown, Users } from "lucide-react";

const members = [
  { name: "Achmad Fauzan", role: "Ketua Remaja Masjid", team: "Pengurus Inti" },
  { name: "Akmal Arba Atitra", role: "Wakil Ketua Remaja Masjid", team: "Pengurus Inti" },
  { name: "Alghifari Ramadhan", role: "Sekretaris 1", team: "Pengurus Inti" },
  { name: "Zahra Dwi Khairina", role: "Sekretaris 2", team: "Pengurus Inti" },
  { name: "Khaifa Adha Mukhlis", role: "Bendahara 1", team: "Pengurus Inti" },
  { name: "Fitri Amalia Rizky", role: "Bendahara 2", team: "Pengurus Inti" },
  { name: "Revario Sayiddina Al Habsy", role: "Kepala Divisi Dakwah & Pendidikan", team: "Dakwah & Pendidikan" },
  { name: "Nanda Fazriyah", role: "Anggota Divisi Pendidikan & Dakwah", team: "Dakwah & Pendidikan" },
  { name: "Rani Indi Putri", role: "Anggota Divisi Pendidikan & Dakwah", team: "Dakwah & Pendidikan" },
  { name: "Ghifran Al Azzam", role: "Kepala Divisi Humas", team: "Humas" },
  { name: "Muhammad Rico Cahya Putra", role: "Anggota Divisi Humas", team: "Humas" },
  { name: "Misbah'hul Anwar Putra", role: "Anggota Divisi Humas", team: "Humas" },
  { name: "Sulton Maulana Abdul Fatir", role: "Kepala Divisi Olahraga & Kesenian", team: "Olahraga & Kesenian" },
  { name: "Muhamad Adrian Ramadhan Putra", role: "Anggota Divisi Olahraga & Kesenian", team: "Olahraga & Kesenian" },
  { name: "Fika", role: "Kepala Divisi Pemberdayaan Perempuan", team: "Pemberdayaan Perempuan" },
  { name: "Amah", role: "Anggota Divisi Pemberdayaan Perempuan", team: "Pemberdayaan Perempuan" },
  { name: "Yuli", role: "Anggota Divisi Pemberdayaan Perempuan", team: "Pemberdayaan Perempuan" },
  { name: "Rani", role: "Kepala Divisi Sosial & Kemasyarakatan", team: "Sosial & Kemasyarakatan" },
  { name: "Luna", role: "Anggota Divisi Sosial & Kemasyarakatan", team: "Sosial & Kemasyarakatan" },
  { name: "Azizah", role: "Anggota Divisi Sosial & Kemasyarakatan", team: "Sosial & Kemasyarakatan" },
  { name: "Abdillah", role: "Kepala Divisi Kreasi & Inovasi", team: "Kreasi & Inovasi" },
  { name: "Rasyha Wijaya", role: "Anggota Divisi Kreasi & Inovasi", team: "Kreasi & Inovasi" },
  { name: "Radit", role: "Anggota Divisi Kreasi & Inovasi", team: "Kreasi & Inovasi" },
  { name: "Zhafira Naswa", role: "Anggota Divisi Kreasi & Inovasi", team: "Kreasi & Inovasi" },
];
const teams = ["Semua", ...Array.from(new Set(members.map(member => member.team)))];

export default function Anggotaremas() {
  const [selectedTeam, setSelectedTeam] = useState("Semua");
  const [showAll, setShowAll] = useState(false);
  const filtered = useMemo(() => selectedTeam === "Semua" ? members : members.filter(member => member.team === selectedTeam), [selectedTeam]);
  const visible = showAll || selectedTeam !== "Semua" ? filtered : filtered.slice(0, 9);

  return (
    <section id="anggota-remas" className="scroll-mt-24 bg-[#f1f6ef] px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Kenali tim Remaja Masjid</h2><p className="mt-3 max-w-2xl leading-7 text-slate-600">Setiap orang membawa kemampuan yang berbeda untuk memakmurkan masjid dan melayani masyarakat.</p></div>
          <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-emerald-800"><Users size={17} /> {members.length} anggota</p>
        </div>
        <div className="mt-8 flex gap-2 overflow-x-auto pb-2" role="group" aria-label="Filter divisi anggota">
          {teams.map(team => <button key={team} type="button" onClick={() => { setSelectedTeam(team); setShowAll(false); }} aria-pressed={selectedTeam === team} className={"shrink-0 rounded-full border px-4 py-2 text-sm font-semibold transition " + (selectedTeam === team ? "border-emerald-800 bg-emerald-800 text-white" : "border-emerald-200 bg-white text-emerald-800 hover:bg-emerald-50")}>{team}</button>)}
        </div>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((member, index) => <article key={member.name + member.role} className="reveal-card rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: Math.min(index, 8) * 40 + "ms" }}>
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-lg font-extrabold text-emerald-800" aria-hidden="true">{member.name.split(" ").slice(0, 2).map(word => word[0]).join("")}</div>
            <h3 className="text-lg font-bold text-emerald-950">{member.name}</h3>
            <p className="mt-2 text-sm text-slate-600">{member.role}</p>
          </article>)}
        </div>
        {selectedTeam === "Semua" && filtered.length > visible.length && <div className="mt-8 text-center"><button onClick={() => setShowAll(true)} className="inline-flex items-center gap-2 rounded-full border border-emerald-300 bg-white px-6 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50">Lihat semua anggota <ChevronDown size={18} /></button></div>}
        {selectedTeam === "Semua" && showAll && <div className="mt-8 text-center"><button onClick={() => setShowAll(false)} className="rounded-full border border-emerald-300 bg-white px-6 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50">Tampilkan lebih ringkas</button></div>}
      </div>
    </section>
  );
}
