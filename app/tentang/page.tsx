// file: app/tentang/page.tsx
"use client";

import Image from "next/image";
import { Carousel } from "flowbite-react";
import FlipBook from "@/components/Flipbook"; // pastikan FlipBook.tsx sudah ada

const Tentang = () => {
  const slides = [
    {
      src: "/assets/galerimasjid2.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid1.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid3.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid4.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid5.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid6.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid7.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/galerimasjid8.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
    {
      src: "/assets/takbiran.jpg",
      title: "Galeri Masjid An-Nur",
      subtitle: "DKM Masjid An-Nur",
    },
  ];

  return (
    <div className="bg-green-900 text-white min-h-screen relative">
      {/* Background Layer */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-green-900 to-green-800 opacity-50"
        style={{
          backgroundImage: "url('/assets/bg-tentang.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      ></div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12 space-y-16">
        {/* Logo & Deskripsi */}
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
            <Image
              src="/assets/dkm.png"
              alt="Logo DKM"
              width={120}
              height={120}
              className="rounded-full object-cover w-28 h-28 md:w-32 md:h-32"
            />
          </div>
          <div className="text-center md:text-left md:max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-extrabold mb-4">
              Masjid An-Nur
            </h1>
            <p className="text-base md:text-lg lg:text-xl text-gray-200 leading-relaxed">
              Masjid An-Nur adalah pusat kegiatan keagamaan dan sosial
              masyarakat yang berada di jantung komunitas. Kami berkomitmen
              untuk menjadi tempat ibadah, pembinaan generasi muda, dan wadah
              persatuan umat Islam di lingkungan sekitar.
            </p>
            <div className="flex flex-wrap gap-4 mt-4 items-center justify-center md:justify-start text-center">
              <a
                href="#sejarah"
                className="inline-flex items-center justify-center px-5 py-3 text-base font-medium text-white rounded-lg bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300"
              >
                Sejarah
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
                href="#kepengurusan"
                className="inline-flex items-center justify-center px-5 py-3 text-base font-medium bg-green-700 text-white rounded-lg hover:bg-green-800"
              >
                Profil Pengurus
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION PUTIH mulai dari sini */}
      <div className="bg-white text-green-900 py-16 px-4">
        <div className="max-w-6xl mx-auto space-y-16">
          {/* Sejarah */}
          <div className="md:max-w-5xl">
            <h2
              className="text-2xl md:text-3xl font-semibold mb-4"
              id="sejarah"
            >
              Sejarah
            </h2>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              Masjid An-Nur dibangun sebagai bentuk kepedulian masyarakat
              terhadap kebutuhan tempat ibadah yang layak dan representatif.
              Dalam perjalanannya, masjid ini terus berkembang menjadi pusat
              aktivitas keislaman mulai dari kajian rutin, kegiatan remaja
              masjid, hingga kegiatan sosial kemasyarakatan.
            </p>
          </div>

          {/* Kepengurusan */}
          <div className="md:max-w-5xl">
            <h2
              className="text-2xl md:text-3xl font-semibold mb-4"
              id="kepengurusan"
            >
              Kepengurusan
            </h2>
            <p className="text-base md:text-lg lg:text-xl leading-relaxed">
              Dewan Kemakmuran Masjid (DKM) An-Nur terdiri dari para tokoh
              masyarakat, pemuda, dan relawan yang memiliki komitmen tinggi
              dalam memakmurkan masjid. Struktur kepengurusan mencakup Ketua,
              Sekretaris, Bendahara, serta beberapa bidang seperti Ibadah,
              Pendidikan, Sosial, Kewanitaan, Pembangunan, Kebersihan, dan
              Keremajaan.
            </p>
          </div>

          {/* Sambutan Ketua dan Foto */}
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className="w-full md:w-1/3 flex justify-center">
              <Image
                src="/assets/ketuadkm.jpg"
                alt="Ketua DKM"
                width={300}
                height={400}
                className="rounded-xl shadow-lg object-cover"
              />
            </div>
            <div className="w-full md:w-2/3">
              <h3 className="text-xl md:text-2xl font-bold mb-4">
                Sambutan Ketua DKM
              </h3>
              <p className="text-base md:text-lg leading-relaxed">
                Assalamu’alaikum Warahmatullahi Wabarakatuh,
                <br />
                <br />
                Alhamdulillah, segala puji bagi Allah SWT yang telah memberikan
                kita nikmat iman dan Islam. Saya, selaku Ketua DKM Masjid
                An-Nur, mengajak seluruh masyarakat untuk bersama-sama
                memakmurkan masjid ini sebagai pusat ibadah, ilmu, dan
                persaudaraan umat. Semoga kebersamaan ini membawa berkah bagi
                kita semua.
                <br />
                <br />
                Wassalamu’alaikum Warahmatullahi Wabarakatuh.
              </p>
              <p className="mt-4 font-md">
                <strong>Ust. Ahmad Fadilah S.Pd M.Pd</strong>
                <br />
                Ketua DKM Masjid An-Nur
              </p>
            </div>
          </div>

          {/* Struktur + Flipbook */}
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Struktur Card */}
            <div className="w-full lg:w-1/2 space-y-6">
              <h3 className="text-xl md:text-2xl font-bold mb-2">
                Struktur Lengkap
              </h3>

              <div className="bg-red-950 text-white p-4 rounded-lg shadow-md">
                <p className="font-semibold">Pembina:</p>
                <ul className="list-decimal list-inside ml-2">
                  <li>Kepala Kelurahan Cibubur</li>
                  <li>Pimpinan Ranting DMI Kelurahan Cibubur</li>
                  <li>Ketua RW 09 Kel.Cibubur</li>
                  <li>LMK RW 09 Kel.cibubur</li>
                </ul>
              </div>

              <div className="bg-yellow-500 text-white p-4 rounded-lg shadow-md">
                <p className="font-semibold">Penasihat:</p>
                <ul className="list-decimal list-inside ml-2">
                  <li>H Ramlan Sungkawa,SE</li>
                  <li>Drs H Zubaidi Yusuf</li>
                  <li>Drs H Hasan Basri Alim,MM</li>
                  <li>H Moch Nasir</li>
                  <li>Umih</li>
                </ul>
              </div>

              <div className="bg-green-100 text-green-900 p-4 rounded-lg shadow-md space-y-4">
                <div>
                  <p>
                    <strong>Ketua:</strong> Ust. Ahmad Fadilah S.Pd M.Pd
                  </p>
                  <p>
                    <strong>Sekretaris:</strong> Akbar Anas S.Pd
                  </p>
                </div>
                <div>
                  <p className="font-semibold">Bendahara:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Mohammad Reza Firdaus S.T</li>
                    <li>Djuremi</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Ibadah dan Dakwah:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Ajis Subchan</li>
                    <li>Ibnu Syifa S.Pd</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">
                    Bidang Pendidikan dan Pelatihan:
                  </p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Drs Sarwandi</li>
                    <li>Sudiarto</li>
                    <li>Imas Sumartini S.Ag</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Sarana dan Prasarana:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Soetjipto</li>
                    <li>Tri Wibowo,SE</li>
                    <li>Edy Supriadi</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Kewanitaan:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Mimin Mintarsih</li>
                    <li>Yati</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Remaja:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Adjat Sudrajat</li>
                    <li>Achmad Fauzan Pratama</li>
                    <li>Revario Sayiddina Al Habsy</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Dana & Humas:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Dede M Yusuf</li>
                  </ol>
                </div>
                <div>
                  <p className="font-semibold">Bidang Marbot:</p>
                  <ol className="list-decimal list-inside ml-2">
                    <li>Kasuri</li>
                    <li>Supriyadi</li>
                  </ol>
                </div>
              </div>
            </div>

            {/* Flipbook Component */}
            <div className="w-full lg:w-1/2">
              <h3 className="text-xl md:text-2xl font-bold mb-1">
                SK Kepengurusan DKM Masjid Jami An-Nur
              </h3>
              <p className="text-md mb-1">geser SK untuk melihat isi nya</p>
              <div className="inline-block w-fit rounded-lg  overflow-hidden">
                <FlipBook />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Galeri Masjid */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 py-12">
        <h3 className="text-2xl md:text-3xl font-semibold text-center mb-8 text-white">
          Galeri Masjid An-Nur
        </h3>
        <div className="h-56 sm:h-64 xl:h-80 2xl:h-96 rounded-lg overflow-hidden">
          <Carousel slideInterval={4000}>
            {slides.map((slide, index) => (
              <div
                key={index}
                className="relative w-full h-full flex items-center justify-center"
              >
                <Image
                  src={slide.src}
                  alt={`Slide ${index + 1}`}
                  layout="fill"
                  objectFit="cover"
                  className="rounded-lg"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col items-center justify-center text-center text-white p-4">
                  <h4 className="text-xl md:text-2xl font-bold">
                    {slide.title}
                  </h4>
                  <p className="text-sm md:text-base">{slide.subtitle}</p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </div>
    </div>
  );
};

export default Tentang;
