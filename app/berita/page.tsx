"use client";

import { useState } from "react";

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

          Alhamdulillah sebentar lagi kita akan menghadapi bulan Dzulhijjah yang di dalamnya terdapat ibadah Haji dan Qurban.<br><br>

          Maka kami mengundang Bapak/Ibu Jama'ah untuk melaksanakan ibadah Qurban di Masjid Jami' An-Nur yang insyaa Allah akan kami terima dan salurkan. Adapun ketentuan qurban pada tahun ini adalah:
          - Sapi 1/7 = Rp3.500.000,- / orang
          - Kambing/Domba = Dapat diantar langsung ke Masjid mulai tanggal 8 Dzulhijjah 1446 H

          “Sesungguhnya Kami telah memberikan kepadamu nikmat yang banyak, maka dirikanlah shalat karena Tuhanmu dan berkorbanlah.”
          QS: Al-Kautsar 1-2</i>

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
  ];

  // State yang bisa null atau objek berita
  const [selectedBerita, setSelectedBerita] = useState<BeritaType | null>(null);
  const [filterTanggal, setFilterTanggal] = useState("");

  const filteredBerita = filterTanggal
    ? beritaList.filter((b) => b.tanggalUpload === filterTanggal)
    : beritaList;

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-green-900">Berita Terbaru</h1>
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
            className="bg-green-900 text-white rounded px-3 py-2"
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
          {filteredBerita.map((berita) => (
            <div
              key={berita.id}
              className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden flex flex-col"
            >
              <img
                className="w-full h-40 object-cover"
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
                  <svg
                    className="ms-2 w-3.5 h-3.5"
                    fill="none"
                    viewBox="0 0 14 10"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M1 5h12m0 0L9 1m4 4L9 9"
                    />
                  </svg>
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
    </div>
  );
};

export default Berita;
