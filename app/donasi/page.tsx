"use client";

import { useState } from "react";
import { FaHandHoldingHeart, FaPhoneAlt, FaInfoCircle } from "react-icons/fa";

const Donasi = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<string | null>(null);

  const closeModal = () => setActiveModal(null);

  return (
    <div className="min-h-screen bg-white text-green-900 p-6 md:p-12">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6">Infaq & Sedekah</h1>
        <p className="text-center text-sm md:text-base max-w-2xl mx-auto mb-10">
          Bersama kita bisa menyalakan harapan. Mari berbagi untuk dunia yang
          lebih adil dan penuh kasih. Donasi Anda berarti kehidupan bagi banyak
          orang di luar sana.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Gambar QR dan Konfirmasi */}
          <div className="md:col-span-2 md:row-span-3 bg-green-50 rounded-lg shadow p-4 flex flex-col gap-4">
            <div
              className="w-full flex justify-center items-center cursor-pointer"
              onClick={() => setIsModalOpen(true)}
            >
              <img
                src="/assets/donasi.jpg"
                alt="QR Code Donasi"
                className="w-full object-contain aspect-video md:aspect-auto rounded-md"
              />
            </div>
            <p className="text-center text-xs text-gray-600 md:hidden">
              Klik gambar untuk memperbesar
            </p>

            {isModalOpen && (
              <div
                className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50"
                onClick={() => setIsModalOpen(false)}
              >
                <img
                  src="/assets/donasi.jpg"
                  alt="QR Code Besar"
                  className="w-11/12 md:w-1/2 max-h-[90vh] rounded-lg shadow-lg"
                />
              </div>
            )}

            <div className="bg-white p-4 rounded-lg shadow border mt-2">
              <h3 className="text-lg font-semibold mb-2">
                Konfirmasi Infaq / Sedekah
              </h3>
              <p className="text-sm mb-4">
                Setelah Anda melakukan transfer melalui QRIS di atas,{" "}
                <b>
                  silakan lakukan konfirmasi kepada bendahara melalui WhatsApp
                </b>{" "}
                agar kami dapat mencatat dan menindaklanjuti donasi Anda dengan
                baik.
              </p>
              <button
                onClick={() =>
                  window.open("https://wa.me/+6282167348727", "_blank")
                }
                className="bg-green-900 hover:bg-green-800 text-white px-4 py-2 rounded-md w-full text-sm font-semibold"
              >
                Klik untuk hubungi Bendahara via WhatsApp
              </button>
            </div>
          </div>

          {/* Keutamaan */}
          <div className="md:col-span-2 md:row-span-5 bg-green-100 rounded-lg p-6 shadow flex flex-col justify-between order-3 md:order-none">
            <div>
              <span className="inline-block bg-green-800 text-white px-3 py-1 text-xs font-semibold rounded-full mb-3">
                Pahala Mengalir Tanpa Henti
              </span>
              <h2 className="text-2xl font-bold mb-3">Keutamaan Bersedekah</h2>
              <p className="text-sm md:text-base mb-4">
                Sedekah bukan hanya meringankan beban sesama, tapi juga
                membersihkan hati, memperluas rezeki, dan menjadi penolong kita
                di hari akhir.
              </p>
              <p className="text-sm md:text-base mb-4">
                Rasulullah SAW bersabda:{" "}
                <em>
                  “Naungan orang mukmin pada hari kiamat adalah sedekahnya.”
                </em>
              </p>
              <blockquote className="italic text-green-800 border-l-4 border-green-900 pl-4 mb-4">
                <p className="text-right font-arabic text-xl leading-relaxed mb-2">
                  مَثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ
                  كَمَثَلِ حَبَّةٍ أَنْبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ
                  سُنبُلَةٍ مِّائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَن يَشَاءُ
                  ۗ وَاللَّهُ وَاسِعٌ عَلِيمٌ
                </p>
                “Perumpamaan (nafkah yang dikeluarkan oleh) orang-orang yang
                menafkahkan hartanya di jalan Allah adalah serupa dengan sebutir
                benih yang menumbuhkan tujuh bulir, pada tiap-tiap bulir:
                seratus biji. Allah melipatgandakan (ganjaran) bagi siapa yang
                Dia kehendaki.”
                <br />
                <span className="font-semibold">[QS. Al-Baqarah: 261]</span>
              </blockquote>

              <h3 className="text-xl font-semibold mt-6 mb-2">
                Manfaat Dunia dan Akhirat
              </h3>
              <ul className="list-disc list-inside text-sm md:text-base space-y-1 mb-4">
                <li>Menjadi penolak bala dan musibah.</li>
                <li>Mendatangkan keberkahan dalam harta dan hidup.</li>
                <li>Menumbuhkan empati dan kasih sayang.</li>
                <li>Menjadi bukti kepedulian terhadap sesama.</li>
              </ul>

              <p className="text-sm md:text-base mb-6">
                Jangan tunda kebaikan, karena kesempatan tidak selalu datang dua
                kali. Jadilah pribadi yang gemar memberi.
              </p>

              {/* Video Dakwah */}
              <div className="relative w-full pb-[56.25%] mt-6 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/tu7D2jPY9c4"
                  title="Keutamaan Infaq dan Sedekah - Ustadz Adi Hidayat"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="relative w-full pb-[56.25%] mt-6 rounded-lg overflow-hidden shadow-lg">
                <iframe
                  className="absolute top-0 left-0 w-full h-full"
                  src="https://www.youtube.com/embed/bhRqJMocDaQ"
                  title="Manfaat Membiasakan Sedekah - Ustadz Adi Hidayat"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>

          {/* Manfaat dan Aksi */}
          <div className="md:col-span-2 md:row-span-2 bg-green-50 rounded-lg p-5 shadow">
            <h2 className="text-2xl font-semibold mb-3">
              Mengapa Anda Perlu Berinfaq dan Sedekah?
            </h2>
            <ul className="list-disc list-inside text-sm md:text-base mb-4 space-y-1">
              <li>Menopang operasional masjid.</li>
              <li>Menyokong pendidikan yatim & dhuafa.</li>
              <li>Memberdayakan masyarakat fakir miskin.</li>
              <li>Amal jariyah yang tak terputus.</li>
            </ul>
            <p className="text-sm md:text-base mb-4">
              Saat Anda berdonasi, Anda sedang menanam benih kebaikan yang akan
              tumbuh dan berbuah kebaikan pula.
            </p>

            {/* Tombol Aksi */}
            <div className="flex flex-wrap gap-2">
              <button
                className="flex items-center gap-2 bg-green-900 text-white px-4 py-2 rounded-md hover:bg-green-800 transition"
                onClick={() => setActiveModal("info")}
              >
                <FaInfoCircle /> Info Lengkap
              </button>
              <button
                onClick={() => setActiveModal("contact")}
                className="flex items-center gap-2 border border-green-900 text-green-900 px-4 py-2 rounded-md hover:bg-green-100 transition"
              >
                <FaPhoneAlt /> Hubungi Kami
              </button>
              <button
                onClick={() => setActiveModal("program")}
                className="flex items-center gap-2 border border-green-900 text-green-900 px-4 py-2 rounded-md hover:bg-green-100 transition"
              >
                <FaHandHoldingHeart /> Lihat Program
              </button>
            </div>

            {/* Modal Aksi */}
            {activeModal && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 px-4">
                <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
                  <button
                    className="absolute top-2 right-2 text-gray-500 hover:text-red-500"
                    onClick={closeModal}
                  >
                    ✕
                  </button>

                  {activeModal === "info" && (
                    <>
                      <h2 className="text-lg font-semibold mb-2 text-green-900">
                        Info Lengkap Infaq & Sedekah
                      </h2>
                      <p className="text-sm text-gray-700">
                        Donasi digunakan untuk operasional masjid, kegiatan
                        dakwah, bantuan sosial, serta perawatan fasilitas
                        ibadah.
                      </p>
                    </>
                  )}

                  {activeModal === "contact" && (
                    <>
                      <h2 className="text-lg font-semibold mb-2 text-green-900">
                        Hubungi Kami
                      </h2>
                      <p className="text-sm text-gray-700 mb-2">
                        Anda dapat menghubungi pengurus masjid melalui:
                      </p>
                      <ul className="list-disc list-inside text-sm space-y-1">
                        <li>
                          WhatsApp:{" "}
                          <a
                            href="https://wa.me/+6282167348727"
                            target="_blank"
                            className="text-green-800 underline"
                          >
                            Mohammad Reza Firdaus S.T (Bendahara 1)
                          </a>
                        </li>
                        <li>
                          WhatsApp:{" "}
                          <a
                            href="https://wa.me/+6281288682749"
                            target="_blank"
                            className="text-green-800 underline"
                          >
                            Djuremi (Bendahara 2)
                          </a>
                        </li>
                      </ul>
                    </>
                  )}

                  {activeModal === "program" && (
                    <>
                      <h2 className="text-lg font-semibold mb-2 text-green-900">
                        Program Donasi Masjid An-Nur
                      </h2>
                      <ul className="list-disc list-inside text-sm space-y-1 text-gray-700">
                        <li>Program Santunan Anak Yatim Se-RW 09</li>
                        <li>Perbaikan Sarana Masjid</li>
                        <li>Pendanaan operasional masjid</li>
                        <li>Pembinaan Remaja Masjid</li>
                      </ul>
                    </>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donasi;
