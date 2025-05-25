"use client";

import { useEffect, useState } from "react";

const Sambutan = () => {
  const [isMobile, setIsMobile] = useState(false);
  const [showMoreKetua, setShowMoreKetua] = useState(false);
  const [showMoreWakil, setShowMoreWakil] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const ketuaText = `Assalamu’alaikum warahmatullahi wabarakatuh.

Saya, Achmad Fauzan, selaku Ketua Remaja Masjid, dengan penuh rasa syukur dan bahagia menyambut hangat kehadiran teman-teman semua di website resmi Remaja Masjid An-Nur ini. Platform ini bukan sekadar sarana informasi, tetapi juga menjadi wadah untuk mempererat ukhuwah Islamiyah di antara kita semua, khususnya generasi muda yang peduli terhadap masjid dan dakwah.

Melalui website ini, kami berharap semangat kebersamaan dapat terus tumbuh dan berkembang, menjembatani berbagai kegiatan positif yang mengedepankan nilai-nilai keislaman dan kepedulian sosial. Kami ingin menjadikan ruang digital ini sebagai tempat untuk berbagi ilmu, memperluas wawasan keagamaan, serta menyebarkan inspirasi dan motivasi dalam menjalani kehidupan sehari-hari.

Kehadiran teknologi seharusnya tidak menjauhkan kita dari nilai-nilai agama, justru sebaliknya, harus menjadi sarana untuk memperkuat dakwah dan membangun peradaban yang lebih baik. Oleh karena itu, kami mengajak seluruh remaja dan masyarakat umum untuk aktif berpartisipasi, berkontribusi, dan berkolaborasi dalam setiap program yang kami selenggarakan melalui platform ini.

Mari kita manfaatkan media ini dengan sebaik-baiknya sebagai alat dakwah yang kreatif dan konstruktif, agar semangat mencintai masjid tidak hanya tumbuh dalam hati, tetapi juga tercermin dalam tindakan nyata. Semoga setiap langkah kecil yang kita lakukan melalui website ini menjadi amal jariyah yang terus mengalir pahalanya.

Wassalamu’alaikum warahmatullahi wabarakatuh.`;

  const wakilText = `Assalamu’alaikum warahmatullahi wabarakatuh.

Saya, Akmal Arba Atitra, selaku Wakil Ketua Remaja Masjid An-Nur, mengucapkan salam hangat kepada seluruh pengunjung website ini. Kehadiran teman-teman di sini merupakan bagian dari semangat kolektif kita untuk terus memperkuat peran remaja dalam kehidupan beragama dan bermasyarakat. Semoga platform ini dapat menjadi jembatan yang menghubungkan hati-hati yang rindu akan kebaikan, serta menjadi media penyebaran nilai-nilai Islam yang penuh rahmat dan kasih sayang.

Sebagai remaja masjid, kita memiliki peran penting dalam menjaga, menghidupkan, dan memakmurkan masjid sebagai pusat peradaban umat. Semangat kebersamaan yang kita rawat bersama adalah fondasi utama untuk mewujudkan perubahan ke arah yang lebih baik. Melalui kerja sama, kepedulian, dan kontribusi nyata, kita bisa melahirkan berbagai program yang inspiratif, edukatif, dan solutif untuk menjawab tantangan zaman.

Kami percaya bahwa dakwah tidak terbatas di atas mimbar, melainkan bisa hadir melalui media sosial, kegiatan sosial, maupun inovasi digital seperti website ini. Maka dari itu, mari kita manfaatkan setiap kesempatan untuk memperluas pengaruh positif, menjalin silaturahmi, serta membangkitkan semangat berkontribusi dalam masyarakat.

Dengan penuh harapan, saya mengajak seluruh remaja untuk terus menyalakan semangat kepedulian, saling mendukung satu sama lain, dan terus belajar demi menciptakan generasi muda yang tangguh, cerdas, dan berakhlak mulia. Semoga setiap niat baik kita mendapatkan ridha Allah SWT dan membawa manfaat yang luas bagi umat.

Wassalamu’alaikum warahmatullahi wabarakatuh.`;

  const renderText = (text: string, showMore: boolean) => {
    const maxChars = 200;
    if (!isMobile || showMore) return text;
    return text.length > maxChars ? text.substring(0, maxChars) + "..." : text;
  };

  return (
    <div className="w-full py-12 px-4 md:px-12 bg-white">
      <h2 className="text-4xl text-green-900 font-bold mb-8" id="tentang">
        Tentang Kami
      </h2>

      {/* Card Ketua */}
      <div className="bg-white rounded-xl shadow-md border border-green-900 overflow-hidden mb-8 w-full">
        <div className="flex flex-col md:flex-row w-full">
          <div className="flex justify-center items-center md:w-1/3 p-4">
            <video
              src="/assets/SambutanKetua.mp4"
              className="rounded-lg object-cover w-full h-full"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="p-4 md:w-2/3">
            <h2 className="text-lg font-semibold text-green-900 mb-2">
              Sambutan Ketua
            </h2>
            <p className="text-sm md:text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {renderText(ketuaText, showMoreKetua)}
            </p>
            {isMobile && (
              <div className="mt-2">
                <button
                  onClick={() => setShowMoreKetua(!showMoreKetua)}
                  className="text-green-700 text-sm font-medium underline"
                >
                  {showMoreKetua ? "Tutup" : "Baca Selengkapnya"}
                </button>
              </div>
            )}
            <p className="text-sm md:text-lg mt-4 text-green-900 font-bold">
              Achmad Fauzan
            </p>
            <p className="text-xs md:text-sm text-gray-600">
              Ketua Remaja Masjid
            </p>
          </div>
        </div>
      </div>

      {/* Card Wakil */}
      <div className="bg-white rounded-xl shadow-md border border-yellow-400 overflow-hidden w-full">
        <div className="flex flex-col md:flex-row w-full">
          <div className="flex justify-center items-center md:w-1/3 p-4">
            <video
              src="/assets/SambutanWakil.mp4"
              className="rounded-lg object-cover w-full h-full"
              autoPlay
              muted
              loop
              playsInline
            />
          </div>
          <div className="p-4 md:w-2/3">
            <h2 className="text-lg font-semibold text-yellow-600 mb-2">
              Sambutan Wakil Ketua
            </h2>
            <p className="text-sm md:text-lg text-gray-700 leading-relaxed whitespace-pre-line">
              {renderText(wakilText, showMoreWakil)}
            </p>
            {isMobile && (
              <div className="mt-2">
                <button
                  onClick={() => setShowMoreWakil(!showMoreWakil)}
                  className="text-yellow-600 text-sm font-medium underline"
                >
                  {showMoreWakil ? "Tutup" : "Baca Selengkapnya"}
                </button>
              </div>
            )}
            <p className="text-sm md:text-lg mt-4 text-yellow-600 font-bold">
              Akmal Arba Atitra
            </p>
            <p className="text-xs md:text-sm text-gray-600">
              Wakil Ketua Remaja Masjid
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sambutan;
