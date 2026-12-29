import { BookOpen, CalendarDays, HandHeart, HeartHandshake, Megaphone, Mic2, MoonStar, Music2, Users } from "lucide-react";

const kegiatan = [
  { nama: "Latihan Hadroh", waktu: "Malam Ahad setelah Isya", keterangan: "Latihan seni Islami bersama remaja masjid.", icon: Music2 },
  { nama: "Pengajaran Al-Qur’an", waktu: "Bulan Ramadan", keterangan: "Mendampingi anak-anak belajar membaca Al-Qur’an.", icon: BookOpen },
  { nama: "Berbagi Takjil", waktu: "Bulan Ramadan", keterangan: "Membagikan takjil kepada masyarakat menjelang berbuka.", icon: HandHeart },
  { nama: "Takbir Keliling", waktu: "Malam hari raya", keterangan: "Menghidupkan suasana hari raya bersama warga.", icon: Megaphone },
  { nama: "Bilal Sholat", waktu: "Waktu sholat", keterangan: "Membantu pelaksanaan sholat berjamaah di masjid.", icon: Mic2 },
  { nama: "Kerja Bakti Masjid", waktu: "Jumat akhir setiap bulan", keterangan: "Membersihkan dan merapikan lingkungan masjid.", icon: HeartHandshake },
  { nama: "Kajian Remaja", waktu: "Minggu pertama setiap bulan", keterangan: "Ruang belajar Islam yang dekat dengan keseharian remaja.", icon: Users },
  { nama: "Piket Kebersihan", waktu: "Bergilir setiap pekan", keterangan: "Menjaga kenyamanan ruang ibadah secara bersama.", icon: CalendarDays },
  { nama: "Tahun Baru Islam", waktu: "1 Muharram", keterangan: "Pawai dan kegiatan sosial menyambut tahun baru Hijriah.", icon: MoonStar },
];

export default function KegiatanRemas() {
  return (
    <section id="kegiatanremas" className="scroll-mt-24 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl"><h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Kegiatan yang menyatukan</h2><p className="mt-4 leading-7 text-slate-600">Dari belajar hingga membantu warga, setiap program menjadi kesempatan untuk bertumbuh dan memberi manfaat.</p></div>
        <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {kegiatan.map((item, index) => <article key={item.nama} className="reveal-card group rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl" style={{ animationDelay: Math.min(index, 8) * 55 + "ms" }}>
            <div className="inline-flex rounded-2xl bg-emerald-100 p-4 text-emerald-800 transition group-hover:rotate-6 group-hover:bg-amber-100"><item.icon size={27} strokeWidth={1.7} /></div>
            <h3 className="mt-6 text-xl font-bold text-emerald-950">{item.nama}</h3>
            <p className="mt-2 min-h-12 text-sm leading-6 text-slate-600">{item.keterangan}</p>
            <p className="mt-5 flex items-center gap-2 border-t border-emerald-100 pt-4 text-sm font-semibold text-emerald-700"><CalendarDays size={16} /> {item.waktu}</p>
          </article>)}
        </div>
      </div>
    </section>
  );
}
