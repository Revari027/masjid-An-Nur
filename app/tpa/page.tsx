const Tpa = () => {
  return (
    <div className="min-h-screen bg-white px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        {/* Kiri: Info TPA */}
        <div className="w-full md:w-1/2 flex flex-col justify-start">
          <h1 className="text-3xl font-bold text-green-900 mb-4">
            📌 TPA / TPQ Masjid Jami An-Nur
          </h1>

          <p className="text-lg text-green-800 mb-3">
            📖 <strong>TPA (Taman Pendidikan Al-Qur'an)</strong> Masjid Jami
            An-Nur adalah sarana pendidikan keagamaan untuk anak-anak dan remaja
            di sekitar lingkungan masjid.
          </p>

          <p className="text-lg text-green-800 mb-3">
            🧠 Materi pembelajaran meliputi:
            <ul className="list-disc list-inside ml-4 mt-1 text-green-700">
              <li>Pembacaan & Hafalan Al-Qur’an</li>
              <li>Fiqih dasar</li>
              <li>Akidah & Akhlak</li>
              <li>Tata cara ibadah sehari-hari</li>
            </ul>
          </p>

          <p className="text-lg text-green-800 mb-3">
            🕓 <strong>Jadwal:</strong> Rutin setiap sore hari selepas Ashar
            hingga menjelang Maghrib.
          </p>

          <p className="text-lg text-green-800 mb-6">
            👤 Diasuh oleh para{" "}
            <strong>ustadz dan ustadzah berpengalaman</strong> dengan pendekatan
            edukatif, menyenangkan, dan membangun karakter Islami.
          </p>

          {/* Kontak WA */}
          <div className="bg-green-50 border border-green-300 rounded-xl p-4 shadow-md mb-4">
            <h2 className="text-xl font-semibold text-green-800 mb-2">
              📞 Narahubung Pendaftaran
            </h2>
            <p className="text-green-700 mb-3">
              Untuk informasi lebih lanjut atau pendaftaran, silakan hubungi:
              <br />
              <strong>Bu Imas</strong> – Kepala TPQ Masjid An-Nur
            </p>
            <a
              href="https://wa.me/6287875985394"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-lg shadow transition"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>

        {/* Kanan: Poster */}
        <div className="w-full md:w-1/2 h-full">
          <img
            src="/assets/tpa.png"
            alt="Poster TPA Masjid An-Nur"
            className="object-cover w-full h-full rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default Tpa;
