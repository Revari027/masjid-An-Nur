import { MessageSquareQuote, PlayCircle } from "lucide-react";

const greetings = [
  {
    name: "Achmad Fauzan",
    role: "Ketua Remaja Masjid",
    video: "/assets/SambutanKetua.mp4",
    intro: "Assalamu’alaikum warahmatullahi wabarakatuh. Selamat datang di ruang digital Remaja Masjid An-Nur. Semoga ruang ini mempererat ukhuwah dan mengajak lebih banyak pemuda untuk peduli pada masjid dan dakwah.",
    full: `Assalamu’alaikum warahmatullahi wabarakatuh.

Saya, Achmad Fauzan, selaku Ketua Remaja Masjid, dengan penuh rasa syukur dan bahagia menyambut hangat kehadiran teman-teman semua di website resmi Remaja Masjid An-Nur ini. Platform ini bukan sekadar sarana informasi, tetapi juga menjadi wadah untuk mempererat ukhuwah Islamiyah di antara kita semua, khususnya generasi muda yang peduli terhadap masjid dan dakwah.

Melalui website ini, kami berharap semangat kebersamaan dapat terus tumbuh dan berkembang, menjembatani berbagai kegiatan positif yang mengedepankan nilai-nilai keislaman dan kepedulian sosial. Kami ingin menjadikan ruang digital ini sebagai tempat untuk berbagi ilmu, memperluas wawasan keagamaan, serta menyebarkan inspirasi dan motivasi dalam menjalani kehidupan sehari-hari.

Kehadiran teknologi seharusnya tidak menjauhkan kita dari nilai-nilai agama, justru sebaliknya, harus menjadi sarana untuk memperkuat dakwah dan membangun peradaban yang lebih baik. Oleh karena itu, kami mengajak seluruh remaja dan masyarakat umum untuk aktif berpartisipasi, berkontribusi, dan berkolaborasi dalam setiap program yang kami selenggarakan melalui platform ini.

Mari kita manfaatkan media ini dengan sebaik-baiknya sebagai alat dakwah yang kreatif dan konstruktif, agar semangat mencintai masjid tidak hanya tumbuh dalam hati, tetapi juga tercermin dalam tindakan nyata. Semoga setiap langkah kecil yang kita lakukan melalui website ini menjadi amal jariyah yang terus mengalir pahalanya.

Wassalamu’alaikum warahmatullahi wabarakatuh.`,
  },
  {
    name: "Akmal Arba Atitra",
    role: "Wakil Ketua Remaja Masjid",
    video: "/assets/SambutanWakil.mp4",
    intro: "Assalamu’alaikum warahmatullahi wabarakatuh. Remaja masjid memiliki peran dalam menjaga dan memakmurkan masjid. Kebersamaan menjadi dasar untuk menghadirkan kegiatan yang bermanfaat bagi sesama.",
    full: `Assalamu’alaikum warahmatullahi wabarakatuh.

Saya, Akmal Arba Atitra, selaku Wakil Ketua Remaja Masjid An-Nur, mengucapkan salam hangat kepada seluruh pengunjung website ini. Kehadiran teman-teman di sini merupakan bagian dari semangat kolektif kita untuk terus memperkuat peran remaja dalam kehidupan beragama dan bermasyarakat. Semoga platform ini dapat menjadi jembatan yang menghubungkan hati-hati yang rindu akan kebaikan, serta menjadi media penyebaran nilai-nilai Islam yang penuh rahmat dan kasih sayang.

Sebagai remaja masjid, kita memiliki peran penting dalam menjaga, menghidupkan, dan memakmurkan masjid sebagai pusat peradaban umat. Semangat kebersamaan yang kita rawat bersama adalah fondasi utama untuk mewujudkan perubahan ke arah yang lebih baik. Melalui kerja sama, kepedulian, dan kontribusi nyata, kita bisa melahirkan berbagai program yang inspiratif, edukatif, dan solutif untuk menjawab tantangan zaman.

Kami percaya bahwa dakwah tidak terbatas di atas mimbar, melainkan bisa hadir melalui media sosial, kegiatan sosial, maupun inovasi digital seperti website ini. Maka dari itu, mari kita manfaatkan setiap kesempatan untuk memperluas pengaruh positif, menjalin silaturahmi, serta membangkitkan semangat berkontribusi dalam masyarakat.

Dengan penuh harapan, saya mengajak seluruh remaja untuk terus menyalakan semangat kepedulian, saling mendukung satu sama lain, dan terus belajar demi menciptakan generasi muda yang tangguh, cerdas, dan berakhlak mulia. Semoga setiap niat baik kita mendapatkan ridha Allah SWT dan membawa manfaat yang luas bagi umat.

Wassalamu’alaikum warahmatullahi wabarakatuh.`,
  },
];

export default function Sambutan() {
  return (
    <section id="tentang" className="scroll-mt-24 px-5 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight text-emerald-950 sm:text-4xl">Suara dari pengurus muda</h2>
          <p className="mt-4 leading-7 text-slate-600">Kenali semangat yang menggerakkan Remaja Masjid An-Nur lewat sambutan ketua dan wakil ketua.</p>
        </div>
        <div className="mt-9 grid gap-6 lg:grid-cols-2">
          {greetings.map(greeting => (
            <article key={greeting.name} className="overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative bg-emerald-950">
                <video src={greeting.video} controls preload="metadata" playsInline className="aspect-video w-full object-contain" aria-label={"Video sambutan " + greeting.role} />
                <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-emerald-950/80 p-2 text-amber-200"><PlayCircle size={20} /></span>
              </div>
              <div className="p-6 sm:p-8">
                <MessageSquareQuote size={28} className="text-amber-600" />
                <h3 className="mt-4 text-xl font-bold text-emerald-950">{greeting.name}</h3>
                <p className="mt-1 text-sm font-semibold text-emerald-700">{greeting.role}</p>
                <p className="mt-5 leading-7 text-slate-700">{greeting.intro}</p>
                <details className="group mt-4 border-t border-emerald-100 pt-4">
                  <summary className="cursor-pointer list-none font-bold text-emerald-800 marker:hidden">Baca sambutan lengkap <span className="ml-1 inline-block transition-transform group-open:rotate-90">→</span></summary>
                  <p className="mt-4 whitespace-pre-line leading-7 text-slate-600">{greeting.full}</p>
                </details>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
