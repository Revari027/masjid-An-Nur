import { PhoneIcon } from "@heroicons/react/24/solid";

const Kontak = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-green-900">Kontak Kami</h1>
        <p className="mt-4 text-lg text-green-700">
          Untuk segala keperluan yang berkaitan dengan kegiatan Masjid, baik itu
          permohonan informasi, kerja sama, donasi, permintaan jadwal kajian,
          peminjaman fasilitas, atau pertanyaan lainnya yang bersifat
          administratif maupun keagamaan, silakan hubungi kontak resmi pengurus
          DKM yang tercantum di bawah ini. Kami siap melayani Anda dengan
          sepenuh hati demi kelancaran aktivitas dan pelayanan umat di
          lingkungan Masjid.
        </p>

        {/* Kontak DKM Masjid */}
        <h2 className="mt-10 text-2xl text-green-900 font-semibold">
          Kontak Pihak DKM Masjid An-Nur
        </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Ust. Ahmad Fadilah S.Pd M.Pd
            </h2>
            <p className="mt-1 text-green-700">Ketua DKM Masjid An-Nur</p>
            <a
              href="https://wa.me/6281584742784"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Akbar Anas S.Pd
            </h2>
            <p className="mt-1 text-green-700">Sekretaris DKM Masjid An-Nur</p>
            <a
              href="https://wa.me/628989279373"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Mohammad Reza Firdaus S.T
            </h2>
            <p className="mt-1 text-green-700">Bendahara DKM Masjid An-Nur</p>
            <a
              href="https://wa.me/6282167348727"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
        </div>

        {/* Kontak Remaja Masjid */}
        <h2 className="mt-10 text-2xl text-green-900 font-semibold">
          Kontak Pihak Remaja Masjid
        </h2>
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Achmad Fauzan Pratama
            </h2>
            <p className="mt-1 text-green-700">Ketua Remaja Masjid</p>
            <a
              href="https://wa.me/62895363812328"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Alghifari Ramadhan
            </h2>
            <p className="mt-1 text-green-700">Sekretaris Remaja Masjid</p>
            <a
              href="https://wa.me/6283890726711"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
          <div className="bg-green-50 rounded-2xl shadow-md p-6">
            <h2 className="text-xl font-semibold text-green-800">
              Revario Sayiddina Al Habsy
            </h2>
            <p className="mt-1 text-green-700">Kordinator Remaja Masjid</p>
            <a
              href="https://wa.me/6289522116415"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center justify-center px-4 py-2 bg-green-700 text-white font-medium rounded-xl hover:bg-green-800 transition"
            >
              <PhoneIcon className="h-5 w-5 mr-2" />
              Hubungi via WhatsApp
            </a>
          </div>
          {/* Tambahkan card remaja lainnya jika ada */}
        </div>
      </div>
    </div>
  );
};

export default Kontak;
