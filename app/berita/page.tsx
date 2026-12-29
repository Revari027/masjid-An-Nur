"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

type BeritaType = {
  id: number;
  judul: string;
  deskripsi: string;
  isi: string;
  gambar: string;
  tanggalUpload: string;
};

const Berita = () => {
  const beritaList: BeritaType[] = [
    {
      id: 1,
      judul: "Halal Bihalal Idul Fitri Remaja Masjid Jami An-Nur",
      deskripsi:
        "Remaja Masjid Jami An-Nur mengadakan halal bihalal untuk mempererat tali silaturahmi.",
      isi: `Acara ini dihadiri oleh seluruh pengurus dan anggota remaja masjid . Dalam suasana penuh kehangatan, para peserta saling bersalaman, dan saling memaafkan, para remaja masjid juga berbagi cerita dan pengalaman selama bulan Ramadan. Kegiatan ini bertujuan untuk memperkuat ukhuwah Islamiyah antar anggota remaja masjid dan meningkatkan semangat kebersamaan dalam menjalankan aktivitas keagamaan di masjid.`,
      gambar: "/assets/lebaran2.jpg",
      tanggalUpload: "2025-05-26",
    },
    {
      id: 2,
      judul: "Info! Yuk qurban di Masjid Jami An-Nur",
      deskripsi:
        "Informasi mengenai program qurban di Masjid Jami An-Nur untuk Idul Adha tahun ini.",
      isi: `Masjid Jami An-Nur membuka pendaftaran qurban bagi masyarakat yang ingin berpartisipasi. Daging qurban akan didistribusikan kepada warga kurang mampu di lingkungan sekitar.

          Assalammu'alaikum Wr. Wb.

          Alhamdulillah sebentar lagi kita akan menghadapi bulan Dzulhijjah yang di dalamnya terdapat ibadah Haji dan Qurban.

          Maka kami mengundang Bapak/Ibu Jama'ah untuk melaksanakan ibadah Qurban di Masjid Jami' An-Nur yang insyaa Allah akan kami terima dan salurkan. Adapun ketentuan qurban pada tahun ini adalah:
          - Sapi 1/7 = Rp3.500.000,- / orang
          - Kambing/Domba = Dapat diantar langsung ke Masjid mulai tanggal 8 Dzulhijjah 1446 H

          “Sesungguhnya Kami telah memberikan kepadamu nikmat yang banyak, maka dirikanlah shalat karena Tuhanmu dan berkorbanlah.”
          QS: Al-Kautsar 1-2

          Semoga kita diberikan kelapangan untuk dapat berqurban tahun ini dan semoga amal ibadah dan qurban Bapak/Ibu Jama'ah diterima Allah SWT. Aamiin..`,
      gambar: "/assets/qurban.jpg",
      tanggalUpload: "2025-05-26",
    },

    {
      id: 3,
      judul: "Seru nya malam takbir keliling di Masjid Jami An-Nur",
      deskripsi: "Takbir keliling menyambut Idul Fitri diadakan dengan meriah.",
      isi: `Kegiatan takbir keliling ini diikuti oleh warga sekitar. Dimulai dari masjid, peserta berjalan kaki sambil mengumandangkan takbir, tahmid, dan tahlil. Kegiatan ini bertujuan untuk menyemarakkan suasana Idul Fitri dan mempererat tali persaudaraan antar warga. Kegiatan ini diikuti oleh anak-anak, remaja, dan orang dewasa dengan penuh semangat. Gema takbir Dikumandangkan Oleh Anak Anak dengan penuh semangat.`,
      gambar: "/assets/takbiran.jpg",
      tanggalUpload: "2025-05-26",
    },
    {
      id: 4,
      judul:
        "Antusias Remaja Masjid dalam Memeriahkan Maulid nabi Muhammad SAW",
      deskripsi:
        "remaja masjid Antusias dalam memeriahkan Maulid Nabi Muhammad SAW",
      isi: `Kegiatan ini di isi dengan Sholawat dan Hadroh dari tim hadroh Remaja Masjid Jami An-Nur selain itu kegiatan ini juga di isi oleh ceramah yang di hadiri oleh masyarakat sekitar sebagai siraman rohani.`,
      gambar: "/assets/maulid.jpg",
      tanggalUpload: "2025-05-26",
    },
    {
      id: 5,
      judul: "Announcement: Peluncuran Website Resmi Masjid Jami An-Nur",
      deskripsi:
        "Masjid Jami An-Nur meluncurkan website resmi untuk memudahkan akses informasi.",
      isi: `Kami dengan bangga mengumumkan peluncuran website resmi Masjid Jami An-Nur. Website ini akan menjadi pusat informasi kegiatan masjid, jadwal sholat, pengumuman, dan layanan lainnya. Harapannya website ini dapat mempermudah jamaah dalam mengakses informasi terkini dan berpartisipasi dalam kegiatan masjid.`,
      gambar: "/assets/dkm.png",
      tanggalUpload: "2025-05-26",
    },
    {
      id: 6,
      judul:
        "Rapat dan sosialisasi Qurban Bersama DKM Masjid Jami An-Nur dan JULEHA (Juru Sembelih Halal)",
      deskripsi:
        "Rapat dan sosialisasi Qurban Bersama DKM Masjid Jami An-Nur dan JULEHA (Juru Sembelih Halal) dalam kegiatan Qurban Idul Adha di Masjid Jami An-Nur.",
      isi: `Rapat dan sosialisasi Qurban Bersama DKM Masjid Jami An-Nur dan JULEHA (Juru Sembelih Halal) ini dilakukan untuk memastikan pelaksanaan qurban berjalan lancar dan sesuai syariat. Selain itu, sosialisasi ini juga bertujuan untuk memberikan pemahaman kepada jamaah tentang pentingnya qurban dan tata cara pelaksanaannya,mulai dari pemilihan hewan qurban yang baik, proses penyembelihan yang sesuai syariat, hingga distribusi daging qurban kepada yang berhak menerimanya.`,
      gambar: "/assets/juleha.jpg",
      tanggalUpload: "2025-06-02",
    },
  ];

  // State
  const [selectedBerita, setSelectedBerita] = useState<BeritaType | null>(null);
  const [filterTanggal, setFilterTanggal] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Urutkan berdasarkan tanggal terbaru (descending)
  const sortedBerita = [...beritaList].sort(
    (a, b) =>
      new Date(b.tanggalUpload).getTime() - new Date(a.tanggalUpload).getTime(),
  );

  // Filter jika ada tanggal
  const filtered = filterTanggal
    ? sortedBerita.filter((b) => b.tanggalUpload === filterTanggal)
    : sortedBerita;

  // Pagination
  const itemsPerPage = 6;
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentItems = filtered.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filtered.length / itemsPerPage);

  // Reset halaman ke 1 setiap kali filter tanggal berubah
  useEffect(() => {
    setCurrentPage(1);
  }, [filterTanggal]);

  return (
    <div className="islamic-page min-h-screen">
      <div className="islamic-hero pattern-grid px-5 py-16 text-white"><div className="mx-auto max-w-7xl"><h1 className="display-title mt-5">Cerita & <em>kegiatan</em></h1><p className="mt-5 max-w-xl text-emerald-50/85">Ikuti kabar dan momen kebersamaan di Masjid An-Nur.</p></div></div>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-green-900">Berita Terbaru</h2>
        <p className="mt-4 text-lg text-green-700">
          Dapatkan informasi terbaru tentang kegiatan dan berita terkini.
        </p>

        <div className="mt-4">
          <label className="block text-mb-1 font-medium mb-3 text-green-900">
            Filter Tanggal Upload
          </label>
          <select
            value={filterTanggal}
            onChange={(e) => setFilterTanggal(e.target.value)}
            className="rounded-xl border border-emerald-200 bg-white px-4 py-3 text-emerald-900 shadow-sm outline-none focus:ring-2 focus:ring-emerald-500"
          >
            <option value="">Semua Tanggal</option>
            {[...new Set(beritaList.map((b) => b.tanggalUpload))].map((tgl) => (
              <option key={tgl} value={tgl}>
                {tgl}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {currentItems.map((berita) => (
            <div
              key={berita.id}
              className="reveal-card flex flex-col overflow-hidden rounded-3xl border border-emerald-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <img
                className="h-48 w-full object-cover"
                src={berita.gambar}
                alt={`Gambar untuk ${berita.judul}`}
              />
              <div className="p-5 flex flex-col justify-between flex-grow">
                <div>
                  <p className="text-sm text-gray-500 mb-2">
                    Diunggah pada: {berita.tanggalUpload}
                  </p>
                  <h5 className="mb-2 text-xl font-bold tracking-tight text-gray-900">
                    {berita.judul}
                  </h5>
                  <p className="mb-3 font-normal text-gray-700">
                    {berita.deskripsi}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBerita(berita)}
                  className="mt-auto inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-green-900 rounded-lg hover:bg-green-800 focus:ring-4 focus:outline-none focus:ring-green-300"
                >
                  Baca Selengkapnya
                    <ArrowRight className="ms-2 h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedBerita && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
          style={{ overflowY: "auto" }} // Agar modal tetap scroll di mobile saat isi panjang
        >
          <div className="bg-white max-w-md w-full max-h-[90vh] p-5 rounded-lg shadow-lg relative overflow-y-auto">
            <button
              onClick={() => setSelectedBerita(null)}
              className="absolute top-2 right-3 text-red-500 hover:text-red-500 text-4xl font-black"
              aria-label="Tutup detail berita"
            >
              ×
            </button>
            <img
              src={selectedBerita.gambar}
              alt="Gambar Detail"
              className="w-full h-full object-cover rounded mb-4"
            />
            <h2 className="text-xl font-semibold text-green-900 mb-2">
              {selectedBerita.judul}
            </h2>
            <p className="text-gray-700 whitespace-pre-line">
              {selectedBerita.isi}
            </p>
            <p className="text-sm text-gray-500 mt-4">
              Diunggah pada: {selectedBerita.tanggalUpload}
            </p>
          </div>
        </div>
      )}
      {totalPages > 1 && (
        <nav
          aria-label="Page navigation example"
          className="mt-8 flex justify-center"
        >
          <ul className="inline-flex -space-x-px text-sm">
            {/* Tombol Prev */}
            <li>
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className={`flex items-center justify-center px-3 h-8 ms-0 leading-tight border border-e-0 rounded-s-lg ${
                  currentPage === 1
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed"
                    : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                }`}
              >
                Previous
              </button>
            </li>

            {/* Logic: Maksimal 5 halaman ditampilkan */}
            {(() => {
              const pages = [];
              const maxVisible = 5;
              const showEllipsis = totalPages > maxVisible;
              let startPage = 1;

              // Geser halaman kalau user udah di tengah-tengah
              if (currentPage > 3 && showEllipsis) {
                startPage = Math.max(currentPage - 2, 1);
              }

              let endPage = showEllipsis
                ? Math.min(startPage + maxVisible - 1, totalPages)
                : totalPages;

              // Tambah halaman-halaman utama
              for (let i = startPage; i <= endPage; i++) {
                pages.push(
                  <li key={i}>
                    <button
                      onClick={() => setCurrentPage(i)}
                      className={`flex items-center justify-center px-3 h-8 leading-tight border ${
                        currentPage === i
                          ? "text-blue-600 border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700"
                          : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                      }`}
                    >
                      {i}
                    </button>
                  </li>,
                );
              }

              // Tambah ellipsis dan halaman terakhir kalau perlu
              if (showEllipsis && endPage < totalPages) {
                pages.push(
                  <li key="ellipsis">
                    <span className="flex items-center justify-center px-3 h-8 leading-tight text-gray-400 bg-white border border-gray-300">
                      ...
                    </span>
                  </li>,
                );
                pages.push(
                  <li key={totalPages}>
                    <button
                      onClick={() => setCurrentPage(totalPages)}
                      className={`flex items-center justify-center px-3 h-8 leading-tight border ${
                        currentPage === totalPages
                          ? "text-blue-600 border-blue-300 bg-blue-50 hover:bg-blue-100 hover:text-blue-700"
                          : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                      }`}
                    >
                      {totalPages}
                    </button>
                  </li>,
                );
              }

              return pages;
            })()}

            {/* Tombol Next */}
            <li>
              <button
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className={`flex items-center justify-center px-3 h-8 leading-tight border rounded-e-lg ${
                  currentPage === totalPages
                    ? "text-gray-400 bg-gray-100 border-gray-200 cursor-not-allowed"
                    : "text-gray-500 bg-white border-gray-300 hover:bg-gray-100 hover:text-gray-700"
                }`}
              >
                Next
              </button>
            </li>
          </ul>
        </nav>
      )}
    </div>
  );
};

export default Berita;
