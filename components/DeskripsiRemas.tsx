"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import AOS from "aos";
import "aos/dist/aos.css";

const Deskripsiremas = () => {
  useEffect(() => {
    AOS.init();
  }, []);

  return (
    <section className="relative bg-gradient-to-br from-green-900 to-emerald-800 text-white overflow-hidden">
      {/* Overlay Gelap */}
      <div className="absolute inset-0 bg-black opacity-50"></div>

      {/* Gambar Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1582973541894-5bb9bb58e2a4?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80')",
        }}
      ></div>

      {/* Konten */}
      <div className="container mx-auto px-4 py-24 md:py-32 relative z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between">
          {/* Kiri (desktop): Deskripsi, bawah (mobile) */}
          <div className="w-full md:w-2/3 mt-10 md:mt-0" data-aos="fade-right">
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
              Remaja Masjid An-Nur
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-6">
              Remaja Masjid adalah komunitas pemuda Islam yang aktif dalam
              berbagai kegiatan keagamaan, sosial, dan pendidikan. Kami percaya
              bahwa generasi muda memiliki peran penting dalam membangun
              masyarakat yang berakhlak dan seimbang secara spiritual. Melalui
              kajian rutin, kegiatan sosial, dan pengembangan potensi, kami
              berusaha menciptakan lingkungan yang positif dan produktif bagi
              para pemuda masjid.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#kegiatanremas"
                className="bg-white text-green-900 font-semibold px-6 py-3 rounded-full hover:bg-green-100 transition duration-300"
              >
                Lihat Kegiatan
              </a>
              <a
                href="#tentang"
                className="border-2 border-white text-white font-semibold px-6 py-3 rounded-full hover:bg-white hover:text-green-900 transition duration-300"
              >
                Tentang Kami
              </a>
            </div>
          </div>

          {/* Kanan (desktop): Logo, atas (mobile) */}
          <div
            className="w-full md:w-1/3 flex items-center justify-center mb-10 md:mb-0"
            data-aos="fade-left"
          >
            <Image
              src="/assets/logoremas.png"
              alt="Logo Remaja Masjid"
              width={240}
              height={240}
              className="drop-shadow-xl rounded-full md:w-[240px] md:h-[240px] w-[200px] h-[200px]"
            />
          </div>
        </div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};

export default Deskripsiremas;
