import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, ChevronDown, HeartHandshake, Landmark, MessageCircle, Users } from "lucide-react";

const pembina = ["Kepala Kelurahan Cibubur", "Pimpinan Ranting DMI Kelurahan Cibubur", "Ketua RW 09 Kelurahan Cibubur", "LMK RW 09 Kelurahan Cibubur"];
const penasihat = ["H. Ramlan Sungkawa, SE", "Drs. H. Zubaidi Yusuf", "Drs. H. Hasan Basri Alim, MM", "H. Moch Nasir", "Umih"];
const pengurusInti = [
  { jabatan: "Ketua DKM", nama: "Ust. Ahmad Fadilah S.Pd M.Pd" },
  { jabatan: "Sekretaris", nama: "Akbar Anas S.Pd" },
  { jabatan: "Bendahara", nama: "Mohammad Reza Firdaus S.T" },
  { jabatan: "Bendahara", nama: "Djuremi" },
];
const bidang = [
  { nama: "Ibadah dan Dakwah", anggota: ["Ajis Subchan", "Ibnu Syifa S.Pd"] },
  { nama: "Pendidikan dan Pelatihan", anggota: ["Drs. Sarwandi", "Sudiarto", "Imas Sumartini S.Ag"] },
  { nama: "Sarana dan Prasarana", anggota: ["Soetjipto", "Tri Wibowo, SE", "Edy Supriadi"] },
  { nama: "Kewanitaan", anggota: ["Mimin Mintarsih", "Yati"] },
  { nama: "Remaja", anggota: ["Adjat Sudrajat", "Achmad Fauzan Pratama", "Revario Sayiddina Al Habsy"] },
  { nama: "Dana dan Humas", anggota: ["Dede M Yusuf"] },
  { nama: "Marbot", anggota: ["Kasuri", "Supriyadi"] },
];
const gallery = ["/assets/galerimasjid2.jpg", "/assets/galerimasjid4.jpg", "/assets/galerimasjid5.jpg", "/assets/galerimasjid6.jpg", "/assets/galerimasjid7.jpg", "/assets/galerimasjid8.jpg"];

export default function Tentang() {
  return (
    <main className="islamic-page min-h-screen">
      <section className="islamic-hero pattern-grid px-5 py-16 text-white lg:py-24">
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_.9fr]">
          <div className="reveal-card">
            <h1 className="display-title">Mengenal Masjid <em>An-Nur</em></h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-50/85">Rumah ibadah yang tumbuh bersama warga Cibubur. Di sini, ibadah, ilmu, dan kepedulian sosial bertemu dalam semangat memakmurkan masjid.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#sejarah" className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-6 py-3 font-bold text-emerald-950 transition hover:-translate-y-1 hover:bg-amber-200">Baca sejarah <ArrowRight size={18} /></a><a href="#kepengurusan" className="inline-flex items-center gap-2 rounded-full border border-white/50 px-6 py-3 font-bold text-white transition hover:-translate-y-1 hover:bg-white/10">Kenali pengurus</a></div>
          </div>
          <div className="relative mx-auto w-full max-w-[540px]">
            <div className="absolute -inset-4 rounded-[2.5rem] border border-white/15" />
            <div className="relative overflow-hidden rounded-[2rem] border-8 border-white bg-white shadow-2xl shadow-black/25"><Image src="/assets/galerimasjid2.jpg" alt="Pintu menuju ruang ibadah Masjid An-Nur" width={900} height={650} priority className="h-[360px] w-full object-cover sm:h-[430px]" /></div>
            <div className="absolute -bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-emerald-950 shadow-xl"><Image src="/assets/dkm.png" alt="" width={48} height={48} className="h-12 w-12 rounded-full bg-white object-cover" /><span className="text-sm font-bold">Masjid Jami An-Nur · Cibubur</span></div>
          </div>
        </div>
      </section>

      <section id="sejarah" className="scroll-mt-24 px-5 py-20">
        <div className="mx-auto max-w-7xl"><div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr]"><div><div className="mb-5 inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-800"><Landmark size={30} /></div><h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Sejarah yang tumbuh bersama warga</h2><p className="mt-5 leading-8 text-slate-600">Masjid An-Nur dibangun dari kepedulian masyarakat terhadap kebutuhan tempat ibadah yang layak. Seiring waktu, perannya meluas menjadi ruang belajar dan kegiatan sosial bagi lingkungan sekitar.</p></div><div className="space-y-4">{[
          { title: "Berawal dari kebutuhan bersama", text: "Masjid dibangun sebagai bentuk kepedulian masyarakat terhadap kebutuhan tempat ibadah yang layak di lingkungan Cibubur.", icon: HeartHandshake },
          { title: "Menjadi ruang ilmu dan kebersamaan", text: "Kegiatan masjid berkembang melalui kajian, pendidikan Al-Qur’an, dan aktivitas remaja masjid.", icon: BookOpen },
          { title: "Terus memberi manfaat", text: "Masjid An-Nur menjadi tempat ibadah sekaligus wadah persaudaraan dan kepedulian sosial masyarakat.", icon: Users },
        ].map((step, index) => <article key={step.title} className="reveal-card flex gap-5 rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: index * 90 + "ms" }}><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800"><step.icon size={24} /></div><div><h3 className="text-lg font-bold text-emerald-950">{step.title}</h3><p className="mt-2 leading-7 text-slate-600">{step.text}</p></div></article>)}</div></div></div>
      </section>

      <section id="kepengurusan" className="scroll-mt-24 bg-[#edf5ed] px-5 py-20"><div className="mx-auto max-w-7xl"><div className="max-w-2xl"><h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Profil Pengurus DKM</h2><p className="mt-4 leading-7 text-slate-600">Dewan Kemakmuran Masjid An-Nur mengelola kegiatan ibadah, pendidikan, sarana, dan pelayanan umat bersama warga dan relawan.</p></div>
        <div className="mt-9 grid gap-6 overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-lg lg:grid-cols-[300px_1fr]"><div className="relative min-h-[330px] bg-emerald-100"><Image src="/assets/ketuadkm.jpg" alt="Ust. Ahmad Fadilah, Ketua DKM Masjid An-Nur" fill sizes="(max-width: 1024px) 100vw, 300px" className="object-cover object-top" /></div><div className="flex flex-col justify-center p-6 sm:p-9"><p className="font-arabic text-3xl text-emerald-700" lang="ar" dir="rtl">السَّلَامُ عَلَيْكُمْ</p><h3 className="mt-4 text-2xl font-bold text-emerald-950">Sambutan Ketua DKM</h3><blockquote className="mt-4 border-l-4 border-amber-300 pl-5 text-lg leading-8 text-slate-700">“Mari bersama-sama memakmurkan masjid ini sebagai pusat ibadah, ilmu, dan persaudaraan umat. Semoga kebersamaan ini membawa berkah bagi kita semua.”</blockquote><p className="mt-6 font-bold text-emerald-950">Ust. Ahmad Fadilah S.Pd M.Pd</p><p className="text-sm text-emerald-700">Ketua DKM Masjid An-Nur</p></div></div>
        <h3 className="mt-14 text-2xl font-extrabold text-emerald-950">Pengurus inti</h3><div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{pengurusInti.map((person, index) => <article key={person.jabatan + person.nama} className="reveal-card rounded-2xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg" style={{ animationDelay: index * 60 + "ms" }}><div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800"><Users size={22} /></div><p className="text-sm font-semibold text-emerald-700">{person.jabatan}</p><h4 className="mt-2 text-lg font-bold text-emerald-950">{person.nama}</h4></article>)}</div>
        <div className="mt-10 grid gap-6 lg:grid-cols-2"><div className="rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8"><h3 className="text-xl font-bold text-emerald-950">Pembina & penasihat</h3><div className="mt-5 grid gap-5 sm:grid-cols-2"><div><h4 className="font-bold text-emerald-800">Pembina</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">{pembina.map(name => <li key={name}>{name}</li>)}</ul></div><div><h4 className="font-bold text-emerald-800">Penasihat</h4><ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">{penasihat.map(name => <li key={name}>{name}</li>)}</ul></div></div></div><div className="rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8"><h3 className="text-xl font-bold text-emerald-950">Bidang pelayanan</h3><div className="mt-4 divide-y divide-emerald-100">{bidang.map(group => <details key={group.nama} className="group py-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-emerald-900 marker:hidden">{group.nama}<ChevronDown size={18} className="shrink-0 transition group-open:rotate-180" /></summary><ul className="mt-3 space-y-1 text-sm leading-6 text-slate-600">{group.anggota.map(name => <li key={name}>{name}</li>)}</ul></details>)}</div></div></div>
        <details className="group mt-6 rounded-3xl border border-emerald-100 bg-white p-6 sm:p-8"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-xl font-bold text-emerald-950 marker:hidden"><span>Dokumen SK Kepengurusan</span><ChevronDown size={20} className="transition group-open:rotate-180" /></summary><p className="mt-3 text-sm text-slate-600">Buka halaman dokumen untuk melihatnya dalam ukuran penuh.</p><div className="mt-5 grid gap-4 sm:grid-cols-3">{[1,2,3].map(page => <a key={page} href={"/flipbook/page" + page + ".png"} target="_blank" rel="noopener noreferrer" className="group/card overflow-hidden rounded-2xl border border-emerald-100 bg-emerald-50"><Image src={"/flipbook/page" + page + ".png"} alt={"Halaman " + page + " SK Kepengurusan"} width={420} height={560} className="aspect-[3/4] w-full object-cover transition group-hover/card:scale-105" /><span className="flex items-center justify-between p-3 text-sm font-bold text-emerald-800">Halaman {page}<ArrowUpRight size={17} /></span></a>)}</div></details>
      </div></section>

      <section className="px-5 py-20"><div className="mx-auto max-w-7xl"><div className="flex flex-wrap items-end justify-between gap-4"><div><h2 className="text-3xl font-extrabold text-emerald-950 sm:text-4xl">Sudut-sudut Masjid An-Nur</h2><p className="mt-3 text-slate-600">Galeri masjid dan kegiatan di lingkungan An-Nur.</p></div><Link href="/kontak" className="inline-flex items-center gap-2 font-bold text-emerald-800 hover:text-emerald-950">Hubungi pengurus <MessageCircle size={18} /></Link></div><div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{gallery.map((src, index) => <a href={src} target="_blank" rel="noopener noreferrer" key={src} className="group relative h-64 overflow-hidden rounded-3xl bg-emerald-100 shadow-sm"><Image src={src} alt={"Galeri Masjid An-Nur " + (index + 1)} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-110" /><span className="absolute bottom-4 right-4 rounded-full bg-white/90 p-2 text-emerald-900 opacity-0 transition group-hover:opacity-100"><ArrowUpRight size={18} /></span></a>)}</div></div></section>
    </main>
  );
}
