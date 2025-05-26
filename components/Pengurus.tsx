import React from "react";

const Pengurus = () => {
  return (
    <section className="bg-white">
      <div className="max-w-screen-xl px-0 sm:px-4 py-8 mx-auto lg:py-16">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Konten Teks */}
          <div className="lg:col-span-7 px-4 sm:px-0">
            <h1
              className="mb-4 text-4xl font-extrabold tracking-tight leading-none md:text-5xl xl:text-6xl text-gray-800 lg:text-black"
              id="pengurus"
            >
              Kenal Lebih Lanjut dengan Masjid An-Nur
            </h1>

            <p className="mb-6 font-light text-gray-600 md:text-lg lg:text-xl">
              Kami hadir untuk mendukung kegiatan ibadah dan pengelolaan masjid
              secara profesional dan transparan. Jika ada masukan atau saran,
              silakan hubungi pengurus masjid melalui tombol di bawah ini.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="https://wa.me/+6281584742784"
                className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-white rounded-lg bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300"
              >
                Hubungi Pengurus
                <svg
                  className="w-5 h-5 ml-2 -mr-1"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M10.293 3.293a1 1 0 011.414 0l6 6a1 1 0 010 1.414l-6 6a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-4.293-4.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </a>
              <a
                href="/tentang"
                className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-green-900 border border-green-300 rounded-lg hover:bg-green-100 focus:ring-4 focus:ring-green-100"
              >
                Profil Pengurus
              </a>
            </div>
          </div>

          {/* Gambar */}

          <div className="lg:col-span-5 flex justify-center items-center">
            <img
              src="/assets/gambar.png"
              alt="Masjid An-Nur"
              className="max-h-[400px] w-auto object-contain rounded-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pengurus;
