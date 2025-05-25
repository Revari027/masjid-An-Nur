const KegiatanRemas = () => {
  const kegiatan = [
    {
      nama: "Latihan Hadroh",
      waktu: "Setiap malam Ahad setelah Isya",
      keterangan:
        "Latihan rutin hadroh untuk memperkuat seni islami remaja masjid.",
    },
    {
      nama: "Pengajaran Al-Qur'an",
      waktu: "Bulan Ramadhan",
      keterangan: "Mengajar anak-anak secara gratis dalam membaca Al-Qur'an.",
    },
    {
      nama: "Berbagi Takjil Gratis",
      waktu: "Bulan Ramadhan",
      keterangan:
        "Membagikan takjil gratis kepada masyarakat menjelang berbuka.",
    },
    {
      nama: "Takbir Keliling",
      waktu: "Setiap Hari Raya Islam",
      keterangan: "Meramaikan malam Hari Raya dengan takbir keliling.",
    },
    {
      nama: "Bilal Sholat",
      waktu: "Setiap Waktu Sholat",
      keterangan: "Mengumandangkan iqomah dan menjadi bilal di masjid.",
    },
    {
      nama: "Kerja Bakti Masjid",
      waktu: "Setiap bulan (Jum'at akhir)",
      keterangan: "Membersihkan dan merapikan lingkungan masjid.",
    },
    {
      nama: "Kajian Remaja",
      waktu: "Minggu pertama setiap bulan",
      keterangan: "Kajian islami yang membahas topik kekinian untuk remaja.",
    },
    {
      nama: "Piket Kebersihan",
      waktu: "Bergilir setiap pekan",
      keterangan: "Menjaga kebersihan lingkungan masjid secara bergiliran.",
    },
    {
      nama: "Perayaan Tahun Baru Islam",
      waktu: "1 Muharram",
      keterangan:
        "Pawai dan kegiatan sosial dalam menyambut tahun baru hijriah.",
    },
  ];

  return (
    <div className="min-h-screen bg-white text-black px-2 md:px-10 pt-10">
      <h1
        className="text-2xl md:text-3xl font-bold text-center mb-6 text-black"
        id="kegiatanremas"
      >
        Daftar Kegiatan & Program Kerja Remaja Masjid
      </h1>
      <div className="overflow-x-auto">
        <table className="min-w-full bg-white rounded-lg shadow-md overflow-hidden text-sm">
          <thead className="bg-green-900 text-white">
            <tr>
              <th className="py-3 px-4 text-left">No</th>
              <th className="py-3 px-4 text-left">Nama Kegiatan</th>
              <th className="py-3 px-4 text-left">Waktu</th>
              <th className="py-3 px-4 text-left">Keterangan</th>
            </tr>
          </thead>
          <tbody>
            {kegiatan.map((item, index) => (
              <tr key={index} className="border-b even:bg-white">
                <td className="py-3 px-4">{index + 1}</td>
                <td className="py-3 px-4">{item.nama}</td>
                <td className="py-3 px-4">{item.waktu}</td>
                <td className="py-3 px-4">{item.keterangan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default KegiatanRemas;
